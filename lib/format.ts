import type { Locale } from '@/config/site'

const AR = '٠١٢٣٤٥٦٧٨٩'
/** Locale-aware digits: Arabic-Indic for Arabic, Latin for English. No thousands separators. */
export const num = (n: number | string, locale: Locale) => (locale === 'ar' ? String(n).replace(/\d/g, (d) => AR[+d]) : String(n))
export const num2 = (n: number, locale: Locale) => num(String(n).padStart(2, '0'), locale)
export const dir = (locale: Locale) => (locale === 'ar' ? 'rtl' : 'ltr')

export function formatDate(iso: string, locale: Locale) {
  const d = new Date(iso + (iso.length === 10 ? 'T00:00:00Z' : ''))
  return new Intl.DateTimeFormat(locale === 'ar' ? 'ar-EG-u-nu-arab' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d)
}
