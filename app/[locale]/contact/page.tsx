import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react'
import Motion from '@/components/animations/Motion'
import PageHero from '@/components/layout/PageHero'
import SiteForm from '@/components/forms/SiteForm'
import { business, tel, type Locale } from '@/config/site'
import { getContent } from '@/content'
import { pageMeta } from '@/lib/seo/meta'

type P = { params: Promise<{ locale: Locale }> }
export async function generateMetadata({ params }: P) {
  const { locale } = await params
  return pageMeta(locale, '/contact', getContent(locale).contact.seo, { image: '/images/site/contact.webp' })
}

export default async function Contact({ params }: P) {
  const { locale } = await params
  const c = getContent(locale)
  const k = c.contact
  const t = c.common
  const q = encodeURIComponent(business.mapQuery)
  return (
    <Motion page>
      <PageHero locale={locale} kicker={k.kicker} title={k.title} text={k.text} img="/images/site/contact.webp"
        crumbs={[{ label: t.nav.contact }]} homeLabel={t.home} crumbLabel={t.breadcrumb} />
      <section className="section">
        <div className="container contact-grid">
          <div className="contact-card" data-reveal>
            <h2>{k.detailsTitle}</h2>
            <ul className="contact-list">
              <li><span className="icon-badge"><MapPin aria-hidden="true" /></span><span><small>{t.address}</small>{locale === 'ar' ? business.addressAr : business.addressEn}</span></li>
              <li><span className="icon-badge"><Phone aria-hidden="true" /></span><span><small>{k.phones}</small>{business.phones.map((p, i) => <span key={p}>{i > 0 && ' – '}<a className="ltr" href={tel(p)}>{p}</a></span>)}</span></li>
              <li><span className="icon-badge"><Mail aria-hidden="true" /></span><span><small>{t.email}</small><a className="ltr" href={`mailto:${business.email}`}>{business.email}</a></span></li>
              <li><span className="icon-badge"><Clock aria-hidden="true" /></span><span><small>{t.hours}</small>{t.hoursText}</span></li>
            </ul>
          </div>
          <div data-reveal="0.15">
            <SiteForm kind="contact" locale={locale} title={k.formTitle} labels={k.form} ui={c.formUi}
              options={c.services.map((s) => ({ value: s.slug, label: s.name }))} />
          </div>
        </div>
      </section>
      <section className="section section--deep" aria-labelledby="map-title">
        <div className="container">
          <h2 id="map-title" className="h-md" data-reveal>{k.mapTitle}</h2>
          <div className="map" data-reveal>
            <iframe title={k.mapTitle} src={`https://www.google.com/maps?q=${q}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <a className="link-arrow map__open" href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer">
            {k.mapOpen} <ExternalLink aria-hidden="true" />
          </a>
        </div>
      </section>
    </Motion>
  )
}
