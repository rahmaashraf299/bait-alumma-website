import type { Metadata } from 'next'
import { ACTIVE_LOCALES, SITE_URL, href, business, type Locale } from '@/config/site'
import { REVIEW } from '@/config/approvals'

/** Page metadata: title, description, canonical, hreflang (published locales only), Open Graph, Twitter. */
export function pageMeta(locale: Locale, path: string, seo: { title: string; description: string }, opts: { image?: string; type?: 'website' | 'article'; publishedTime?: string; noindex?: boolean } = {}): Metadata {
  const languages: Record<string, string> = {}
  for (const l of ACTIVE_LOCALES) languages[l === 'ar' ? 'ar-EG' : 'en'] = href(l, path)
  if (ACTIVE_LOCALES.includes('ar')) languages['x-default'] = href('ar', path)
  const image = opts.image ?? '/images/site/hero-1200.webp'
  return {
    title: { absolute: seo.title },
    description: seo.description,
    alternates: { canonical: href(locale, path), languages },
    openGraph: {
      type: opts.type ?? 'website',
      title: seo.title,
      description: seo.description,
      url: href(locale, path),
      siteName: locale === 'ar' ? business.nameAr : business.nameEn,
      locale: locale === 'ar' ? 'ar_EG' : 'en_US',
      images: [{ url: image, width: 1200, height: 675 }],
      ...(opts.publishedTime ? { publishedTime: opts.publishedTime } : {}),
    },
    twitter: { card: 'summary_large_image', title: seo.title, description: seo.description, images: [image] },
    robots: REVIEW || opts.noindex ? { index: false, follow: false } : { index: true, follow: true },
  }
}

export const metadataBase = new URL(SITE_URL)
