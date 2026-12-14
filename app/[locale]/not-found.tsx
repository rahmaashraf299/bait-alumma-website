'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { common as ar } from '@/content/ar/common'
import { common as en } from '@/content/en/common'
import { href } from '@/config/site'

/** 404 inside a locale (unknown service, unpublished article, …). Language follows the URL. */
export default function NotFound() {
  const locale = (usePathname() || '').startsWith('/en') ? 'en' : 'ar'
  const t = (locale === 'en' ? en : ar).notFound
  return (
    <section className="nf">
      <div className="container nf__inner">
        <p className="kicker">{t.kicker}</p>
        <h1>{t.title}</h1>
        <p className="muted">{t.text}</p>
        <div className="actions">
          <Link href={href(locale)} className="btn">{t.home}</Link>
          <Link href={href(locale, '/services')} className="btn btn--line">{t.services}</Link>
        </div>
      </div>
    </section>
  )
}
