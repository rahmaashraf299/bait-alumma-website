import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Phone } from 'lucide-react'
import Motion from '@/components/animations/Motion'
import PageHero from '@/components/layout/PageHero'
import CtaBand from '@/components/layout/CtaBand'
import { ACTIVE_LOCALES, business, href, SITE_URL, tel, type Locale } from '@/config/site'
import { getContent, getService } from '@/content'
import type { ServiceSection } from '@/content/types'
import { num2 } from '@/lib/format'
import { pageMeta } from '@/lib/seo/meta'
import { JsonLd } from '@/lib/seo/jsonld'

type P = { params: Promise<{ locale: Locale; slug: string }> }

export function generateStaticParams() {
  return ACTIVE_LOCALES.flatMap((locale) => getContent(locale).services.map((s) => ({ locale, slug: s.slug })))
}

export async function generateMetadata({ params }: P) {
  const { locale, slug } = await params
  const s = getService(locale, slug)
  if (!s) return {}
  return pageMeta(locale, `/services/${slug}`, s.seo, { image: `/images/services/${s.img}.webp` })
}

function Section({ s, locale }: { s: ServiceSection; locale: Locale }) {
  switch (s.kind) {
    case 'list':
      return (
        <>
          <h2 className="h-md" data-reveal>{s.title}</h2>
          <ol className="works">
            {s.items.map((it, i) => <li key={it} data-reveal><span className="works__num">{num2(i + 1, locale)}</span><span>{it}</span></li>)}
          </ol>
        </>
      )
    case 'text':
      return (
        <>
          <h2 className="h-md" data-reveal>{s.title}</h2>
          <blockquote className="quote" data-reveal>{s.text}</blockquote>
        </>
      )
    case 'pairs':
      return (
        <>
          <h2 className="h-md" data-reveal>{s.title}</h2>
          <div className="valg valg--2 valg--tight" data-stagger>
            {s.items.map((p) => <div className="val" key={p.label}><h3>{p.label}</h3><p>{p.text}</p></div>)}
          </div>
        </>
      )
    default:
      return null
  }
}

export default async function ServicePage({ params }: P) {
  const { locale, slug } = await params
  const c = getContent(locale)
  const idx = c.services.findIndex((x) => x.slug === slug)
  if (idx < 0) notFound()
  const s = c.services[idx]
  const si = c.servicesIntro
  const t = c.common
  const Arrow = locale === 'ar' ? ArrowLeft : ArrowRight
  const n = c.services.length
  const next = c.services[(idx + 1) % n]
  const prev = c.services[(idx + n - 1) % n]
  const steps = s.sections.find((x) => x.kind === 'steps')
  const body = s.sections.filter((x) => x.kind !== 'steps')
  const related = c.services.filter((x) => x.slug !== s.slug && x.audiences.some((a) => s.audiences.includes(a))).slice(0, 3)

  return (
    <Motion page>
      <PageHero locale={locale} kicker={`${si.service} ${num2(idx + 1, locale)} ${si.of} ${num2(n, locale)}`} title={s.h1} text={s.headline}
        img={`/images/services/${s.img}.webp`} crumbs={[{ label: t.nav.services, path: '/services' }, { label: s.name }]} homeLabel={t.home} crumbLabel={t.breadcrumb} />
      <section className="section">
        <div className="container detail">
          <article>
            <p className="svc-summary" data-reveal>{s.seo.description}</p>
            {s.intro.map((p, i) => <p key={i} className={i === 0 ? 'lead-xl' : undefined} data-fill={i === 0 ? '' : undefined} data-reveal={i === 0 ? undefined : ''}>{p}</p>)}
            {body.map((x) => <Section key={x.title} s={x} locale={locale} />)}
          </article>
          <aside className="aside">
            <div className="aside__card" data-reveal>
              <p className="kicker">{si.scopeCta}</p>
              <p>{si.scopeCtaText}</p>
              <Link href={href(locale, '/consultations')} className="btn">{si.consult}</Link>
              <a href={tel(business.phones[0])} className="btn btn--line"><Phone aria-hidden="true" /><span className="ltr">{business.phones[0]}</span></a>
            </div>
            <div className="aside__card aside__fit" data-reveal>
              <p className="kicker">{si.fits}</p>
              <div className="auds">{s.audiences.map((a) => <span key={a}>{t.audiences[a]}</span>)}</div>
            </div>
            <nav className="snav" aria-label={si.all} data-reveal>
              <p className="kicker">{t.nav.services}</p>
              {c.services.map((x, i) => (
                <Link key={x.slug} href={href(locale, `/services/${x.slug}`)} aria-current={x.slug === s.slug ? 'page' : undefined}><span>{num2(i + 1, locale)}</span>{x.name}</Link>
              ))}
            </nav>
          </aside>
        </div>
      </section>
      {steps && steps.kind === 'steps' && (
        <section className="section section--olive" aria-labelledby="steps-title">
          <div className="container">
            <p className="kicker" data-reveal>{s.name}</p>
            <h2 id="steps-title" className="h-xl" data-words>{steps.title}</h2>
            <ol className={`how how--${steps.items.length}`} data-stagger>
              {steps.items.map((it, i) => (
                <li key={it}><span className="how__num">{num2(i + 1, locale)}</span><p>{it}</p></li>
              ))}
            </ol>
          </div>
        </section>
      )}
      {related.length > 0 && (
        <section className="section" aria-labelledby="rel-title">
          <div className="container">
            <p className="kicker" id="rel-title" data-reveal>{si.related}</p>
            <div className="rel" data-stagger>
              {related.map((x) => (
                <Link key={x.slug} href={href(locale, `/services/${x.slug}`)} className="rel__card">
                  <small>{num2(c.services.indexOf(x) + 1, locale)}</small>
                  <b>{x.name}</b>
                  <p>{x.headline}</p>
                  <span className="link-arrow">{t.learnMore} <Arrow aria-hidden="true" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <nav className="container pn" aria-label={si.all}>
        <Link href={href(locale, `/services/${prev.slug}`)}><small>{si.prev}</small><b>{prev.name}</b></Link>
        <Link href={href(locale, '/services')} className="pn__next"><small>{si.allText}</small><b>{si.all}</b></Link>
      </nav>
      <Link href={href(locale, `/services/${next.slug}`)} className="next">
        <img src={`/images/services/${next.img}.webp`} alt="" width="1200" height="800" loading="lazy" data-parallax="0.3" />
        <span className="container next__inner">
          <span className="kicker">{si.next}</span>
          <span className="next__title">{next.name}</span>
          <Arrow aria-hidden="true" />
        </span>
      </Link>
      <CtaBand locale={locale} title={s.cta.title} text={s.cta.text} />
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'Service', name: s.name, serviceType: s.name, description: s.seo.description,
        url: SITE_URL + href(locale, `/services/${s.slug}`), provider: { '@id': `${SITE_URL}/#legalservice` },
        areaServed: { '@type': 'City', name: locale === 'ar' ? 'القاهرة' : 'Cairo' }, inLanguage: locale,
      }} />
    </Motion>
  )
}
