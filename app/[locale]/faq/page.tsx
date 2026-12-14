import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Motion from '@/components/animations/Motion'
import PageHero from '@/components/layout/PageHero'
import FaqList from '@/components/sections/FaqList'
import { PendingBadge } from '@/components/ui/Pending'
import { href, type Locale } from '@/config/site'
import { getContent } from '@/content'
import { shown, pendingGate } from '@/lib/content/gate'
import { pageMeta } from '@/lib/seo/meta'
import { JsonLd } from '@/lib/seo/jsonld'

type P = { params: Promise<{ locale: Locale }> }
export async function generateMetadata({ params }: P) {
  const { locale } = await params
  return pageMeta(locale, '/faq', getContent(locale).faq.seo, { noindex: !shown('faqPage') })
}

/** FAQ: drafted wording, review build only until `approvals.faqPage` is true. */
export default async function Faq({ params }: P) {
  if (!shown('faqPage')) notFound()
  const { locale } = await params
  const c = getContent(locale)
  const f = c.faq
  const t = c.common
  const Arrow = locale === 'ar' ? ArrowLeft : ArrowRight
  return (
    <Motion page>
      <PageHero locale={locale} kicker={f.kicker} title={f.title} text={f.text} img="/images/site/contact.webp"
        crumbs={[{ label: t.nav.faq }]} homeLabel={t.home} crumbLabel={t.breadcrumb} />
      {pendingGate('faqPage') && <div className="container"><PendingBadge label={t.pending} small={false} /></div>}
      <section className="section">
        <FaqList items={f.items} all={f.all} filter={f.filter} locale={locale} />
      </section>
      <section className="section section--deep">
        <div className="container split-cta">
          <div>
            <h2 className="h-lg" data-words>{f.more.title}</h2>
            <p className="muted" data-reveal>{f.more.text}</p>
          </div>
          <div className="actions" data-reveal>
            <Link href={href(locale, '/consultations')} className="btn">{t.nav.consultations} <Arrow aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'FAQPage',
        mainEntity: f.items.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
      }} />
    </Motion>
  )
}
