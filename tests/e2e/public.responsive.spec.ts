import { test } from '@playwright/test'
import { watchErrors, noHorizontalOverflow } from './helpers'
import { expect } from '@playwright/test'

const WIDTHS = [360, 390, 430, 768, 1024, 1280, 1440, 1920]
const ROUTES = ['/ar', '/ar/about', '/ar/founder', '/ar/services', '/ar/services/labor-law', '/ar/who-we-serve', '/ar/team', '/ar/contact', '/ar/consultations', '/ar/journal', '/ar/confidentiality']

for (const w of WIDTHS) {
  test(`no horizontal overflow or errors at ${w}px`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' })
    const page = await ctx.newPage()
    const errors = watchErrors(page)
    for (const r of ROUTES) {
      await page.goto('http://localhost:3000' + r, { waitUntil: 'networkidle' })
      await noHorizontalOverflow(page)
      // Nothing clipped off-canvas on either side.
      const off = await page.evaluate(() => [...document.querySelectorAll('h1, h2, .btn')].filter((e) => { const b = e.getBoundingClientRect(); return b.width > 0 && (b.left < -2 || b.right > innerWidth + 2) }).length)
      expect(off, r).toBe(0)
    }
    expect(errors).toEqual([])
    await ctx.close()
  })
}
