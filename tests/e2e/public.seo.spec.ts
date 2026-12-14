import { test, expect } from '@playwright/test'

const ld = async (page: import('@playwright/test').Page) =>
  (await page.locator('script[type="application/ld+json"]').allTextContents()).map((t) => JSON.parse(t))

test('LegalService, BreadcrumbList and Service JSON-LD', async ({ page }) => {
  await page.goto('/ar/services/labor-law')
  const data = await ld(page)
  const types = data.map((d) => d['@type'])
  expect(types).toEqual(expect.arrayContaining(['LegalService', 'BreadcrumbList', 'Service']))
  const legal = data.find((d) => d['@type'] === 'LegalService')
  expect(legal.telephone).toEqual(['+20 2 2287 0066', '+20 2 2271 1833'])
  expect(legal.openingHoursSpecification[0].opens).toBe('19:00')
})

test('Open Graph and hreflang (Arabic only while English is unapproved)', async ({ page }) => {
  await page.goto('/ar/about')
  expect(await page.locator('meta[property="og:title"]').getAttribute('content')).toContain('من نحن')
  expect(await page.locator('link[rel="alternate"][hreflang="ar-EG"]').count()).toBe(1)
  expect(await page.locator('link[rel="alternate"][hreflang="en"]').count()).toBe(0)
  expect(await page.locator('meta[name="robots"]').getAttribute('content')).toContain('index')
})

test('sitemap lists published pages only', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text()
  for (const p of ['/ar/services/military-law', '/ar/journal', '/ar/consultations']) expect(xml).toContain(p + '</loc>')
  for (const p of ['/en', '/ar/faq', 'example-', '/api/']) expect(xml).not.toContain(p)
})

test('robots.txt allows the site, blocks the API, points at the sitemap', async ({ request }) => {
  const txt = await (await request.get('/robots.txt')).text()
  expect(txt).toContain('Disallow: /api/')
  expect(txt).toContain('Sitemap:')
})

test('security headers', async ({ request }) => {
  const h = (await request.get('/ar')).headers()
  expect(h['content-security-policy']).toContain("frame-ancestors 'none'")
  expect(h['x-content-type-options']).toBe('nosniff')
  expect(h['referrer-policy']).toBe('strict-origin-when-cross-origin')
  expect(h['x-powered-by']).toBeUndefined()
})

test('no gated (unapproved) text anywhere in public HTML or client payload', async ({ request }) => {
  const pages = ['/ar', '/ar/about', '/ar/founder', '/ar/team', '/ar/contact', '/ar/services/criminal-law']
  for (const p of pages) {
    const html = await (await request.get(p)).text()
    for (const s of ['المقيدين على العريضة', 'المليجي', 'data-pending', 'بانتظار اعتماد']) {
      expect(html.includes(s), `${p} contains ${s}`).toBe(false)
    }
  }
})
