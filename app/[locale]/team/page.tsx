import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Motion from '@/components/animations/Motion'
import PageHero from '@/components/layout/PageHero'
import CtaBand from '@/components/layout/CtaBand'
import { PendingBadge } from '@/components/ui/Pending'
import { href, type Locale } from '@/config/site'
import { getContent } from '@/content'
import { resolve, shown, pendingGate } from '@/lib/content/gate'
import { num2 } from '@/lib/format'
import { pageMeta } from '@/lib/seo/meta'

type P = { params: Promise<{ locale: Locale }> }
export async function generateMetadata({ params }: P) {
  const { locale } = await params
  return pageMeta(locale, '/team', getContent(locale).team.seo)
}

export default async function Team({ params }: P) {
  const { locale } = await params
  const c = getContent(locale)
  const tm = c.team
  const t = c.common
  const Arrow = locale === 'ar' ? ArrowLeft : ArrowRight
  const text = resolve(tm.text)!
  const showMembers = shown('teamMembers')
  return (
    <Motion page>
      <PageHero locale={locale} kicker={tm.kicker} title={tm.title} img="/images/services/civil.webp"
        crumbs={[{ label: t.nav.team }]} homeLabel={t.home} crumbLabel={t.breadcrumb} />
      <section className="section">
        <div className="container">
          <p className="lead-xl team__intro" data-fill>{text.value}{text.pending && <> <PendingBadge label={t.pending} /></>}</p>
          <Link href={href(locale, '/founder')} className="roster__head" data-reveal>
            <span className="roster__no">{num2(0, locale)}</span>
            <span className="roster__nm"><b>{c.founder.name}</b><span>{c.founder.title} · {tm.head}</span></span>
            <Arrow aria-hidden="true" />
          </Link>
          {showMembers ? (
            <>
              {pendingGate('teamMembers') && <p data-reveal><PendingBadge label={t.pending} small={false} /></p>}
              <ul className="roster" data-stagger>
                {tm.members.map(([ar, en], i) => (
                  <li key={ar} className="roster__row">
                    <span className="roster__no">{num2(i + 1, locale)}</span>
                    <span className="roster__nm"><b>{locale === 'ar' ? ar : en}</b><span className="ltr">{locale === 'ar' ? en : ar}</span></span>
                    <span className="roster__role">{tm.role}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="muted team__note" data-reveal>{tm.membersPending}</p>
          )}
        </div>
      </section>
      <CtaBand locale={locale} />
    </Motion>
  )
}
