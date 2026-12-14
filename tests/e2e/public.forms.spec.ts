import { test, expect } from '@playwright/test'
import { uniqueIp } from './helpers'

const ORIGIN = 'http://localhost:3000'
const valid = { name: 'اختبار آلي', phone: '01001234567', email: 'test@example.com', details: 'هذه رسالة اختبار آلية ولا تُرسل بريداً حقيقياً.', privacy: true, website: '', startedAt: Date.now() - 10_000, locale: 'ar' }

test.describe('API: /api/contact and /api/consultations (test mode, nothing is sent)', () => {
  test('valid submissions are accepted in test mode', async ({ request }) => {
    const h = { origin: ORIGIN, 'x-forwarded-for': uniqueIp() }
    const c = await request.post('/api/contact', { headers: h, data: { ...valid, service: 'civil-law' } })
    expect(c.status()).toBe(200)
    expect(await c.json()).toEqual({ ok: true, status: 'test' })
    const k = await request.post('/api/consultations', { headers: h, data: { ...valid, category: 'labor-law', subject: 'عنوان اختبار' } })
    expect(await k.json()).toEqual({ ok: true, status: 'test' })
  })

  test('server-side validation rejects invalid input without echoing it', async ({ request }) => {
    const r = await request.post('/api/consultations', { headers: { origin: ORIGIN, 'x-forwarded-for': uniqueIp() }, data: { ...valid, email: 'bad', category: 'general', subject: '' } })
    expect(r.status()).toBe(400)
    const body = await r.json()
    expect(body.fields).toEqual({ email: 'invalid', category: 'invalid', subject: 'required' })
    expect(JSON.stringify(body)).not.toContain('اختبار آلي')
  })

  test('header injection is rejected', async ({ request }) => {
    const r = await request.post('/api/contact', { headers: { origin: ORIGIN, 'x-forwarded-for': uniqueIp() }, data: { ...valid, service: 'civil-law', name: 'x\r\nBcc: a@evil.test' } })
    expect(r.status()).toBe(400)
  })

  test('cross-origin and missing-origin posts are refused', async ({ request }) => {
    expect((await request.post('/api/contact', { headers: { origin: 'https://evil.example', 'x-forwarded-for': uniqueIp() }, data: valid })).status()).toBe(403)
    expect((await request.post('/api/contact', { headers: { 'x-forwarded-for': uniqueIp() }, data: valid })).status()).toBe(403)
  })

  test('honeypot and too-fast submissions get a neutral response and are not processed', async ({ request }) => {
    const h = { origin: ORIGIN, 'x-forwarded-for': uniqueIp() }
    expect(await (await request.post('/api/contact', { headers: h, data: { ...valid, service: 'civil-law', website: 'spam' } })).json()).toEqual({ ok: true, status: 'accepted' })
    expect(await (await request.post('/api/contact', { headers: h, data: { ...valid, service: 'civil-law', startedAt: Date.now() } })).json()).toEqual({ ok: true, status: 'accepted' })
  })

  test('rate limit: 6th request in the window gets 429', async ({ request }) => {
    const h = { origin: ORIGIN, 'x-forwarded-for': uniqueIp() }
    for (let i = 0; i < 5; i++) expect((await request.post('/api/contact', { headers: h, data: { ...valid, service: 'civil-law' } })).status()).toBe(200)
    expect((await request.post('/api/contact', { headers: h, data: { ...valid, service: 'civil-law' } })).status()).toBe(429)
  })

  test('GET is not allowed', async ({ request }) => {
    expect((await request.get('/api/consultations')).status()).toBe(405)
  })
})

test.describe('forms in the browser', () => {
  test('consultation form: errors, loading/duplicate-click guard, test-mode success, no browser storage', async ({ page }) => {
    await page.setExtraHTTPHeaders({ 'x-forwarded-for': uniqueIp() })
    await page.goto('/ar/consultations')
    await expect(page.locator('select option[value="general"]')).toHaveCount(0) // general option awaits approval
    // Step 1 blocks until the type and title are given.
    await page.getByRole('button', { name: /التالي/ }).first().click()
    const summary = page.locator('.form-errors')
    await expect(summary).toBeVisible()
    await expect(page.locator('#consultation-category')).toHaveAttribute('aria-invalid', 'true')
    await expect(page.locator('#consultation-step-0')).toBeVisible()

    await page.waitForTimeout(2600) // the form must be open for a human-plausible time
    await page.getByLabel(/نوع الاستشارة القانونية/).selectOption('family-law')
    await page.getByLabel(/عنوان الاستشارة/).fill('عنوان اختبار')
    await page.locator('#consultation-step-0').getByRole('button', { name: /التالي/ }).click()
    await expect(page.locator('#consultation-step-1')).toBeVisible()
    await page.getByLabel(/تفاصيل الاستشارة/).fill('هذه رسالة اختبار آلية ولا تُرسل بريداً حقيقياً.')
    await page.locator('#consultation-step-1').getByRole('button', { name: /التالي/ }).click()
    await expect(page.locator('#consultation-step-2')).toBeVisible()
    // Submitting with empty contact fields shows the error summary and focuses it area.
    await page.getByRole('button', { name: 'إرسال الاستشارة' }).click()
    await expect(page.locator('#consultation-name')).toHaveAttribute('aria-invalid', 'true')
    await page.getByLabel(/الاسم بالكامل/).fill('اختبار آلي')
    await page.getByLabel(/رقم الهاتف/).fill('01001234567')
    await page.getByLabel(/البريد الإلكتروني/).fill('test@example.com')
    await page.locator('#consultation-privacy').check()

    let posts = 0
    await page.route('/api/consultations', async (route) => { posts++; await new Promise((r) => setTimeout(r, 600)); await route.continue() })
    const submit = page.getByRole('button', { name: 'إرسال الاستشارة' })
    await submit.click()
    await expect(page.getByRole('button', { name: 'جارٍ الإرسال…' })).toBeDisabled()
    await expect(page.getByText('تم استلام طلبك')).toBeVisible()
    await expect(page.locator('[data-test-mode]')).toBeVisible()
    expect(posts).toBe(1)
    const storage = await page.evaluate(() => localStorage.length + sessionStorage.length)
    expect(storage).toBe(0)
    expect(page.url()).not.toContain('test@example.com')
  })

  test('contact form: delivery failure shows the failure state, never a success', async ({ page }) => {
    await page.goto('/ar/contact')
    await page.route('/api/contact', (route) => route.fulfill({ status: 502, contentType: 'application/json', body: '{"ok":false,"error":"failed"}' }))
    await page.waitForTimeout(2600)
    await page.getByLabel(/نوع الخدمة القانونية المطلوبة/).selectOption('civil-law')
    await page.locator('#contact-step-0').getByRole('button', { name: /التالي/ }).click()
    await page.getByLabel(/تفاصيل الاستفسار/).fill('هذه رسالة اختبار آلية ولا تُرسل بريداً حقيقياً.')
    await page.locator('#contact-step-1').getByRole('button', { name: /التالي/ }).click()
    await page.getByLabel(/الاسم بالكامل/).fill('اختبار آلي')
    await page.getByLabel(/رقم الهاتف/).fill('01001234567')
    await page.getByLabel(/البريد الإلكتروني/).fill('test@example.com')
    await page.locator('#contact-privacy').check()
    await page.getByRole('button', { name: 'إرسال الاستفسار' }).click()
    await expect(page.getByText('تعذر إرسال الطلب')).toBeVisible()
    await expect(page.getByText('تم استلام طلبك')).toHaveCount(0)
  })
})
