'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Search } from 'lucide-react'
import { href, type Locale } from '@/config/site'
import { num, num2 } from '@/lib/format'
import type { Audience } from '@/content/types'

type Item = { slug: string; name: string; headline: string; text: string; img: string; audiences: Audience[] }
type Labels = { filterLabel: string; searchLabel: string; searchPlaceholder: string; empty: string; audiences: Record<'all' | Audience, string> }

// Loose matching: ignore Arabic diacritics and common letter variants; case-insensitive for English.
export const norm = (s: string) => s.replace(/[ً-ْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').toLowerCase()

export default function ServiceDirectory({ items, locale, t }: { items: Item[]; locale: Locale; t: Labels }) {
  const [aud, setAud] = useState<'all' | Audience>('all')
  const [q, setQ] = useState('')
  const Arrow = locale === 'ar' ? ArrowLeft : ArrowRight
  const count = (k: 'all' | Audience) => (k === 'all' ? items.length : items.filter((s) => s.audiences.includes(k)).length)
  const nq = norm(q.trim())
  const list = items.map((s, i) => ({ s, i })).filter(({ s }) => (aud === 'all' || s.audiences.includes(aud)) && (!nq || norm([s.name, s.headline, s.text].join(' ')).includes(nq)))

  return (
    <>
      <div className="dir-tools" data-reveal>
        <div className="fchips" role="group" aria-label={t.filterLabel}>
          {(['all', 'ind', 'co', 'inv'] as const).map((k) => (
            <button key={k} type="button" className="fchip" aria-pressed={aud === k} onClick={() => setAud(k)}>
              {t.audiences[k]} <small>{num(count(k), locale)}</small>
            </button>
          ))}
        </div>
        <label className="search">
          <span className="sr-only">{t.searchLabel}</span>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.searchPlaceholder} autoComplete="off" />
          <Search aria-hidden="true" />
        </label>
      </div>
      <ol className="index">
        {list.map(({ s, i }) => (
          <li key={s.slug}>
            <Link href={href(locale, `/services/${s.slug}`)} className="index__row">
              <span className="index__num">{num2(i + 1, locale)}</span>
              <img className="index__thumb" src={`/images/services/${s.img}-640.webp`} alt="" width="640" height="427" loading="lazy" />
              <span className="index__title">{s.name}<span className="auds">{s.audiences.map((a) => <span key={a}>{t.audiences[a]}</span>)}</span></span>
              <span className="index__text">{s.headline}</span>
              <Arrow className="index__arrow" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ol>
      <p className="sr-only" role="status" aria-live="polite">{num(list.length, locale)}</p>
      {!list.length && <p className="empty" role="status">{t.empty}</p>}
    </>
  )
}
