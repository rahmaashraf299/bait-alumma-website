import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Motion from '@/components/animations/Motion'
import PageHero from '@/components/layout/PageHero'
import CtaBand from '@/components/layout/CtaBand'
import ServiceDirectory from '@/components/services/ServiceDirectory'
import { href, type Locale } from '@/config/site'
import { getContent } from '@/content'
import { pageMeta } from '@/lib/seo/meta'

type P = { params: Promise<{ locale: Locale }> }
export async function generateMetadata({ params }: P) {
  const { locale } = await params
  return pageMeta(locale, '/services', getContent(locale).servicesIntro.seo)
}

export default async function Services({ params }: P) {
  const { locale } = await params
  const c = getContent(locale)
  const si = c.servicesIntro
  const t = c.common
  const Arrow = locale === 'ar' ? ArrowLeft : ArrowRight
  const items = c.services.map((s) => ({ slug: s.slug, name: s.name, headline: s.headline, text: s.intro.join(' '), img: s.img, audiences: s.audiences }))
  return (
    <Motion page>
      <PageHero locale={locale} kicker={si.kicker} title={si.title} text={si.text} img="/images/services/military.webp"
        crumbs={[{ label: t.nav.services }]} homeLabel={t.home} crumbLabel={t.breadcrumb} />
      <section className="section">
        <div className="container index-wrap">
          <ServiceDirectory items={items} locale={locale} t={{ filterLabel: si.filterLabel, searchLabel: si.searchLabel, searchPlaceholder: si.searchPlaceholder, empty: si.empty, audiences: t.audiences }} />
        </div>
      </section>
      <section className="section section--deep">
        <div className="container split-cta">
          <div>
            <h2 className="h-lg" data-words>{t.cta.title}</h2>
            <p className="muted" data-reveal>{si.scopeCtaText}</p>
          </div>
          <div className="actions" data-reveal>
            <Link href={href(locale, '/consultations')} className="btn">{si.consult} <Arrow aria-hidden="true" /></Link>
            <Link href={href(locale, '/contact')} className="btn btn--line">{t.nav.contact}</Link>
          </div>
        </div>
      </section>
      <CtaBand locale={locale} />
    </Motion>
  )
}
