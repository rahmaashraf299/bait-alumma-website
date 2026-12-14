import { expect, type Page } from '@playwright/test'

export const SERVICES = ['criminal-law', 'civil-law', 'commercial-law', 'company-formation', 'labor-law', 'administrative-law', 'military-law', 'family-law']
export const PUBLIC_ROUTES = ['/ar', '/ar/about', '/ar/founder', '/ar/services', ...SERVICES.map((s) => `/ar/services/${s}`), '/ar/who-we-serve', '/ar/team',
  '/ar/confidentiality', '/ar/contact', '/ar/consultations', '/ar/journal', '/ar/privacy']

/** Collects console errors and page errors (ignoring the Google Maps iframe, which is third-party). */
export function watchErrors(page: Page) {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => { if (m.type() === 'error' && !/google|maps|gstatic/i.test(m.text())) errors.push(m.text()) })
  page.on('requestfailed', (r) => { if (!/google|gstatic/.test(r.url()) && !/ERR_ABORTED/.test(r.failure()?.errorText ?? '')) errors.push(`failed: ${r.url()}`) })
  return errors
}

export async function noHorizontalOverflow(page: Page) {
  const o = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  expect(o, 'horizontal overflow in px').toBeLessThanOrEqual(1)
}

/** Unique client address per test so the per-IP rate limit never interferes. */
export const uniqueIp = () => `10.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`
