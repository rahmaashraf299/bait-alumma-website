import type { Metadata } from 'next'
import { Amiri, IBM_Plex_Sans_Arabic } from 'next/font/google'
import Link from 'next/link'
import './globals.css'

const display = Amiri({ subsets: ['arabic', 'latin'], weight: ['400', '700'], variable: '--font-display', display: 'swap' })
const body = IBM_Plex_Sans_Arabic({ subsets: ['arabic', 'latin'], weight: ['400', '600'], variable: '--font-body', display: 'swap' })

export const metadata: Metadata = { title: 'الصفحة غير موجودة | بيت الأمة للمحاماة', robots: { index: false } }

/** 404 for URLs outside any locale (the root layout lives under app/[locale]). */
export default function GlobalNotFound() {
  return (
    <html lang="ar" dir="rtl" className={`${display.variable} ${body.variable}`}>
      <body>
        <main className="nf">
          <div className="container nf__inner">
            <img src="/images/brand/crest.webp" alt="" width="96" height="96" />
            <p className="kicker">خطأ ٤٠٤</p>
            <h1>الصفحة غير موجودة</h1>
            <p className="muted">الرابط الذي فتحته غير متاح. يمكنك العودة إلى الصفحة الرئيسية أو تصفح الخدمات القانونية.</p>
            <div className="actions">
              <Link href="/ar" className="btn">العودة إلى الرئيسية</Link>
              <Link href="/ar/services" className="btn btn--line">الخدمات القانونية</Link>
            </div>
          </div>
        </main>
      </body>
    </html>
  )
}
