import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { href, type Locale } from '@/config/site'
import { categoryLabel } from '@/content/journal/categories'
import { formatDate, num } from '@/lib/format'

export type CardArticle = { slug: string; title: string; excerpt: string; category: string; publishedAt: string; coverImage: string; coverImageAlt: string; minutes: number; published: boolean }
export type CardLabels = { readMore: string; minutes: string; unpublished: string; featured?: string }

export default function ArticleCard({ a, locale, t, big = false, featured = false }: { a: CardArticle; locale: Locale; t: CardLabels; big?: boolean; featured?: boolean }) {
  const Arrow = locale === 'ar' ? ArrowLeft : ArrowRight
  return (
    <Link href={href(locale, `/journal/${a.slug}`)} className={`acard${big ? ' acard--big' : ''}`}>
      <div className="acard__media">
        <img src={a.coverImage} width={big ? 1200 : 640} height={big ? 800 : 427} alt={a.coverImageAlt} loading="lazy" />
      </div>
      <div className="acard__body">
        <span className="acard__cat">
          {featured && t.featured && <b className="acard__feat">{t.featured}</b>}
          {categoryLabel(a.category, locale)}
        </span>
        <h3>{a.title}</h3>
        <p>{a.excerpt}</p>
        <span className="acard__meta">
          <time dateTime={a.publishedAt}>{formatDate(a.publishedAt, locale)}</time> · {num(a.minutes, locale)} {t.minutes}
        </span>
        {!a.published && <span className="acard__tag" data-pending>{t.unpublished}</span>}
        <span className="link-arrow">{t.readMore} <Arrow aria-hidden="true" /></span>
      </div>
    </Link>
  )
}
