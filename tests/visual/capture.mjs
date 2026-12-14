/**
 * Visual comparison: captures matching states of the approved artifact (served from its build, default
 * http://127.0.0.1:4175, hash routes) and of this site (default http://localhost:3000), at the same viewports,
 * with motion reduced so states are deterministic. Then run tests/visual/diff.py to compute pixel differences.
 * Usage: node tests/visual/capture.mjs [outDir]
 */
import { chromium } from 'playwright'
import fs from 'node:fs'
// The artifact build maps plain hashes to pages: #services, #contact, #<service-slug>.
const ART = process.env.ARTIFACT_URL || 'http://127.0.0.1:4175/'
const NEW = process.env.SITE_URL || 'http://localhost:3000'
const out = process.argv[2] || 'tests/visual/output'
const states = [
  // name, artifact path, new path, clip (null = viewport), prepare
  ['header', '', '/ar', { x: 0, y: 0, height: 90 }],
  ['hero', '', '/ar', null],
  ['services-directory', '#services', '/ar/services', null],
  ['service-detail', '#labour', '/ar/services/labor-law', null],
  ['about', '#about', '/ar/about', null],
  ['team', '#team', '/ar/team', null],
  ['contact', '#contact', '/ar/contact', null],
  ['footer', '', '/ar', 'footer'],
  ['mobile-menu', '', '/ar', 'menu'],
]
;(async () => {
  fs.mkdirSync(out, { recursive: true })
  const b = await chromium.launch()
  for (const w of [1440, 768, 390]) {
    const page = await b.newPage({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' })
    for (const [name, a, n, clip] of states) {
      if (clip === 'menu' && w > 1080) continue
      for (const [tag, url] of [['artifact', ART + a], ['site', NEW + n]]) {
        await page.goto('about:blank')
        await page.goto(url, { waitUntil: 'networkidle' })
        await page.waitForTimeout(700)
        const file = `${out}/${name}-${w}-${tag}.png`
        if (clip === 'footer') await page.locator('footer').screenshot({ path: file })
        else if (clip === 'menu') { await page.locator('.burger').click(); await page.waitForTimeout(500); await page.screenshot({ path: file }) }
        else await page.screenshot({ path: file, clip: clip ? { ...clip, width: w } : undefined })
      }
    }
    await page.close()
  }
  await b.close()
})()
