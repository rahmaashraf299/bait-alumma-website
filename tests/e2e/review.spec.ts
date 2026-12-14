import { test, expect } from '@playwright/test'
import { watchErrors, noHorizontalOverflow } from './helpers'

test('review build: ribbon, pending markers, noindex', async ({ page }) => {
  await page.goto('/ar/founder')
  await expect(page.locator('.review-ribbon')).toBeVisible()
  await expect(page.getByText('مستشار الأمير وليد آل سعود والأمير بندر آل سعود بالديوان الملكي.')).toBeVisible()
  expect(await page.locator('[data-pending]').count()).toBeGreaterThan(0)
  expect(await page.locator('meta[name="robots"]').getAttribute('content')).toContain('noindex')
})

test('English (LTR) pages and language switch keep the current page', async ({ page }) => {
  const errors = watchErrors(page)
  await page.goto('/ar/services/civil-law')
  await page.locator('.header a.lang').click()
  await expect(page).toHaveURL(/\/en\/services\/civil-law$/)
  await expect(page.locator('html')).toHaveAttribute('dir', 'ltr')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.locator('h1')).toHaveText('Civil litigation and compensation lawyer')
  await noHorizontalOverflow(page)
  await page.locator('.header a.lang').click()
  await expect(page).toHaveURL(/\/ar\/services\/civil-law$/)
  expect(errors).toEqual([])
})

test('journal: featured item, search, filter, article page with related, share, JSON-LD, back link', async ({ page }) => {
  await page.goto('/ar/journal')
  await expect(page.locator('.jfeat .acard')).toHaveCount(1)
  await expect(page.locator('.jgrid .acard')).toHaveCount(1)
  await page.getByRole('searchbox').fill('غير موجود إطلاقاً')
  await expect(page.getByText('لا توجد نتائج مطابقة')).toBeVisible()
  await page.getByRole('button', { name: 'إعادة الضبط' }).click()
  await expect(page.locator('.jgrid .acard')).toHaveCount(1)
  await page.locator('.jfeat .acard').click()
  await expect(page).toHaveURL(/\/ar\/journal\/example-criminal-case-steps$/)
  await expect(page.locator('h1')).toHaveText('كيف يتعامل المكتب مع القضايا الجنائية؟')
  await expect(page.locator('.prose h2')).toHaveCount(1)
  await expect(page.locator('.share a[href^="https://wa.me/"]')).toHaveCount(1)
  await expect(page.locator('#rel-title')).toBeVisible()
  const types = (await page.locator('script[type="application/ld+json"]').allTextContents()).map((t) => JSON.parse(t)['@type'])
  expect(types).toContain('BlogPosting')
  await page.getByRole('link', { name: 'العودة إلى يوميات بيت الأمة' }).click()
  await expect(page).toHaveURL(/\/ar\/journal$/)
})

test('journal: home preview shows up to three items', async ({ page }) => {
  await page.goto('/ar')
  await expect(page.locator('#ins-title')).toBeVisible()
  expect(await page.locator('.ins .acard').count()).toBeLessThanOrEqual(3)
  await expect(page.getByRole('link', { name: 'استكشف يوميات بيت الأمة' }).first()).toHaveAttribute('href', '/ar/journal')
})

test('English journal holds only its own articles', async ({ page }) => {
  await page.goto('/en/journal')
  await expect(page.locator('.acard')).toHaveCount(1)
})

test('FAQ (review only): accordion and filter', async ({ page }) => {
  await page.goto('/ar/faq')
  const first = page.locator('.faq__q button').first()
  await expect(first).toHaveAttribute('aria-expanded', 'true')
  await first.click()
  await expect(first).toHaveAttribute('aria-expanded', 'false')
  await page.getByRole('button', { name: 'السرية', exact: true }).click()
  await expect(page.locator('.faq__q')).toHaveCount(2)
})

test('team names visible in review only, with role محامٍ', async ({ page }) => {
  await page.goto('/ar/team')
  await expect(page.locator('.roster__row')).toHaveCount(12)
  await expect(page.locator('.roster__role').first()).toHaveText('محامٍ')
})

test('general consultation option appears in review, flagged by approval', async ({ page }) => {
  await page.goto('/ar/consultations')
  await expect(page.locator('select option[value="general"]')).toHaveCount(1)
})

for (const w of [360, 768, 1440]) {
  test(`English LTR layout has no overflow at ${w}px`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' })
    const page = await ctx.newPage()
    const errors = watchErrors(page)
    for (const r of ['/en', '/en/about', '/en/founder', '/en/services', '/en/services/labor-law', '/en/contact', '/en/consultations', '/en/journal', '/en/team']) {
      await page.goto('http://localhost:3001' + r, { waitUntil: 'networkidle' })
      await noHorizontalOverflow(page)
      await expect(page.locator('h1')).toHaveCount(1)
    }
    expect(errors).toEqual([])
    await ctx.close()
  })
}
