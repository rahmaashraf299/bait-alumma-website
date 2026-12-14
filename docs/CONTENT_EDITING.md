# Editing website content

All wording lives in `content/`. Rebuild and redeploy after any change.

| What | File |
|---|---|
| Header/footer labels, CTA band, 404 text | `content/<ar|en>/common.ts` |
| Home (hero slides, about block, why-us, journal/consultation teasers) | `content/<ar|en>/home.ts` |
| About (paragraphs, vision, mission, values) | `content/<ar|en>/about.ts` |
| Founder (bio, qualifications, memberships) | `content/<ar|en>/founder.ts` |
| Services directory + the 8 service pages (text, SEO, audiences, image, icon) | `content/<ar|en>/services.ts` |
| Who we serve, team, confidentiality | `content/<ar|en>/pages.ts` |
| Contact, consultations, form messages, privacy, FAQ, journal labels | `content/<ar|en>/forms.ts` |
| Address, phones, email, hours, map query | `config/site.ts` |
| Journal categories | `content/journal/categories.ts` |

The Arabic files hold the official wording from the content document. The English files must keep exactly the same
structure; TypeScript (`npm run typecheck`) reports anything missing.

## Items awaiting approval

Any value written as `{ text, fallback, gate: '<flag>' }`, or any list item with `gate`, is shown publicly only when
`config/approvals.ts` has that flag set to `true`. Until then, public builds show the `fallback`, or leave the item
out. Review builds (`npm run dev:review`) show the official text with an "awaiting approval" marker.

## Services

Each service object has: `slug` (URL), `name`, `h1`, `headline`, `intro[]`, `sections[]` (`list`, `steps`, `text`,
`pairs`), `cta`, `seo`, `audiences` (`ind`, `co`, `inv`: drives the directory filter), `img`, `icon`.
Do not change slugs after launch, because they are the public URLs.

## Images

- Put files in `public/images/<brand|site|services|journal|founder|team>/` as WebP (AVIF is also fine). Keep a
  1200px version and a `-640` version for cards. Keep the original aspect ratio.
- Service images are referenced by name in `services.ts` (`img: 'labor'` → `/images/services/labor.webp` and `labor-640.webp`).
- **Founder photo**: none has been supplied yet. The crest stands in for it. When the official portrait arrives, add it to
  `public/images/founder/` and replace `CREST` in `app/[locale]/founder/page.tsx` and `components/sections/FounderBlocks.tsx`.
- **Team**: names are in `content/<locale>/pages.ts` (`team.members`) and are shown only after `teamMembers` is
  approved. Do not add photos until the firm supplies official ones.

## English

English stays out of the public site until `approvals.englishTranslation` is `true`. Once it is true, `/en/...`
pages, the language switch, hreflang and English sitemap entries all appear automatically.
