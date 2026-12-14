import 'server-only'
import fs from 'node:fs'
import path from 'node:path'
import { Marked } from 'marked'
import type { Locale } from '@/config/site'
import { REVIEW } from '@/config/approvals'
import { isCategory, type JournalCategory } from '@/content/journal/categories'
import { parseFrontmatter } from './frontmatter'
import { readingMinutes } from './reading'

export type Article = {
  title: string; slug: string; excerpt: string; category: JournalCategory; author: string; publishedAt: string
  coverImage: string; coverImageAlt: string; featured: boolean; published: boolean; seoTitle: string; seoDescription: string
  body: string; minutes: number; locale: Locale
}

const ROOT = path.join(process.cwd(), 'content', 'journal')
const REQUIRED = ['title', 'slug', 'excerpt', 'category', 'author', 'publishedAt', 'coverImage', 'coverImageAlt', 'published'] as const

function load(locale: Locale): Article[] {
  const dir = path.join(ROOT, locale)
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir).filter((f) => /\.mdx?$/.test(f) && !f.startsWith('_')).map((f) => {
    const { data, body } = parseFrontmatter(fs.readFileSync(path.join(dir, f), 'utf8'))
    for (const k of REQUIRED) if (data[k] === undefined || data[k] === '') throw new Error(`Journal ${locale}/${f}: missing "${k}"`)
    const category = String(data.category)
    if (!isCategory(category)) throw new Error(`Journal ${locale}/${f}: unknown category "${category}" (see content/journal/categories.ts)`)
    if (!/^[a-z0-9-]+$/.test(String(data.slug))) throw new Error(`Journal ${locale}/${f}: slug must be lowercase latin letters, digits and hyphens`)
    return {
      title: String(data.title), slug: String(data.slug), excerpt: String(data.excerpt), category, author: String(data.author),
      publishedAt: String(data.publishedAt), coverImage: String(data.coverImage), coverImageAlt: String(data.coverImageAlt),
      featured: data.featured === true, published: data.published === true,
      seoTitle: String(data.seoTitle || data.title), seoDescription: String(data.seoDescription || data.excerpt),
      body, minutes: readingMinutes(body), locale,
    }
  })
}

/**
 * Articles visible in this build, newest first.
 * Public builds: only `published: true` with a publish date that is not in the future.
 * Review builds: drafts too (marked as drafts on the page).
 */
export function getArticles(locale: Locale): Article[] {
  const today = new Date().toISOString().slice(0, 10)
  return load(locale)
    .filter((a) => REVIEW || (a.published && a.publishedAt <= today))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
}

export const getArticle = (locale: Locale, slug: string) => getArticles(locale).find((a) => a.slug === slug)

/** Markdown to HTML. Raw HTML in the source is dropped: articles are text, links, lists and headings. */
const md = new Marked({
  gfm: true,
  async: false,
  renderer: { html: () => '' },
  walkTokens(t) {
    // Only safe link targets; images are not allowed in body text (use coverImage).
    if (t.type === 'link' && !/^(https?:|mailto:|tel:|\/|#)/i.test(t.href)) t.href = '#'
    if (t.type === 'image') Object.assign(t, { type: 'text', raw: t.text, text: t.text })
  },
})
export function renderMarkdown(src: string) {
  return md.parse(src) as string
}

export function related(a: Article, all: Article[], n = 3) {
  const others = all.filter((x) => x.slug !== a.slug)
  return [...others.filter((x) => x.category === a.category), ...others.filter((x) => x.category !== a.category)].slice(0, n)
}
