'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useGSAP } from '@gsap/react'
import { ArrowLeft, ArrowRight, Hourglass } from 'lucide-react'
import { gsap, reduced } from '@/lib/motion/engine'
import { href, type Locale } from '@/config/site'
import { num2 } from '@/lib/format'
import { CREST } from '@/components/ui/Img'

export type Cred = { text: string; role?: string; pending: boolean }
type Common = { kicker: string; name: string; title: string; intro: string; creds: Cred[]; pendingLabel: string; locale: Locale }

const nameWords = (name: string) => name.split(' ').map((w, i) => (
  <span key={i}>{i > 0 && ' '}<span className={`w${i > 0 ? ' w--gold' : ''}`}><span>{w}</span></span></span>
))

/* Home: "spotlight". A crest inside slowly turning gold rings; the credentials take turns in the light. */
export function FounderSpotlight({ kicker, name, title, intro, creds, pendingLabel, locale, button, team }: Common & { button: string; team: string }) {
  const ref = useRef<HTMLElement>(null)
  const [on, setOn] = useState(0)
  const [visible, setVisible] = useState(false)
  const Arrow = locale === 'ar' ? ArrowLeft : ArrowRight

  useEffect(() => {
    if (!ref.current) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    if (!visible || reduced() || creds.length < 2) return
    const t = setInterval(() => setOn((n) => (n + 1) % creds.length), 3200)
    return () => clearInterval(t)
  }, [visible, creds.length])

  useGSAP(() => {
    if (reduced() || !ref.current) return
    gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 70%', once: true } })
      .from('.spot__ring', { scale: 0.6, opacity: 0, rotate: -60, duration: 1.4, ease: 'power3.out', stagger: 0.15 })
      .from('.spot__crest', { scale: 0.7, opacity: 0, duration: 1.1, ease: 'back.out(1.6)' }, '-=1.1')
      .from('.spot__name .w > span', { yPercent: 115, duration: 0.9, ease: 'power3.out', stagger: 0.08 }, '-=0.8')
      .from('.spot__cred', { x: locale === 'ar' ? -40 : 40, opacity: 0, duration: 0.7, ease: 'power2.out', stagger: 0.12 }, '-=0.6')
  }, { scope: ref })

  return (
    <section className="spot" ref={ref} aria-labelledby="spot-title">
      <div className="spot__bgword" aria-hidden="true">
        <span>{locale === 'ar' ? 'قطب · بيت الأمة · قطب · بيت الأمة · ' : 'KOTB · BEIT AL-UMMA · KOTB · BEIT AL-UMMA · '}</span>
        <span>{locale === 'ar' ? 'قطب · بيت الأمة · قطب · بيت الأمة · ' : 'KOTB · BEIT AL-UMMA · KOTB · BEIT AL-UMMA · '}</span>
      </div>
      <div className="container spot__grid">
        <div className="spot__emblem" aria-hidden="true">
          <svg className="spot__ring spot__ring--a" viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" /></svg>
          <svg className="spot__ring spot__ring--b" viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" /></svg>
          <svg className="spot__ring spot__ring--c" viewBox="0 0 200 200"><circle cx="100" cy="100" r="96" /><circle className="dot" cx="100" cy="4" r="3.2" /></svg>
          <img className="spot__crest" src={CREST} alt="" width="640" height="640" loading="lazy" />
        </div>
        <div>
          <p className="kicker">{kicker}</p>
          <h2 id="spot-title" className="h-xl spot__name" aria-label={name}>{nameWords(name)}</h2>
          <p className="spot__title">{title}</p>
          <p className="muted">{intro}</p>
          <ol className="spot__creds">
            {creds.map((c, i) => (
              <li key={c.text} className={`spot__cred${i === on ? ' is-on' : ''}`} onMouseEnter={() => setOn(i)}>
                <span className="spot__k">{num2(i + 1, locale)}</span>
                <span className="spot__v">
                  <b>{c.text}</b>
                  {(c.role || c.pending) && <small>{c.role}{c.pending && <> · <Hourglass size={12} aria-hidden="true" /> {pendingLabel}</>}</small>}
                </span>
                <i className="spot__bar" aria-hidden="true" />
              </li>
            ))}
          </ol>
          <div className="actions">
            <Link href={href(locale, '/founder')} className="btn">{button} <Arrow aria-hidden="true" /></Link>
            <Link href={href(locale, '/team')} className="btn btn--line">{team}</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

/* About / founder: "letterhead". An arched emblem whose gold frame draws itself; credentials on a growing line. */
export function FounderLetter({ kicker, name, title, intro, creds, pendingLabel, locale, bio, photoNote, showPhotoNote, link, headingLevel = 2 }: Common & {
  bio?: string; photoNote: string; showPhotoNote: boolean; link?: string; headingLevel?: 1 | 2
}) {
  const ref = useRef<HTMLElement>(null)
  const Arrow = locale === 'ar' ? ArrowLeft : ArrowRight
  useGSAP(() => {
    if (reduced() || !ref.current) return
    const $ = (sel: string) => ref.current!.querySelector(sel) as HTMLElement
    const arch = $('.arch'), tl = $('.tl'), nm = $('.letter__name')
    const path = $('.arch__frame path') as unknown as SVGPathElement
    const len = path.getTotalLength()
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len })
    gsap.to(path, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: arch, start: 'top 85%', end: 'bottom 55%', scrub: 0.6 } })
    gsap.fromTo($('.arch__img'), { yPercent: -8, scale: 1.08 }, { yPercent: 8, scale: 1, ease: 'none', scrollTrigger: { trigger: arch, start: 'top bottom', end: 'bottom top', scrub: true } })
    if (tl) gsap.fromTo($('.tl__line i'), { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: tl, start: 'top 75%', end: 'bottom 60%', scrub: 0.5 } })
    ref.current.querySelectorAll('.tl__item').forEach((el) => {
      gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 72%', once: true } })
        .from(el.querySelector('.tl__node'), { scale: 0, duration: 0.5, ease: 'back.out(3)' })
        .from(el.querySelector('.tl__card'), { y: 30, opacity: 0, rotateX: -25, transformOrigin: '50% 0%', duration: 0.8, ease: 'power3.out' }, '-=0.25')
    })
    gsap.from(nm, { letterSpacing: '0.3em', opacity: 0, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: nm, start: 'top 85%', once: true } })
  }, { scope: ref })

  const H = headingLevel === 1 ? 'h1' : 'h2'
  return (
    <section className="letter" ref={ref} aria-labelledby="letter-title">
      <div className="container letter__grid">
        <div className="arch">
          <div className="arch__clip">
            <div className="arch__img"><img src={CREST} alt="" width="640" height="640" loading="lazy" /></div>
          </div>
          <svg className="arch__frame" viewBox="0 0 300 400" preserveAspectRatio="none" aria-hidden="true">
            <path d="M8 396 V150 A142 142 0 0 1 292 150 V396 Z" />
          </svg>
          {showPhotoNote && <span className="arch__cap" data-pending>{photoNote}</span>}
        </div>
        <div>
          <p className="kicker">{kicker}</p>
          <H id="letter-title" className="letter__name">{name}</H>
          <p className="letter__title">{title}</p>
          {bio && <p className="letter__bio">{bio}</p>}
          <p className="muted">{intro}</p>
          <ol className="tl">
            <span className="tl__line" aria-hidden="true"><i /></span>
            {creds.map((c, i) => (
              <li key={c.text} className="tl__item">
                <span className="tl__node" aria-hidden="true">{num2(i + 1, locale)}</span>
                <div className="tl__card">
                  {c.role && <small>{c.role}</small>}
                  <b>{c.text}</b>
                  {c.pending && <span className="pending pending--sm" data-pending><Hourglass size={13} aria-hidden="true" />{pendingLabel}</span>}
                </div>
              </li>
            ))}
          </ol>
          {link && <Link href={href(locale, '/founder')} className="btn">{link} <Arrow aria-hidden="true" /></Link>}
        </div>
      </div>
    </section>
  )
}
