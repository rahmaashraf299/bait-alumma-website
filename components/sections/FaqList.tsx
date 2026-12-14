'use client'
import { useState } from 'react'
import { Plus } from 'lucide-react'
import { num2 } from '@/lib/format'
import type { Locale } from '@/config/site'

export default function FaqList({ items, all, filter, locale }: { items: { cat: string; q: string; a: string }[]; all: string; filter: string; locale: Locale }) {
  const cats = [all, ...Array.from(new Set(items.map((f) => f.cat)))]
  const [cat, setCat] = useState(all)
  const [open, setOpen] = useState(0)
  const list = items.map((f, i) => ({ ...f, i })).filter((f) => cat === all || f.cat === cat)
  return (
    <div className="container faq-grid">
      <aside>
        <p className="kicker">{filter}</p>
        <div className="fchips" role="group" aria-label={filter}>
          {cats.map((c) => <button key={c} type="button" className="fchip" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
        </div>
      </aside>
      <div className="faq">
        {list.map(({ q, a, i }) => {
          const on = open === i
          return (
            <div key={i} className={`faq__q${on ? ' is-open' : ''}`}>
              <h2 className="faq__h">
                <button type="button" aria-expanded={on} aria-controls={`fa${i}`} id={`fq${i}`} onClick={() => setOpen(on ? -1 : i)}>
                  <span className="faq__n">{num2(i + 1, locale)}</span><span className="faq__t">{q}</span><Plus aria-hidden="true" />
                </button>
              </h2>
              <div className="faq__a" id={`fa${i}`} role="region" aria-labelledby={`fq${i}`}>
                <div><p>{a}</p></div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
