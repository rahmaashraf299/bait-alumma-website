import Motion from '@/components/animations/Motion'
import PageHero from '@/components/layout/PageHero'
import { REVIEW } from '@/config/approvals'
import { type Locale } from '@/config/site'
import { getContent } from '@/content'
import { pageMeta } from '@/lib/seo/meta'

type P = { params: Promise<{ locale: Locale }> }
export async function generateMetadata({ params }: P) {
  const { locale } = await params
  return pageMeta(locale, '/privacy', getContent(locale).privacy.seo)
}

export default async function Privacy({ params }: P) {
  const { locale } = await params
  const c = getContent(locale)
  const p = c.privacy
  const t = c.common
  return (
    <Motion page>
      <PageHero locale={locale} kicker={p.kicker} title={p.title} crumbs={[{ label: t.nav.privacy }]} homeLabel={t.home} crumbLabel={t.breadcrumb} />
      <section className="section">
        <div className="container art-w">
          <nav className="toc" aria-label={p.toc}>
            <b>{p.toc}</b>
            {p.sections.map((s, i) => <a key={i} href={`#l${i}`}>{s.h}</a>)}
          </nav>
          <article className="prose">
            {REVIEW && <p className="draft" data-pending>{p.draft}</p>}
            {p.sections.map((s, i) => (
              <div key={i}>
                <h2 id={`l${i}`} className="h-md">{s.h}</h2>
                {s.body.map((b, k) => <p key={k}>{b}</p>)}
                {'list' in s && s.list && <ul>{s.list.map((x) => <li key={x}>{x}</li>)}</ul>}
              </div>
            ))}
          </article>
        </div>
      </section>
    </Motion>
  )
}
