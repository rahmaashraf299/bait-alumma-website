import { Phone, Mail, Clock } from 'lucide-react'
import Motion from '@/components/animations/Motion'
import PageHero from '@/components/layout/PageHero'
import SiteForm from '@/components/forms/SiteForm'
import { business, tel, type Locale } from '@/config/site'
import { getContent } from '@/content'
import { num2 } from '@/lib/format'
import { shown } from '@/lib/content/gate'
import { pageMeta } from '@/lib/seo/meta'

type P = { params: Promise<{ locale: Locale }> }
export async function generateMetadata({ params }: P) {
  const { locale } = await params
  return pageMeta(locale, '/consultations', getContent(locale).consultations.seo, { image: '/images/services/consultations.webp' })
}

export default async function Consultations({ params }: P) {
  const { locale } = await params
  const c = getContent(locale)
  const k = c.consultations
  const t = c.common
  const options = [...c.services.map((s) => ({ value: s.slug, label: s.name })), ...(shown('generalConsultationOption') ? [{ value: 'general', label: k.form.general }] : [])]
  return (
    <Motion page>
      <PageHero locale={locale} kicker={k.kicker} title={k.title} text={k.text} img="/images/services/consultations.webp"
        crumbs={[{ label: t.nav.consultations }]} homeLabel={t.home} crumbLabel={t.breadcrumb} />
      <section className="section">
        <div className="container contact-grid">
          <div className="contact-card" data-reveal>
            <h2>{k.steps.title}</h2>
            <ol className="after after--num">
              {k.steps.items.map((s, i) => <li key={s}><b className="after__n">{num2(i + 1, locale)}</b> {s}</li>)}
            </ol>
            <ul className="contact-list">
              <li><span className="icon-badge"><Phone aria-hidden="true" /></span><span><small>{t.phone}</small>{business.phones.map((p, i) => <span key={p}>{i > 0 && ' – '}<a className="ltr" href={tel(p)}>{p}</a></span>)}</span></li>
              <li><span className="icon-badge"><Mail aria-hidden="true" /></span><span><small>{t.email}</small><a className="ltr" href={`mailto:${business.email}`}>{business.email}</a></span></li>
              <li><span className="icon-badge"><Clock aria-hidden="true" /></span><span><small>{t.hours}</small>{t.hoursText}</span></li>
            </ul>
          </div>
          <div data-reveal="0.15">
            <SiteForm kind="consultation" locale={locale} title={k.formTitle} labels={k.form} ui={c.formUi} options={options} />
          </div>
        </div>
      </section>
    </Motion>
  )
}
