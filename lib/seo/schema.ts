import { business, SITE_URL, href, type Locale } from '@/config/site'

/** LegalService structured data. Name, address, phone and hours must match the Google Business Profile. */
export function legalService(locale: Locale, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    '@id': `${SITE_URL}/#legalservice`,
    name: locale === 'ar' ? business.nameAr : business.nameEn,
    alternateName: locale === 'ar' ? business.nameEn : business.nameAr,
    description,
    url: SITE_URL + href(locale),
    logo: SITE_URL + '/images/brand/crest-128.png',
    image: SITE_URL + '/images/site/hero-1200.webp',
    telephone: business.phones.map((p) => `+20 2 ${p.slice(0, 4)} ${p.slice(4)}`),
    email: business.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: locale === 'ar' ? '4 شارع عبد الحي حجازي – عباس العقاد' : business.street,
      addressLocality: locale === 'ar' ? 'مدينة نصر' : business.locality,
      addressRegion: locale === 'ar' ? 'القاهرة' : business.region,
      addressCountry: business.country,
    },
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: business.hours.days, opens: business.hours.opens, closes: business.hours.closes }],
    areaServed: { '@type': 'Country', name: 'Egypt' },
    inLanguage: locale === 'ar' ? 'ar' : 'en',
  }
}
