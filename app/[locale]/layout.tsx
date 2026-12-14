import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Phone } from 'lucide-react'
import { Amiri, IBM_Plex_Sans_Arabic } from 'next/font/google'
import '../globals.css'
import { ACTIVE_LOCALES, business, href, isLocale, tel, type Locale } from '@/config/site'
import { REVIEW, approvals } from '@/config/approvals'
import { getContent } from '@/content'
import { dir } from '@/lib/format'
import { metadataBase } from '@/lib/seo/meta'
import { legalService } from '@/lib/seo/schema'
import { JsonLd } from '@/lib/seo/jsonld'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

const display = Amiri({ subsets: ['arabic', 'latin'], weight: ['400', '700'], variable: '--font-display', display: 'swap' })
const body = IBM_Plex_Sans_Arabic({ subsets: ['arabic', 'latin'], weight: ['400', '500', '600', '700'], variable: '--font-body', display: 'swap' })

export const dynamicParams = false
export function generateStaticParams() {
  return ACTIVE_LOCALES.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const c = getContent(locale)
  return {
    metadataBase,
    title: { default: c.home.seo.title, template: `%s | ${c.common.brand}` },
    description: c.home.seo.description,
    applicationName: c.common.firmName,
    icons: { icon: '/images/brand/crest-128.png', apple: '/images/brand/crest-128.png' },
    formatDetection: { telephone: false },
  }
}

export const viewport: Viewport = { themeColor: '#0B0B09', width: 'device-width', initialScale: 1 }

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale: l } = await params
  if (!isLocale(l)) notFound()
  const locale: Locale = l
  const c = getContent(locale)
  const t = c.common
  const other = ACTIVE_LOCALES.find((x) => x !== locale) ?? null
  return (
    <html lang={locale === 'ar' ? 'ar' : 'en'} dir={dir(locale)} className={`${display.variable} ${body.variable}`} data-review={REVIEW ? 'true' : undefined}>
      <body>
        <div className="site">
          <a className="skip-link" href="#main">{t.skip}</a>
          {REVIEW && <div className="review-ribbon" role="note">{t.reviewRibbon}</div>}
          <Header locale={locale} t={{ nav: t.nav, brand: t.brand, brandLatin: t.brandLatin, home: t.home, mainNav: t.mainNav, menuOpen: t.menuOpen, menuClose: t.menuClose, menuLabel: t.menuLabel, directContact: t.directContact, langSwitch: t.langSwitch, langSwitchLabel: t.langSwitchLabel }} otherLocale={other} extra={approvals.faqPage || REVIEW ? ['faq'] : []} />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer locale={locale} />
          <nav className="callbar" aria-label={t.quickContact}>
            <a href={tel(business.phones[0])}><Phone aria-hidden="true" />{t.callNow}</a>
            <Link href={href(locale, '/consultations')} className="callbar__cta">{t.nav.consultations}</Link>
          </nav>
        </div>
        <JsonLd data={legalService(locale, c.home.seo.description)} />
      </body>
    </html>
  )
}
