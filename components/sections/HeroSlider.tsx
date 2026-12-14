'use client'
import { useRef, useState, useEffect, useCallback, type ReactNode } from 'react'
import Link from 'next/link'
import { useGSAP } from '@gsap/react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { gsap, reduced } from '@/lib/motion/engine'
import { href, type Locale } from '@/config/site'
import { num, num2 } from '@/lib/format'
import { CREST } from '@/components/ui/Img'

export type HeroSlide = {
  label: string; kicker: string; title: string[]; text: string; img: string
  primary: { label: string; to: string }; second: { label: string; to: string }; pending?: string
}
type Labels = { label: string; slide: string; of: string; prev: string; next: string; pause: string; play: string; go: string }

const DURATION = 4.5 // seconds per slide (approved timing)

const media = (img: string) => img === 'hero'
  ? { src: '/images/site/hero-1200.webp', srcSet: '/images/site/hero-1200.webp 1200w, /images/site/hero-2400.webp 2400w' }
  : { src: `/images/services/${img}.webp`, srcSet: `/images/services/${img}-640.webp 640w, /images/services/${img}.webp 1200w` }

// Words wrapped in masks so each one can rise into place.
const words = (t: string, gold = false): ReactNode[] => t.split(' ').flatMap((w, i) => {
  const el = <span className={`w${gold ? ' w--gold' : ''}`} key={i}><span>{w}</span></span>
  return i ? [' ', el] : [el]
})

export default function HeroSlider({ locale, slides, t }: { locale: Locale; slides: HeroSlide[]; t: Labels }) {
  const root = useRef<HTMLElement>(null)
  const [idx, setIdx] = useState(0)
  const [paused, setPaused] = useState(false)
  const first = useRef(true)
  const rtl = locale === 'ar'

  const go = useCallback((n: number) => setIdx((n + slides.length) % slides.length), [slides.length])
  // Respect reduced motion: no automatic rotation (checked after mount; the server render has no media query).
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => { if (mq.matches) setPaused(true) }
    const t = setTimeout(sync, 0)
    mq.addEventListener('change', sync)
    return () => { clearTimeout(t); mq.removeEventListener('change', sync) }
  }, [])

  useGSAP(() => {
    if (reduced() || !root.current) return
    const s = root.current.querySelector(`.hs__slide[data-i="${idx}"]`)
    if (!s) return
    const delay = first.current ? 0.2 : 0.1
    first.current = false
    gsap.timeline({ delay })
      .fromTo(s.querySelector('.kicker'), { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' })
      .fromTo(s.querySelectorAll('.display .w > span'), { yPercent: 115 }, { yPercent: 0, duration: 0.9, ease: 'power3.out', stagger: 0.06 }, '-=0.35')
      .fromTo(s.querySelectorAll('.hs__text, .actions'), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out', stagger: 0.1 }, '-=0.55')
  }, { scope: root, dependencies: [idx] })

  useGSAP(() => {
    if (reduced()) return
    gsap.from('.hero__crest', { opacity: 0, y: 20, duration: 1.2, ease: 'power2.out', delay: 0.2 })
  }, { scope: root })

  const Next = rtl ? ArrowLeft : ArrowRight
  const Prev = rtl ? ArrowRight : ArrowLeft
  return (
    <section className={`hero hs${paused ? ' is-paused' : ''}`} ref={root} aria-roledescription="carousel" aria-label={t.label}>
      <div className="hs__media" aria-hidden="true">
        {slides.map((s, i) => {
          const m = media(s.img)
          return <img key={s.img} className={i === idx ? 'is-on' : ''} src={m.src} srcSet={m.srcSet} sizes="100vw" width="2400" height="1350" alt=""
            fetchPriority={i === 0 ? 'high' : undefined} loading={i === 0 ? 'eager' : 'lazy'} />
        })}
      </div>
      <div className="container hero__grid">
        <div className="hs__stage">
          {slides.map((s, i) => {
            const title = <>{words(s.title[0])} {words(s.title[1], true)} {words(s.title[2])}</>
            return (
              <div key={i} className={`hs__slide${i === idx ? ' is-on' : ''}`} data-i={i} role="group" aria-roledescription={t.slide}
                aria-label={`${num(i + 1, locale)} ${t.of} ${num(slides.length, locale)}`} aria-hidden={i !== idx} inert={i !== idx}>
                <p className="kicker">{s.kicker}</p>
                {/* The first slide carries the page's only H1; the others are visual headings. */}
                {i === 0
                  ? <h1 className="display" aria-label={s.title.join(' ')}>{title}</h1>
                  : <p className="display hs__h" aria-label={s.title.join(' ')}>{title}</p>}
                {s.pending && <p className="pending pending--sm" data-pending>{s.pending}</p>}
                <p className="hs__text">{s.text}</p>
                <div className="actions">
                  <Link href={href(locale, s.primary.to)} className="btn">{s.primary.label} <Next aria-hidden="true" /></Link>
                  <Link href={href(locale, s.second.to)} className="btn btn--line">{s.second.label}</Link>
                </div>
              </div>
            )
          })}
        </div>
        <div className="hero__crest" aria-hidden="true">
          <span className="halo" />
          <img src={CREST} alt="" width="640" height="640" />
        </div>
      </div>

      <div className="hs__ctrl">
        <div className="container hs__bar">
          <div className="hs__tabs">
            {slides.map((s, i) => (
              <button key={i} type="button" className={`hs__tab${i === idx ? ' is-on' : ''}`} onClick={() => go(i)}
                aria-label={`${t.go} ${num(i + 1, locale)}: ${s.label}`} aria-current={i === idx ? 'true' : undefined}>
                <i className="hs__track">
                  {i === idx && <i className="hs__fill" key={idx} style={{ animationDuration: DURATION + 's' }} onAnimationEnd={() => go(idx + 1)} />}
                </i>
                <b>{num2(i + 1, locale)}</b><span>{s.label}</span>
              </button>
            ))}
          </div>
          <div className="hs__arrows">
            <button type="button" onClick={() => go(idx - 1)} aria-label={t.prev}><Prev aria-hidden="true" /></button>
            <button type="button" onClick={() => go(idx + 1)} aria-label={t.next}><Next aria-hidden="true" /></button>
          </div>
        </div>
      </div>
    </section>
  )
}
