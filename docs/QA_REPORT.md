# QA Report — Beit Al-Umma production site

Date: 2026-12-10. All results below come from commands actually executed in the build environment. Anything not executed is listed under "Not verified".

## 1. Commands executed and results

| Check | Command | Result |
|---|---|---|
| Public build | `npm run build` | Pass — 25 static pages, 0 errors |
| Review build | `npm run build:review` | Pass — 47 pages, 0 errors |
| Type check | `npm run typecheck` | Pass — 0 errors |
| Lint | `npm run lint` | Pass — 0 problems |
| Unit tests | `npm run test:unit` | 13 passed, 0 failed |
| E2E (public + review) | `npx playwright test --trace off` | 67 passed, 0 failed |
| Gated-content leak scan | `scripts/check-public-leaks.sh` | OK — no gated content in 19 public pages |
| Dependency audit | `npm audit` | 0 vulnerabilities |

## 2. E2E coverage (Playwright, Chromium)

- **Routes:** every route returns 200, has exactly one H1, a canonical tag, no broken images, no horizontal overflow and no console errors.
- **Redirects and 404s:** `/` redirects to `/ar`; unknown URLs return a 404 with the site design.
- **SEO:** JSON-LD (LegalService, BreadcrumbList, Service, Person), OG and hreflang, sitemap, robots and security headers are checked. Gated text is absent from the public build.
- **Interactions:**
  - Hero carousel and auto-advance.
  - Services filter and search.
  - Mobile menu and header.
  - Journal empty state.
  - Team names hidden.
- **Forms:**
  - API test mode, validation and header-injection rejection.
  - Origin check, honeypot, rate limit (429) and 405 on GET.
  - Full consultation flow in the browser, with duplicate-click guard and no browser storage.
  - Contact failure state.
- **Responsive:** 11 routes × 8 widths (360, 390, 430, 768, 1024, 1280, 1440, 1920), with no horizontal overflow.
- **Review build:**
  - Ribbon, pending markers and noindex.
  - English LTR and the language switch, including English overflow checks at 360/768/1440.
  - Journal features and article page; home journal preview.
  - FAQ page; team names; general consultation option.

## 3. Visual comparison against the approved artifact

Method: `tests/visual/capture.mjs` captures the same states from the approved artifact build and from the new site with reduced motion. `tests/visual/diff.py` then measures the share of pixels that differ (threshold 24 per channel).

| State | 1440 | 768 | 390 |
|---|---|---|---|
| about | 3.2% | 5.6% | 6.1% |
| contact | 3.9% | 3.6% | 6.0% |
| footer | 4.4% | 7.0% | 8.9% |
| header | 4.7% | 3.2% | 0.0% |
| hero | 4.5% | 6.2% | 15.8% |
| mobile-menu | — | 5.3% | 6.7% |
| service-detail | 3.7% | 4.5% | 6.9% |
| services-directory | 2.6% | 12.6% | 4.3% |
| team | 2.9% | 3.6% | 4.9% |

Interpretation: the colours, typography, spacing system, components and animations are the artifact's own CSS and engine. The remaining differences come from content the Word document required:
- longer official hero copy, which also pushes the mobile hero taller (390 hero);
- renamed navigation labels;
- breadcrumbs added for SEO;
- 8 services instead of the artifact's set (768 services directory);
- updated footer details.

This is **not** a pixel-perfect match, and none is claimed.

## 4. Performance (measured in headless Chromium against `next start`, localhost)

| Width | Route | LCP | CLS |
|---|---|---|---|
| 390 | /ar | 192 ms | 0.000 |
| 390 | /ar/services/labor-law | 140 ms | 0.000 |
| 390 | /ar/consultations | 144 ms | 0.000 |
| 1440 | /ar | 256 ms | 0.000 |
| 1440 | /ar/services/labor-law | 184 ms | 0.000 |
| 1440 | /ar/consultations | 160 ms | 0.000 |

These are localhost figures with no network throttling. They are not a Lighthouse score; Lighthouse is not installed here.

Total client JS chunks: ~808 KB uncompressed.

## 5. Not verified

- **Production email delivery:** no provider account or verified sender exists. Only test mode was exercised.
- **Google Maps embed render:** the sandbox proxy blocks www.google.com. The iframe markup and CSP are in place.
- **Accessibility:**
  - Covered: one H1 per page, skip link, labels, error summary focus, keyboard-reachable menu and reduced motion.
  - Not run: an automated axe audit and a manual screen-reader pass.
- **Browsers:** only Chromium was tested; Firefox and Safari were not.
- **Lighthouse and a real-network performance audit.**

## 6. Known content gaps

- Founder portrait: none was supplied and none was generated.
- Team photos: none were supplied.
- Approved journal articles: none exist; the journal shows its empty state and the home preview is hidden.
- See `docs/PUBLICATION_CHECKLIST.md` for the outstanding written approvals.
