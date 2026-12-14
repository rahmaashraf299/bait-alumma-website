import { REVIEW } from '@/config/approvals'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Motion from '@/components/animations/Motion'
import PageHero from '@/components/layout/PageHero'
import CtaBand from '@/components/layout/CtaBand'
import { FounderLetter } from '@/components/sections/FounderBlocks'
import { PendingBadge } from '@/components/ui/Pending'
import { href, type Locale } from '@/config/site'
import { getContent } from '@/content'
import { resolve, visibleItems } from '@/lib/content/gate'
import { num2 } from '@/lib/format'
import { pageMeta } from '@/lib/seo/meta'

type P = { params: Promise<{ locale: Locale }> }
export async function generateMetadata({ params }: P) {
  const { locale } = await params
  return pageMeta(locale, '/about', getContent(locale).about.seo)
}

export default async function About({ params }: P) {
  const { locale } = await params
  const c = getContent(locale)
  const a = c.about
  const t = c.common
  const f = c.founder
  const Arrow = locale === 'ar' ? ArrowLeft : ArrowRight
  const paras = a.paragraphs.map((p) => resolve(p)!)
  const teamText = resolve(c.team.text)!
  const creds = visibleItems(f.qualifications).map((x) => ({ text: x.text, pending: x.pending }))

  return (
    <Motion page>
      <PageHero locale={locale} kicker={a.kicker} title={a.title} img="/images/site/about.webp" crumbs={[{ label: t.nav.about }]} homeLabel={t.home} crumbLabel={t.breadcrumb} />

      {/* Order and wording follow the content document, section 2 (About Us) */}
      <section className="section" aria-label={a.title}>
        <div className="container teaser__grid">
          <div className="teaser__body">
            <p className="lead-xl" data-fill>{paras[0].value}{paras[0].pending && <> <PendingBadge label={t.pending} /></>}</p>
            <p data-reveal>{paras[1].value}</p>
          </div>
          <div className="teaser__media" data-clip>
            <img src="/images/services/criminal.webp" width="1200" height="800" alt="" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="section section--deep" aria-label={`${a.vision.title} · ${a.mission.title}`}>
        <div className="container">
          <div className="valg valg--2" data-stagger>
            <div className="val"><span className="val__n">{num2(1, locale)}</span><h2>{a.vision.title}</h2><p>{a.vision.text}</p></div>
            <div className="val"><span className="val__n">{num2(2, locale)}</span><h2>{a.mission.title}</h2><p>{a.mission.text}</p></div>
          </div>
        </div>
      </section>

      <section className="section section--olive" aria-labelledby="values-title">
        <div className="container">
          <h2 id="values-title" className="h-xl" data-words>{a.values.title}</h2>
          <ul className="valg valg--5" data-stagger>
            {a.values.items.map((v, i) => <li className="val" key={v}><span className="val__n">{num2(i + 1, locale)}</span><b>{v}</b></li>)}
          </ul>
        </div>
      </section>

      <FounderLetter locale={locale} kicker={f.kicker} name={f.name} title={f.title} intro={f.qualificationsTitle} creds={creds}
        pendingLabel={REVIEW ? t.pending : ""} photoNote={f.photoNote} showPhotoNote={false} link={c.home.founder.button} />

      <section id="team" className="section section--deep" aria-labelledby="team-title">
        <div className="container split-cta">
          <div>
            <p className="kicker" data-reveal>{a.teamTeaser.kicker}</p>
            <h2 id="team-title" className="h-lg" data-words>{c.team.title}</h2>
            <p className="muted" data-reveal>{teamText.value}{teamText.pending && <> <PendingBadge label={t.pending} /></>}</p>
          </div>
          <div className="actions" data-reveal><Link href={href(locale, '/team')} className="btn">{a.teamTeaser.button} <Arrow aria-hidden="true" /></Link></div>
        </div>
      </section>

      <CtaBand locale={locale} />
    </Motion>
  )
}
