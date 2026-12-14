import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Motion from '@/components/animations/Motion'
import PageHero from '@/components/layout/PageHero'
import CtaBand from '@/components/layout/CtaBand'
import ArticleCard from '@/components/journal/ArticleCard'
import ShareLinks from '@/components/journal/ShareLinks'
import { ACTIVE_LOCALES, business, href, SITE_URL, type Locale } from '@/config/site'
import { getContent } from '@/content'
import { categoryLabel } from '@/content/journal/categories'
import { getArticle, getArticles, related, renderMarkdown } from '@/lib/content/journal'
import { formatDate, num } from '@/lib/format'
import { JsonLd } from '@/lib/seo/jsonld'
import { pageMeta } from '@/lib/seo/meta'

type P = { params: Promise<{ locale: Locale; slug: string }> }

export function generateStaticParams() {
  // Next requires at least one param for static export of a dynamic segment; a placeholder renders 404.
  const out = ACTIVE_LOCALES.flatMap((locale) => getArticles(locale).map((a) => ({ locale, slug: a.slug })))
  return out.length ? out : [{ locale: ACTIVE_LOCALES[0], slug: '__none' }]
}

export async function generateMetadata({ params }: P) {
  const { locale, slug } = await params
  const a = getArticle(locale, slug)
  if (!a) return {}
  return pageMeta(locale, `/journal/${slug}`, { title: a.seoTitle, description: a.seoDescription }, {
    image: a.coverImage, type: 'article', publishedTime: a.publishedAt, noindex: !a.published,
  })
}

export default async function ArticlePage({ params }: P) {
  const { locale, slug } = await params
  const a = getArticle(locale, slug)
  if (!a) notFound()
  const c = getContent(locale)
  const j = c.journalUi
  const t = c.common
  const Back = locale === 'ar' ? ArrowRight : ArrowLeft
  const url = SITE_URL + href(locale, `/journal/${a.slug}`)
  const rel = related(a, getArticles(locale))
  return (
    <Motion page>
      <PageHero locale={locale} kicker={categoryLabel(a.category, locale)} title={a.title} text={a.excerpt} img={a.coverImage}
        crumbs={[{ label: t.nav.journal, path: '/journal' }, { label: a.title }]} homeLabel={t.home} crumbLabel={t.breadcrumb} />
      <section className="section">
        <div className="container art-w">
          <aside className="toc art-meta">
            <Link href={href(locale, '/journal')} className="back"><Back aria-hidden="true" />{j.back}</Link>
            <dl>
              <div><dt>{j.by}</dt><dd>{a.author}</dd></div>
              <div><dt>{j.published}</dt><dd><time dateTime={a.publishedAt}>{formatDate(a.publishedAt, locale)}</time></dd></div>
            </dl>
            <p className="art-read">{num(a.minutes, locale)} {a.minutes === 1 ? j.minute : j.minutes}</p>
            {!a.published && <p className="pending pending--sm" data-pending>{j.unpublished}</p>}
            <ShareLinks url={url} title={a.title} t={j} />
          </aside>
          <article className="prose">
            <figure className="art-cover"><img src={a.coverImage} alt={a.coverImageAlt} width="1200" height="800" /></figure>
            <div dangerouslySetInnerHTML={{ __html: renderMarkdown(a.body) }} />
            <p className="muted art-disclaimer">{j.disclaimer}</p>
          </article>
        </div>
      </section>
      {rel.length > 0 && (
        <section className="section section--deep" aria-labelledby="rel-title">
          <div className="container">
            <h2 id="rel-title" className="h-lg" data-words>{j.related}</h2>
            <div className="jgrid" data-stagger>{rel.map((x) => <ArticleCard key={x.slug} a={x} locale={locale} t={j} />)}</div>
          </div>
        </section>
      )}
      <CtaBand locale={locale} />
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'BlogPosting', headline: a.title, description: a.seoDescription,
        image: SITE_URL + a.coverImage, datePublished: a.publishedAt, inLanguage: locale, mainEntityOfPage: url,
        author: { '@type': 'Person', name: a.author },
        publisher: { '@type': 'Organization', name: locale === 'ar' ? business.nameAr : business.nameEn, logo: { '@type': 'ImageObject', url: SITE_URL + '/images/brand/crest-128.png' } },
      }} />
    </Motion>
  )
}
