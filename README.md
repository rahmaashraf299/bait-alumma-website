# Beit Al-Umma Law Firm — website

**مكتب بيت الأمة للمحاماة والاستشارات القانونية**

This is the production implementation of the approved design: one Next.js (App Router) and TypeScript website, statically generated.

- Arabic (RTL) is the default language. English (LTR) drafts are included but stay out of public builds until they are approved.
- Content lives in static files in `content/`.
- The only server-side code is two small email endpoints for the contact form and the consultation form.

The site has **no** database, CMS, admin area, login or accounts, and no separate backend.

## Quick start

```bash
npm install
npm run dev            # http://localhost:3000  (public view; email in test mode when no credentials)
npm run dev:review     # http://localhost:3001  (review view: shows items awaiting approval, English drafts)
```

Production build and run:

```bash
npm run build && npm run start                 # public build  → .next/
npm run build:review && npm run start:review   # local review build → .next-review/ (never deploy)
```

Requirements: Node.js 20.9+ (tested on Node 22).

## Scripts

| Script | What it does |
|---|---|
| `dev` / `dev:review` | Development server (public / review view) |
| `build` / `build:review` | Production build (public / review) |
| `start` / `start:review` | Serve the production build on port 3000 / 3001 |
| `typecheck` | `tsc --noEmit` (strict) |
| `lint` | ESLint (next/core-web-vitals + TypeScript) |
| `test:unit` | Node test runner: validation, frontmatter, reading time, journal examples unpublished |
| `test:e2e` | Playwright against both builds (build both first) |
| `scripts/check-public-leaks.sh` | Fails if any text awaiting approval appears in the public HTML |

## Structure

```
app/
  [locale]/            pages: home, about, founder, services, services/[slug], who-we-serve, team,
                       confidentiality, contact, consultations, journal, journal/[slug], privacy, faq, 404
  api/contact          POST → validated email to CONTACT_RECIPIENT_EMAIL
  api/consultations    POST → validated email to CONSULTATION_RECIPIENT_EMAIL
  global-not-found.tsx 404 for URLs outside a locale
  sitemap.ts, robots.ts
  globals.css          the approved design system (copied unchanged) + a marked "production additions" block
components/            layout (header, footer, page hero, CTA), sections (hero slider, founder blocks, FAQ),
                       services (directory), journal, forms, animations (Motion wrapper), ui
config/
  approvals.ts         publication approvals (all false until the firm approves in writing)
  site.ts              locales, site URL, official business details
content/
  ar/*.ts, en/*.ts     all page wording (Arabic = official; English = drafts)
  journal/ar|en/*.md   journal articles (Markdown + frontmatter); categories.ts
lib/
  motion/engine.ts     the approved animation engine (GSAP + ScrollTrigger), ported unchanged in behaviour
  content/             gate resolver, journal loader, frontmatter parser
  validation/forms.ts  shared client/server validation
  email/               Resend delivery, origin check, rate limit, templates, shared handler
  seo/                 metadata, JSON-LD
public/images/         brand, site, services, journal (founder/ and team/ are empty: no official photos yet)
tests/unit, tests/e2e, tests/visual
docs/                  deployment, email, content, journal, publication checklist, QA report
```

## Documentation

- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md): hosting, domain, environment variables
- [docs/EMAIL.md](docs/EMAIL.md): email provider, recipients, test mode, security
- [docs/CONTENT_EDITING.md](docs/CONTENT_EDITING.md): pages, services, team, images, translations
- [docs/JOURNAL.md](docs/JOURNAL.md): adding, publishing and translating journal articles
- [docs/PUBLICATION_CHECKLIST.md](docs/PUBLICATION_CHECKLIST.md): approvals and settings required before going live
- [docs/QA_REPORT.md](docs/QA_REPORT.md): tests executed, visual comparison, known limitations
