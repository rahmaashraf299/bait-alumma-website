import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/config/site'
import { REVIEW } from '@/config/approvals'

export default function robots(): MetadataRoute.Robots {
  if (REVIEW) return { rules: [{ userAgent: '*', disallow: '/' }] }
  return { rules: [{ userAgent: '*', allow: '/', disallow: '/api/' }], sitemap: `${SITE_URL}/sitemap.xml`, host: SITE_URL }
}
