import type { MetadataRoute } from 'next'
import { ACTIVE_LOCALES, SITE_URL, href } from '@/config/site'
import { shown } from '@/lib/content/gate'
import { REVIEW } from '@/config/approvals'
import { getContent } from '@/content'
import { getArticles } from '@/lib/content/journal'

const STATIC = ['/', '/about', '/founder', '/services', '/who-we-serve', '/team', '/confidentiality', '/contact', '/consultations', '/journal', '/privacy']

export default function sitemap(): MetadataRoute.Sitemap {
  if (REVIEW) return []
  const alt = (p: string) => ({ languages: Object.fromEntries(ACTIVE_LOCALES.map((l) => [l === 'ar' ? 'ar-EG' : 'en', SITE_URL + href(l, p)])) })
  const out: MetadataRoute.Sitemap = []
  for (const l of ACTIVE_LOCALES) {
    const paths = [...STATIC, ...(shown('faqPage') ? ['/faq'] : []), ...getContent(l).services.map((s) => `/services/${s.slug}`)]
    for (const p of paths) out.push({ url: SITE_URL + href(l, p), changeFrequency: 'monthly', priority: p === '/' ? 1 : 0.7, alternates: alt(p) })
    for (const a of getArticles(l).filter((x) => x.published)) out.push({ url: SITE_URL + href(l, `/journal/${a.slug}`), lastModified: a.publishedAt, priority: 0.5 })
  }
  return out
}
