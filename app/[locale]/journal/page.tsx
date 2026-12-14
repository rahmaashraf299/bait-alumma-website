import Link from 'next/link'
import { BookOpenText } from 'lucide-react'
import Motion from '@/components/animations/Motion'
import PageHero from '@/components/layout/PageHero'
import CtaBand from '@/components/layout/CtaBand'
import ArticleCard from '@/components/journal/ArticleCard'
import JournalBrowser from '@/components/journal/JournalBrowser'
import { href, type Locale } from '@/config/site'
import { getContent } from '@/content'
import { getArticles } from '@/lib/content/journal'
import { pageMeta } from '@/lib/seo/meta'

type P = { params: Promise<{ locale: Locale }> }
export async function generateMetadata({ params }: P) {
  const { locale } = await params
  return pageMeta(locale, '/journal', getContent(locale).journalUi.seo)
}

export default async function Journal({ params }: P) {
  const { locale } = await params
  const c = getContent(locale)
  const j = c.journalUi
  const t = c.common
  // Article bodies stay on the server: cards only need metadata.
  const all = getArticles(locale).map((a) => ({ ...a, body: "" }))
  const featured = all.find((a) => a.featured) ?? null
  const rest = featured ? all.filter((a) => a.slug !== featured.slug) : all
  return (
    <Motion page>
      <PageHero locale={locale} kicker={j.kicker} title={j.title} text={j.text} img="/images/site/about.webp"
        crumbs={[{ label: t.nav.journal }]} homeLabel={t.home} crumbLabel={t.breadcrumb} />
      <section className="section">
        <div className="container">
          {all.length === 0 ? (
            <div className="empty empty--box" role="status">
              <BookOpenText aria-hidden="true" />
              <b>{j.empty.title}</b>
              <p>{j.empty.text}</p>
              <Link href={href(locale, '/services')} className="btn btn--line">{t.nav.services}</Link>
            </div>
          ) : (
            <>
              {featured && <div className="jfeat" data-reveal><ArticleCard a={featured} locale={locale} t={j} big featured /></div>}
              {rest.length > 0 && <JournalBrowser articles={rest} locale={locale} t={j} />}
            </>
          )}
        </div>
      </section>
      <CtaBand locale={locale} />
    </Motion>
  )
}
