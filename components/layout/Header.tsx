'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useGSAP } from '@gsap/react'
import { Languages } from 'lucide-react'
import { gsap, lockScroll, reduced } from '@/lib/motion/engine'
import { business, href, tel, type Locale } from '@/config/site'
import type { Common } from '@/content/ar/common'
import { num2 } from '@/lib/format'
import Brand from './Brand'

type NavKey = keyof Common['nav']
/** Only the strings the header needs (keeps gated content out of the client payload). */
export type HeaderT = Pick<Common, 'nav' | 'brand' | 'brandLatin' | 'home' | 'mainNav' | 'menuOpen' | 'menuClose' | 'menuLabel' | 'directContact' | 'langSwitch' | 'langSwitchLabel'>
const MAIN: [NavKey, string][] = [
  ['home', '/'], ['about', '/about'], ['services', '/services'], ['whoWeServe', '/who-we-serve'],
  ['journal', '/journal'], ['team', '/team'], ['contact', '/contact'],
]
const MORE: [NavKey, string][] = [['consultations', '/consultations'], ['founder', '/founder'], ['confidentiality', '/confidentiality'], ['privacy', '/privacy']]

/** Section a path belongs to, for the active nav state. */
const sectionOf = (p: string) => {
  const rest = p.replace(/^\/(ar|en)(?=\/|$)/, '') || '/'
  if (rest.startsWith('/services')) return '/services'
  if (rest.startsWith('/journal')) return '/journal'
  if (rest === '/founder') return '/about'
  return rest
}

/** Same page in the other language. Journal articles fall back to the journal index (slugs differ per language). */
export const switchPath = (p: string, to: Locale) => {
  let rest = p.replace(/^\/(ar|en)(?=\/|$)/, '') || '/'
  if (/^\/journal\/.+/.test(rest)) rest = '/journal'
  return href(to, rest)
}

export default function Header({ locale, t, otherLocale, extra }: { locale: Locale; t: HeaderT; otherLocale: Locale | null; extra: NavKey[] }) {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const menu = useRef<HTMLDivElement>(null)
  const pathname = usePathname() || '/'
  const more = MORE.filter(([k]) => k !== 'faq').concat(extra.includes('faq') ? [['faq', '/faq']] : [])

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  // Close the menu after navigation.
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) { setLastPath(pathname); setOpen(false) }

  useGSAP(() => {
    if (!menu.current) return
    lockScroll(open)
    if (!open || reduced()) return
    gsap.timeline()
      .fromTo(menu.current, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power1.out' })
      .from('.menu__row, .menu__aside > *', { y: 14, opacity: 0, duration: 0.4, ease: 'power2.out', stagger: 0.04 }, '-=0.1')
  }, { dependencies: [open] })

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const current = sectionOf(pathname)
  const lang = otherLocale && (
    <Link href={switchPath(pathname, otherLocale)} hrefLang={otherLocale} lang={otherLocale} className="lang" aria-label={t.langSwitchLabel}>
      <Languages aria-hidden="true" />
      <span>{t.langSwitch}</span>
    </Link>
  )

  return (
    <>
      <header className={`header${solid || open ? ' is-solid' : ''}${open ? ' is-open' : ''}`}>
        <div className="container header__inner">
          <Brand locale={locale} name={t.brand} latin={t.brandLatin} homeLabel={t.home} />
          <nav className="nav" aria-label={t.mainNav}>
            {MAIN.map(([k, p]) => {
              const active = current === p
              return (
                <Link key={k} href={href(locale, p)} className={`nav__link${active ? ' is-active' : ''}`} aria-current={active ? 'page' : undefined}>
                  {t.nav[k]}
                </Link>
              )
            })}
          </nav>
          <div className="header__end">
            {lang}
            <Link href={href(locale, '/consultations')} className="btn btn--sm header__cta">{t.nav.consultations}</Link>
            <button type="button" className={`burger ${open ? 'is-open' : ''}`} aria-expanded={open} aria-controls="menu" aria-label={open ? t.menuClose : t.menuOpen} onClick={() => setOpen((v) => !v)}>
              <span /><span />
            </button>
          </div>
        </div>
      </header>
      <div id="menu" className="menu" ref={menu} hidden={!open} role="dialog" aria-modal="true" aria-label={t.menuLabel}>
        <div className="container menu__grid">
          <nav aria-label={t.menuLabel}>
            <ol className="menu__list">
              {MAIN.map(([k, p], i) => (
                <li key={k} className="menu__row">
                  <Link href={href(locale, p)} className="menu__link"><em>{num2(i + 1, locale)}</em>{t.nav[k]}</Link>
                </li>
              ))}
            </ol>
            <ul className="menu__more">
              {more.map(([k, p]) => <li key={k}><Link href={href(locale, p)}>{t.nav[k]}</Link></li>)}
            </ul>
          </nav>
          <aside className="menu__aside">
            <p className="kicker">{t.directContact}</p>
            {business.phones.map((p) => <a key={p} className="ltr menu__tel" href={tel(p)}>{p}</a>)}
            <a className="ltr" href={`mailto:${business.email}`}>{business.email}</a>
            <p>{locale === 'ar' ? business.addressAr : business.addressEn}</p>
            {lang}
          </aside>
        </div>
      </div>
    </>
  )
}
