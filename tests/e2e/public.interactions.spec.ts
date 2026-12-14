import { test, expect } from '@playwright/test'

test('hero carousel: tabs, arrows (no play/pause button)', async ({ page }) => {
  await page.goto('/ar')
  const slides = page.locator('.hs__slide')
  await expect(slides).toHaveCount(3)
  await expect(slides.nth(0)).toHaveClass(/is-on/)
  await page.getByRole('button', { name: 'الشريحة التالية' }).click()
  await expect(slides.nth(1)).toHaveClass(/is-on/)
  await page.locator('.hs__tab').nth(2).click()
  await expect(slides.nth(2)).toHaveClass(/is-on/)
  await expect(slides.nth(0)).toHaveAttribute('aria-hidden', 'true')
  await expect(page.getByRole('button', { name: /التبديل التلقائي/ })).toHaveCount(0)
})

test('hero carousel advances on its own (motion allowed)', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'no-preference' })
  const page = await ctx.newPage()
  await page.goto('http://localhost:3000/ar')
  await expect(page.locator('.hs__slide').nth(1)).toHaveClass(/is-on/, { timeout: 8000 })
  await ctx.close()
})

test('service directory: audience filter and search', async ({ page }) => {
  await page.goto('/ar/services')
  const rows = page.locator('.index__row')
  await expect(rows).toHaveCount(8)
  await page.getByRole('button', { name: /^مستثمرون/ }).click()
  await expect(rows).toHaveCount(2)
  await page.getByRole('button', { name: /^شركات/ }).click()
  await expect(rows).toHaveCount(5)
  await page.getByRole('button', { name: /^الكل/ }).click()
  await page.getByRole('searchbox').fill('الحضانة')
  await expect(rows).toHaveCount(1)
  await expect(rows.first()).toContainText('قضايا الأسرة')
  await page.getByRole('searchbox').fill('zzzz')
  await expect(page.locator('.empty')).toBeVisible()
})

test('mobile menu opens, lists every section, closes with Escape', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' })
  const page = await ctx.newPage()
  await page.goto('http://localhost:3000/ar')
  await page.getByRole('button', { name: 'فتح القائمة' }).click()
  const menu = page.locator('#menu')
  await expect(menu).toBeVisible()
  for (const l of ['يوميات بيت الأمة', 'الاستشارات القانونية', 'مؤسس المكتب', 'السرية المهنية']) await expect(menu.getByRole('link', { name: l })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(menu).toBeHidden()
  await expect(page.locator('.callbar')).toBeVisible()
  await ctx.close()
})

test('header: new nav items and CTA; no language switch while English is unapproved', async ({ page }) => {
  await page.goto('/ar')
  const nav = page.getByRole('navigation', { name: 'التنقل الرئيسي' })
  await expect(nav.getByRole('link', { name: 'يوميات بيت الأمة' })).toHaveAttribute('href', '/ar/journal')
  await expect(page.locator('.header__cta')).toHaveAttribute('href', '/ar/consultations')
  await expect(page.locator('a.lang')).toHaveCount(0)
})

test('journal: empty state while nothing is published; home preview hidden', async ({ page }) => {
  await page.goto('/ar/journal')
  await expect(page.getByText('لا توجد منشورات بعد')).toBeVisible()
  await page.goto('/ar')
  await expect(page.locator('#ins-title')).toHaveCount(0)
})

test('team: names stay hidden until approved', async ({ page }) => {
  await page.goto('/ar/team')
  await expect(page.locator('.roster__row')).toHaveCount(0)
  await expect(page.getByText('المستشار محمد قطب')).toBeVisible()
})
