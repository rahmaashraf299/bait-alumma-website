import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Motion from '@/components/animations/Motion'
import PageHero from '@/components/layout/PageHero'
import CtaBand from '@/components/layout/CtaBand'
import { href, type Locale } from '@/config/site'
import { getContent } from '@/content'
import { num2 } from '@/lib/format'
import { pageMeta } from '@/lib/seo/meta'

type P = { params: Promise<{ locale: Locale }> }
export async function generateMetadata({ params }: P) {
  const { locale } = await params
  return pageMeta(locale, '/who-we-serve', getContent(locale).whoWeServe.seo)
}

export default async function WhoWeServe({ params }: P) {
  const { locale } = await params
  const c = getContent(locale)
  const w = c.whoWeServe
  const t = c.common
  const Arrow = locale === 'ar' ? ArrowLeft : ArrowRight
  const byslug = Object.fromEntries(c.services.map((s) => [s.slug, s]))
  return (
    <Motion page>
      <PageHero locale={locale} kicker={w.kicker} title={w.title} text={w.text} img="/images/services/company-formation.webp"
        crumbs={[{ label: t.nav.whoWeServe }]} homeLabel={t.home} crumbLabel={t.breadcrumb} />
      <section className="section">
        <div className="container">
          {w.groups.map((g, i) => (
            <div className="aud" key={g.id} id={g.id}>
              <div className="aud__k" data-reveal><b>{num2(i + 1, locale)}</b><h2>{g.title}</h2></div>
              <div>
                <p className="lead-xl" data-reveal>{g.text}</p>
                <p className="kicker" data-reveal>{w.related}</p>
                <div className="aud__links" data-reveal>
                  {g.links.map((l) => <Link key={l} href={href(locale, `/services/${l}`)}>{byslug[l].name} <Arrow aria-hidden="true" /></Link>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <CtaBand locale={locale} />
    </Motion>
  )
}
