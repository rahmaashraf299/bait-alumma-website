import Link from 'next/link'
import Motion from '@/components/animations/Motion'
import { href, SITE_URL, type Locale } from '@/config/site'
import { JsonLd } from '@/lib/seo/jsonld'

export type Crumb = { label: string; path?: string }

/** Inner-page hero with breadcrumbs (visible + BreadcrumbList JSON-LD). Holds the page's single H1. */
export default function PageHero({ locale, kicker, title, text, img = '/images/site/cta.webp', crumbs, homeLabel, crumbLabel }: {
  locale: Locale; kicker?: string; title: string; text?: string; img?: string; crumbs: Crumb[]; homeLabel: string; crumbLabel: string
}) {
  const all: Crumb[] = [{ label: homeLabel, path: '/' }, ...crumbs]
  return (
    <Motion as="section" className="phero" now>
      <div className="phero__media"><img src={img} alt="" width="1400" height="1050" data-parallax="0.35" fetchPriority="high" /></div>
      <div className="container phero__inner">
        <nav className="crumbs" aria-label={crumbLabel} data-reveal="0.05">
          <ol>
            {all.map((c, i) => (
              <li key={i}>
                {c.path && i < all.length - 1 ? <Link href={href(locale, c.path)}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
              </li>
            ))}
          </ol>
        </nav>
        {kicker && <p className="kicker" data-reveal="0.1">{kicker}</p>}
        <h1 data-words="0.15">{title}</h1>
        {text && <p className="phero__text" data-reveal="0.5">{text}</p>}
      </div>
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'BreadcrumbList',
        itemListElement: all.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.label, ...(c.path ? { item: SITE_URL + href(locale, c.path) } : {}) })),
      }} />
    </Motion>
  )
}
