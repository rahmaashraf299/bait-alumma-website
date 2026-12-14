import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Motion from '@/components/animations/Motion'
import PageHero from '@/components/layout/PageHero'
import CtaBand from '@/components/layout/CtaBand'
import { PendingBadge } from '@/components/ui/Pending'
import { CREST } from '@/components/ui/Img'
import { REVIEW } from '@/config/approvals'
import { href, SITE_URL, type Locale } from '@/config/site'
import { getContent } from '@/content'
import { resolve, visibleItems } from '@/lib/content/gate'
import { num2 } from '@/lib/format'
import { pageMeta } from '@/lib/seo/meta'
import { JsonLd } from '@/lib/seo/jsonld'

type P = { params: Promise<{ locale: Locale }> }
export async function generateMetadata({ params }: P) {
  const { locale } = await params
  return pageMeta(locale, '/founder', getContent(locale).founder.seo)
}

function Ledger({ items, locale, pending }: { items: { text: string; role?: string; pending: boolean }[]; locale: Locale; pending: string }) {
  return (
    <ol className="ledger" data-stagger>
      {items.map((c, i) => (
        <li key={c.text}>
          <span className="ledger__k">{num2(i + 1, locale)}</span>
          <span className="ledger__v"><b>{c.text}</b>{c.pending && <PendingBadge label={pending} />}</span>
        </li>
      ))}
    </ol>
  )
}

export default async function Founder({ params }: P) {
  const { locale } = await params
  const c = getContent(locale)
  const f = c.founder
  const t = c.common
  const Arrow = locale === 'ar' ? ArrowLeft : ArrowRight
  const bio = resolve(f.bio)!
  const quals = visibleItems(f.qualifications)
  const members = visibleItems(f.memberships)

  return (
    <Motion page>
      <PageHero locale={locale} kicker={f.kicker} title={f.name} text={f.title} img="/images/site/about.webp"
        crumbs={[{ label: t.nav.about, path: '/about' }, { label: t.nav.founder }]} homeLabel={t.home} crumbLabel={t.breadcrumb} />
      <section className="section">
        <div className="container founder">
          {/* No official portrait has been supplied; the firm's crest stands in for it. */}
          <div className="founder__portrait" data-clip role="img" aria-label={f.name}>
            <img src={CREST} alt="" width="640" height="640" />
            <span className="founder__nm"><small className="ltr">{f.nameLatin}</small><b>{f.name}</b><span>{f.title}</span></span>
            {REVIEW && <small data-pending>{f.photoNote}</small>}
          </div>
          <div>
            <p className="kicker" data-reveal>{f.kicker}</p>
            <h2 className="h-lg" data-words>{f.title}</h2>
            <p className="lead-xl" data-fill>{bio.value}{bio.pending && <> <PendingBadge label={t.pending} /></>}</p>
          </div>
        </div>
      </section>
      <section className="section section--deep" aria-labelledby="q-title">
        <div className="container">
          <p className="kicker" data-reveal>{f.kicker}</p>
          <h2 id="q-title" className="h-xl" data-words>{f.qualificationsTitle}</h2>
          <Ledger items={quals} locale={locale} pending={t.pending} />
        </div>
      </section>
      {members.length > 0 && (
        <section className="section section--olive" aria-labelledby="m-title">
          <div className="container">
            <p className="kicker" data-reveal>{f.kicker}</p>
            <h2 id="m-title" className="h-xl" data-words>{f.membershipsTitle}</h2>
            <Ledger items={members} locale={locale} pending={t.pending} />
          </div>
        </section>
      )}
      <section className="section">
        <div className="container split-cta">
          <div>
            <h2 className="h-lg" data-words>{c.team.title}</h2>
            <p className="muted" data-reveal>{resolve(c.team.text)!.value}</p>
          </div>
          <div className="actions" data-reveal>
            <Link href={href(locale, '/team')} className="btn">{t.nav.team} <Arrow aria-hidden="true" /></Link>
            <Link href={href(locale, '/about')} className="btn btn--line">{t.nav.about}</Link>
          </div>
        </div>
      </section>
      <CtaBand locale={locale} />
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'Person', name: f.name, jobTitle: f.title,
        worksFor: { '@id': `${SITE_URL}/#legalservice` }, url: SITE_URL + href(locale, '/founder'),
      }} />
    </Motion>
  )
}
