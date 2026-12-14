'use client'
import { useState } from 'react'
import { Link2, Check } from 'lucide-react'

/** Plain share links (no third-party scripts) plus copy-to-clipboard. */
export default function ShareLinks({ url, title, t }: { url: string; title: string; t: { share: string; copy: string; copied: string } }) {
  const [copied, setCopied] = useState(false)
  const u = encodeURIComponent(url)
  const tt = encodeURIComponent(title)
  const links = [
    ['WhatsApp', `https://wa.me/?text=${tt}%20${u}`],
    ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${u}`],
    ['X', `https://twitter.com/intent/tweet?url=${u}&text=${tt}`],
    ['LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${u}`],
  ]
  return (
    <div className="share">
      <p className="kicker">{t.share}</p>
      <ul>
        {links.map(([n, h]) => <li key={n}><a href={h} target="_blank" rel="noopener noreferrer">{n}</a></li>)}
        <li>
          <button type="button" onClick={async () => { try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2500) } catch {} }}>
            {copied ? <Check aria-hidden="true" /> : <Link2 aria-hidden="true" />}{copied ? t.copied : t.copy}
          </button>
          <span className="sr-only" role="status">{copied ? t.copied : ''}</span>
        </li>
      </ul>
    </div>
  )
}
