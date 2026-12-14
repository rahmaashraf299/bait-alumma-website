'use client'
import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { JOURNAL_CATEGORIES } from '@/content/journal/categories'
import type { Locale } from '@/config/site'
import { num } from '@/lib/format'
import ArticleCard, { type CardArticle, type CardLabels } from './ArticleCard'

const PAGE = 6
const norm = (s: string) => s.replace(/[ً-ْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').toLowerCase()

type Labels = CardLabels & {
  all: string; search: string; searchLabel: string; filter: string; loadMore: string
  noMatch: { title: string; text: string; reset: string }
}

/** Search, category filter and load-more over the (already published) articles. Featured item is shown separately by the page. */
export default function JournalBrowser({ articles, locale, t }: { articles: (CardArticle & { featured: boolean })[]; locale: Locale; t: Labels }) {
  const [cat, setCat] = useState('all')
  const [q, setQ] = useState('')
  const [shown, setShown] = useState(PAGE)
  const used = new Set(articles.map((a) => a.category))
  const cats = JOURNAL_CATEGORIES.filter((c) => used.has(c.slug))
  const nq = norm(q.trim())
  const list = useMemo(() => articles.filter((a) => (cat === 'all' || a.category === cat) && (!nq || norm(`${a.title} ${a.excerpt}`).includes(nq))), [articles, cat, nq])
  const reset = () => { setCat('all'); setQ(''); setShown(PAGE) }

  return (
    <>
      <div className="dir-tools" data-reveal>
        <div className="fchips" role="group" aria-label={t.filter}>
          <button type="button" className="fchip" aria-pressed={cat === 'all'} onClick={() => { setCat('all'); setShown(PAGE) }}>{t.all} <small>{num(articles.length, locale)}</small></button>
          {cats.map((c) => (
            <button key={c.slug} type="button" className="fchip" aria-pressed={cat === c.slug} onClick={() => { setCat(c.slug); setShown(PAGE) }}>
              {c[locale]} <small>{num(articles.filter((a) => a.category === c.slug).length, locale)}</small>
            </button>
          ))}
        </div>
        <label className="search">
          <span className="sr-only">{t.searchLabel}</span>
          <input type="search" value={q} onChange={(e) => { setQ(e.target.value); setShown(PAGE) }} placeholder={t.search} autoComplete="off" />
          <Search aria-hidden="true" />
        </label>
      </div>
      <p className="sr-only" role="status" aria-live="polite">{num(list.length, locale)}</p>
      {list.length ? (
        <div className="jgrid">
          {list.slice(0, shown).map((a) => <ArticleCard key={a.slug} a={a} locale={locale} t={t} featured={a.featured} />)}
        </div>
      ) : (
        <div className="empty empty--box" role="status">
          <b>{t.noMatch.title}</b>
          <p>{t.noMatch.text}</p>
          <button type="button" className="btn btn--line" onClick={reset}>{t.noMatch.reset}</button>
        </div>
      )}
      {list.length > shown && (
        <div className="center-cta"><button type="button" className="btn btn--line" onClick={() => setShown((n) => n + PAGE)}>{t.loadMore}</button></div>
      )}
    </>
  )
}
