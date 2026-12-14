import Link from 'next/link'
import { ArrowLeft, ArrowRight, LockKeyhole } from 'lucide-react'
import Motion from '@/components/animations/Motion'
import PageHero from '@/components/layout/PageHero'
import CtaBand from '@/components/layout/CtaBand'
import { href, type Locale } from '@/config/site'
import { getContent } from '@/content'
import { pageMeta } from '@/lib/seo/meta'

type P = { params: Promise<{ locale: Locale }> }
export async function generateMetadata({ params }: P) {
  const { locale } = await params
  return pageMeta(locale, '/confidentiality', getContent(locale).confidentiality.seo)
}

export default async function Confidentiality({ params }: P) {
  const { locale } = await params
  const c = getContent(locale)
  const k = c.confidentiality
  const t = c.common
  const Arrow = locale === 'ar' ? ArrowLeft : ArrowRight
  return (
    <Motion page>
      <PageHero locale={locale} kicker={k.kicker} title={k.title} img="/images/services/consultations.webp"
        crumbs={[{ label: t.nav.confidentiality }]} homeLabel={t.home} crumbLabel={t.breadcrumb} />
      <section className="section">
        <div className="container teaser__grid">
          <div className="teaser__body">
            <span className="conf__icon" data-reveal><LockKeyhole aria-hidden="true" /></span>
            <p className="lead-xl" data-fill>{k.paragraphs[0]}</p>
            <p data-reveal>{k.paragraphs[1]}</p>
            <div className="actions" data-reveal>
              <Link href={href(locale, '/privacy')} className="btn btn--line">{t.nav.privacy} <Arrow aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="teaser__media" data-clip>
            <img src="/images/site/about.webp" width="1400" height="1050" alt="" loading="lazy" />
          </div>
        </div>
      </section>
      <CtaBand locale={locale} />
    </Motion>
  )
}
