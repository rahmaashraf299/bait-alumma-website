import { test, expect } from '@playwright/test'
import { PUBLIC_ROUTES, SERVICES, watchErrors, noHorizontalOverflow } from './helpers'

test.describe('public routes', () => {
  for (const path of PUBLIC_ROUTES) {
    test(`${path} renders: 200, one H1, title, canonical, no errors, no overflow`, async ({ page }) => {
      const errors = watchErrors(page)
      const res = await page.goto(path, { waitUntil: 'networkidle' })
      expect(res?.status()).toBe(200)
      await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
      await expect(page.locator('html')).toHaveAttribute('lang', 'ar')
      await expect(page.locator('h1')).toHaveCount(1)
      expect(await page.title()).not.toBe('')
      expect(await page.locator('meta[name="description"]').getAttribute('content')).toBeTruthy()
      expect(await page.locator('link[rel="canonical"]').getAttribute('href')).toContain(path)
      // Every image has loaded (lazy ones are scrolled into view first).
      await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)) } })
      await page.waitForLoadState('networkidle')
      const broken = await page.evaluate(() => [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && getComputedStyle(i).display !== 'none' && i.offsetParent !== null).map((i) => i.src))
      expect(broken).toEqual([])
      await noHorizontalOverflow(page)
      expect(errors).toEqual([])
    })
  }

  test('service pages carry the official SEO title and H1', async ({ page }) => {
    await page.goto('/ar/services/criminal-law')
    await expect(page).toHaveTitle('محامي قضايا جنائية في القاهرة | مكتب بيت الأمة')
    await expect(page.locator('h1')).toHaveText('محامي قضايا جنائية في القاهرة')
    await page.goto('/ar/services/family-law')
    await expect(page).toHaveTitle('محامي أحوال شخصية وقضايا أسرة في القاهرة | بيت الأمة')
  })

  test('/ redirects to /ar', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveURL(/\/ar$/)
  })

  test('404s: unknown paths, unknown service, unapproved locale, review-only FAQ, unpublished article', async ({ request }) => {
    for (const p of ['/nope', '/ar/nope', '/ar/services/tax-law', '/en', '/en/about', '/ar/faq', '/ar/journal/example-criminal-case-steps']) {
      expect((await request.get(p)).status(), p).toBe(404)
    }
  })

  test('404 page uses the site design', async ({ page }) => {
    await page.goto('/ar/services/does-not-exist')
    await expect(page.locator('h1')).toHaveText('الصفحة غير موجودة')
    await expect(page.locator('.header')).toBeVisible()
  })

  test('tel: and mailto: links', async ({ page }) => {
    await page.goto('/ar/contact')
    await expect(page.locator('.contact-list a[href="tel:+20222870066"]')).toBeVisible()
    await expect(page.locator('.contact-list a[href="tel:+20222711833"]')).toBeVisible()
    await expect(page.locator('.contact-list a[href="mailto:beitelummalawfirm@gmail.com"]')).toBeVisible()
  })

  test('all internal links resolve', async ({ page, request }) => {
    const seen = new Set<string>()
    for (const p of ['/ar', '/ar/services', '/ar/about', '/ar/contact']) {
      await page.goto(p)
      for (const h of await page.locator('a[href^="/"]').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).getAttribute('href')!.split('#')[0]))) seen.add(h)
    }
    for (const h of seen) expect((await request.get(h)).status(), h).toBe(200)
  })

  test('every service card links to its own page', async ({ page }) => {
    await page.goto('/ar/services')
    const hrefs = await page.locator('.index__row').evaluateAll((as) => as.map((a) => a.getAttribute('href')))
    expect(hrefs).toEqual(SERVICES.map((s) => `/ar/services/${s}`))
  })
})
