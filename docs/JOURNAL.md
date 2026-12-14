# Beit Al-Umma Journal (يوميات بيت الأمة)

Articles are Markdown files in `content/journal/ar/` (Arabic) and `content/journal/en/` (English). Each language is
independent: an Arabic article does not need an English version. There is no admin panel, so edit the files and redeploy.

## Add an article

1. Copy `content/journal/ar/_template.md` to a new file, e.g. `content/journal/ar/new-labour-law-amendments.md`.
   (Files whose names start with `_` are ignored.)
2. Fill in the frontmatter:

```yaml
---
title: "عنوان المقال"
slug: new-labour-law-amendments      # URL: /ar/journal/new-labour-law-amendments (lowercase latin, digits, hyphens)
excerpt: "ملخص قصير للبطاقات ونتائج البحث."
category: legal-news                  # one of the slugs in content/journal/categories.ts
author: "مكتب بيت الأمة للمحاماة والاستشارات القانونية"
publishedAt: 2027-01-15               # YYYY-MM-DD; future dates stay hidden until that day and a rebuild
coverImage: /images/journal/new-labour-law-amendments.webp
coverImageAlt: "وصف الصورة"
featured: false                       # true = shown as the large featured item (the newest featured one wins)
published: false                      # true = public after the next build
seoTitle: "عنوان SEO"                  # optional, defaults to title
seoDescription: "وصف Meta"             # optional, defaults to excerpt
---
```

3. Write the body in Markdown (`##` headings, paragraphs, lists, links). Raw HTML and inline images are dropped
   for safety: use the cover image.
4. Add the cover image to `public/images/journal/` (WebP, about 1200×800).
5. Check it locally: `npm run dev:review` shows drafts. `npm run dev` shows only published ones.
6. Set `published: true` once the firm approves it, then rebuild and redeploy.

The build fails with a clear message if a required field is missing, the category is unknown, or the slug is invalid.

## Update, unpublish, translate

- **Update**: edit the file and redeploy. Keep the slug if the article is already public.
- **Unpublish**: set `published: false` and redeploy. The page then returns 404 and leaves the sitemap.
- **Categories**: edit `content/journal/categories.ts` (`slug`, `ar`, `en`).
- **English version**: create a file in `content/journal/en/` (its own slug, title, etc.). It goes public only
  when both the English locale is approved and the article has `published: true`.

## What appears where

- `/ar/journal`: featured item, then the latest items with search, category filter and "load more" (6 at a time).
  Shows an empty state when nothing is published.
- `/ar/journal/<slug>`: reading time, related items, share links (no third-party scripts), back link, CTA,
  Open Graph and BlogPosting JSON-LD.
- Home: the three newest published items. The section is hidden while there are none.
- Sitemap: published items only.

The files named `example-*.md` are development examples built from the official service text. They are marked
`published: false` and must not be published as articles.
