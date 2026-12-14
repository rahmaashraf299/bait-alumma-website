'use client'
/**
 * Motion engine carried over unchanged (in behaviour) from the approved artifact.
 * Declarative attributes: data-words, data-reveal, data-fill, data-stagger,
 * data-parallax, data-clip, data-count, data-line.
 */
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function scrollToTop() { window.scrollTo(0, 0) }
export function scrollToEl(el: Element | null) {
  el?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' })
}
export function lockScroll(on: boolean) { document.documentElement.style.overflow = on ? 'hidden' : '' }

const AR = '٠١٢٣٤٥٦٧٨٩'
/** Localised digits: Arabic-Indic on Arabic pages, Latin on English pages. */
export const digits = (n: number | string, locale = typeof document !== 'undefined' ? document.documentElement.lang : 'ar') =>
  locale === 'ar' ? String(n).replace(/\d/g, (d) => AR[Number(d)]) : String(n)

/** Wires the declarative motion attributes inside root. Each element is wired once. */
export function wireMotion(root: HTMLElement | null) {
  if (!root) return
  const q = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s)).filter((el) => {
    const k = 'wired' + s.replace(/\W/g, '')
    if (el.dataset[k]) return false
    el.dataset[k] = '1'
    return true
  })
  if (reduced()) {
    q('[data-count]').forEach((el) => { el.textContent = digits(el.dataset.count || '0') })
    return
  }
  const st = (el: Element, start = 'top 88%') => (el.closest('[data-now]') ? undefined : { trigger: el, start, once: true })

  // Gentle fade-up for headlines, paragraphs and blocks.
  q('[data-words], [data-reveal], [data-fill]').forEach((el) => {
    gsap.from(el, {
      y: 22, opacity: 0, duration: 0.8, ease: 'power2.out',
      delay: parseFloat(el.dataset.words || el.dataset.reveal || '') || 0,
      scrollTrigger: st(el),
    })
  })

  q('[data-stagger]').forEach((el) => {
    gsap.from(el.children, { y: 22, opacity: 0, duration: 0.7, ease: 'power2.out', stagger: 0.07, scrollTrigger: st(el, 'top 85%') })
  })

  // Soft parallax on hero images only.
  q('[data-parallax]').forEach((el) => {
    const s = (parseFloat(el.dataset.parallax || '') || 0.2) * 24
    gsap.fromTo(el, { yPercent: -s / 2 }, {
      yPercent: s / 2, ease: 'none',
      scrollTrigger: { trigger: el.parentElement, start: 'top top', end: 'bottom top', scrub: true },
    })
  })

  // Images fade in with a slight settle.
  q('[data-clip]').forEach((el) => {
    gsap.from(el, { opacity: 0, y: 24, duration: 0.9, ease: 'power2.out', scrollTrigger: st(el) })
    const img = el.querySelector('img')
    if (img) gsap.from(img, { scale: 1.06, duration: 1.4, ease: 'power2.out', scrollTrigger: st(el) })
  })

  q('[data-count]').forEach((el) => {
    const end = parseInt(el.dataset.count || '0', 10), o = { v: 0 }
    el.textContent = digits(0)
    gsap.to(o, {
      v: end, duration: 2.4, ease: 'power2.out',
      onUpdate: () => { el.textContent = digits(Math.round(o.v)) },
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    })
  })

  q('[data-line]').forEach((el) => {
    gsap.from(el, { scaleX: 0, transformOrigin: document.dir === 'ltr' ? 'left center' : 'right center', duration: 1, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 95%', once: true } })
  })
}

/** Home page choreography (rotator, pillars, stats bar), as in the approved artifact. */
export function homeFx() {
  if (reduced()) return
  const words = gsap.utils.toArray<HTMLElement>('.rotator__word')
  if (words.length > 1) {
    gsap.set(words, { yPercent: 110, opacity: 0 })
    gsap.set(words[0], { yPercent: 0, opacity: 1 })
    const loop = gsap.timeline({ repeat: -1, paused: true })
    words.forEach((w, i) => {
      const next = words[(i + 1) % words.length]
      loop.to(w, { yPercent: -110, opacity: 0, duration: 0.55, ease: 'power3.in' }, '+=1.6')
        .fromTo(next, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, ease: 'power3.out', immediateRender: false }, '-=0.2')
        .fromTo('.rotator__box i', { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: 'power2.out', immediateRender: false }, '<')
    })
    ScrollTrigger.create({ trigger: '.rotator', start: 'top bottom', end: 'bottom top', onToggle: (s) => (s.isActive ? loop.play() : loop.pause()) })
  }
  if (document.querySelector('.pillars__stack')) {
    gsap.timeline({ scrollTrigger: { trigger: '.pillars__stack', start: 'top 82%', once: true } })
      .from('.pillar', { y: 70, rotateX: -35, opacity: 0, transformOrigin: '50% 100%', duration: 0.9, ease: 'power3.out', stagger: 0.14 })
      .fromTo('.pillar__edge', { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: 'power2.out', stagger: 0.14 }, '-=0.7')
      .fromTo('.pillar__icon', { scale: 0, rotate: -90 }, { scale: 1, rotate: 0, duration: 0.6, ease: 'back.out(2)', stagger: 0.14 }, '<')
  }
  if (document.querySelector('.stats')) {
    gsap.from('.stats__bar i', { scaleX: 0, duration: 2.4, ease: 'power2.out', stagger: 0.15, scrollTrigger: { trigger: '.stats', start: 'top 90%', once: true } })
  }
}

export { gsap, ScrollTrigger }
