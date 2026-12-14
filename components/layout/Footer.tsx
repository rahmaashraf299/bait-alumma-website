import Link from 'next/link'
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react'
import Motion from '@/components/animations/Motion'
import { business, href, tel, type Locale } from '@/config/site'
import { getContent } from '@/content'
import { txt } from '@/lib/content/gate'
import Brand from './Brand'

export default function Footer({ locale }: { locale: Locale }) {
  const c = getContent(locale)
  const t = c.common
  const Arrow = locale === 'ar' ? ArrowUpLeft : ArrowUpRight
  // Quick links, as listed in the content document (section 9).
  const quick: [string, string][] = [
    [t.nav.home, '/'], [t.nav.about, '/about'], [t.nav.founder, '/founder'], [t.nav.services, '/services'],
    [t.nav.team, '/team'], [t.nav.contact, '/contact'],
  ]
  const more: [string, string][] = [
    [t.nav.whoWeServe, '/who-we-serve'], [t.nav.journal, '/journal'], [t.nav.consultations, '/consultations'],
    [t.nav.confidentiality, '/confidentiality'], [t.nav.privacy, '/privacy'],
  ]
  return (
    <Motion as="footer" className="footer">
      <div className="container">
        <Link href={href(locale, '/contact')} className="footer__big">
          <span data-words>{t.footer.big}</span>
          <Arrow aria-hidden="true" />
        </Link>
        <hr className="rule" data-line />
        <div className="footer__grid">
          <div>
            <Brand locale={locale} name={t.brand} latin={t.brandLatin} homeLabel={t.home} />
            <p className="footer__name">{t.firmName}</p>
            <p className="muted">{txt(t.footer.about)}</p>
          </div>
          <div>
            <p className="kicker">{t.footer.quick}</p>
            <ul>{quick.map(([l, p]) => <li key={p}><Link href={href(locale, p)}>{l}</Link></li>)}</ul>
          </div>
          <div>
            <p className="kicker">{t.footer.services}</p>
            <ul>
              {c.services.map((s) => <li key={s.slug}><Link href={href(locale, `/services/${s.slug}`)}>{s.name}</Link></li>)}
            </ul>
          </div>
          <div>
            <p className="kicker">{t.footer.contact}</p>
            <ul>
              <li>{locale === 'ar' ? business.addressAr : business.addressEn}</li>
              <li>
                {t.phone}:{' '}
                {business.phones.map((p, i) => <span key={p}>{i > 0 && ' – '}<a className="ltr" href={tel(p)}>{p}</a></span>)}
              </li>
              <li>{t.email}: <a className="ltr" href={`mailto:${business.email}`}>{business.email}</a></li>
              <li>{t.hours}: {t.hoursText}</li>
            </ul>
          </div>
        </div>
        <nav className="footer__more" aria-label={t.footer.quick}>
          {more.map(([l, p]) => <Link key={p} href={href(locale, p)}>{l}</Link>)}
        </nav>
        <div className="footer__legal">
          <p>{t.footer.rights}</p>
        </div>
      </div>
    </Motion>
  )
}
