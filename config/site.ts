import { approvals, REVIEW } from './approvals'

export const LOCALES = ['ar', 'en'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'ar'

/** Locales that are built and published. English stays out of public builds until approved. */
export const ACTIVE_LOCALES: Locale[] = approvals.englishTranslation || REVIEW ? ['ar', 'en'] : ['ar']
export const isLocale = (v: string): v is Locale => (ACTIVE_LOCALES as string[]).includes(v)

/** Production origin. Set NEXT_PUBLIC_SITE_URL to the official domain before deployment. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '')

/** Official business information (content document, section 8). */
export const business = {
  nameAr: 'مكتب بيت الأمة للمحاماة والاستشارات القانونية',
  nameEn: 'Beit Al-Umma Law Firm & Legal Consultancy',
  shortAr: 'بيت الأمة للمحاماة',
  shortEn: 'Beit Al-Umma Law Firm',
  addressAr: '4 شارع عبد الحي حجازي – عباس العقاد – مدينة نصر – القاهرة',
  addressEn: '4 Abdel Hay Hegazy St., off Abbas El-Akkad, Nasr City, Cairo',
  street: '4 Abdel Hay Hegazy St., Abbas El-Akkad',
  locality: 'Nasr City',
  region: 'Cairo',
  country: 'EG',
  /** As written in the document; dial format is +20 2 xxxxxxxx (Cairo landline). */
  phones: ['22870066', '22711833'],
  email: 'beitelummalawfirm@gmail.com',
  /** Saturday to Wednesday, 7:00 pm – 11:00 pm. */
  hours: { days: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday'], opens: '19:00', closes: '23:00' },
  /** Map query. Verify the pin against the Google Business Profile before publication. */
  mapQuery: '4 Abdel Hay Hegazy, Abbas El-Akkad, Nasr City, Cairo',
}
export const tel = (n: string) => `tel:+202${n}`

/** Path helper: every internal link carries the locale prefix. */
export const href = (locale: Locale, path = '/') => `/${locale}${path === '/' ? '' : path}`
