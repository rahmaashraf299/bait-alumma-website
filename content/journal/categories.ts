// Journal categories (brief, section 9). Add or rename categories here only.
export const JOURNAL_CATEGORIES = [
  { slug: 'legal-information', ar: 'معلومات قانونية', en: 'Legal information' },
  { slug: 'general-information', ar: 'معلومات عامة', en: 'General information' },
  { slug: 'legal-news', ar: 'أخبار ومستجدات قانونية', en: 'Legal news and updates' },
  { slug: 'firm-news', ar: 'أخبار المكتب', en: 'Firm news' },
  { slug: 'events', ar: 'فعاليات وأحداث', en: 'Events' },
  { slug: 'articles', ar: 'مقالات وآراء', en: 'Articles and opinions' },
] as const

export type JournalCategory = (typeof JOURNAL_CATEGORIES)[number]['slug']
export const isCategory = (v: string): v is JournalCategory => JOURNAL_CATEGORIES.some((c) => c.slug === v)
export const categoryLabel = (slug: string, locale: 'ar' | 'en') => JOURNAL_CATEGORIES.find((c) => c.slug === slug)?.[locale] ?? slug
