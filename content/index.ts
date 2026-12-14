import type { Locale } from '@/config/site'
import * as ar from './ar'
import * as en from './en'

const dict = { ar, en }
export type Content = typeof ar
export const getContent = (locale: Locale): Content => dict[locale] as Content
export const getService = (locale: Locale, slug: string) => dict[locale].services.find((s) => s.slug === slug)
