import { REVIEW, isVisible } from '@/config/approvals'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Motion from '@/components/animations/Motion'
import HeroSlider, { type HeroSlide } from '@/components/sections/HeroSlider'
import { FounderSpotlight } from '@/components/sections/FounderBlocks'
import CtaBand from '@/components/layout/CtaBand'
import ArticleCard from '@/components/journal/ArticleCard'
import Icon from '@/components/ui/Icon'
import { PendingBadge } from '@/components/ui/Pending'
import { svcSrc, svcSet } from '@/components/ui/Img'
import { href, type Locale } from '@/config/site'
import { getContent } from '@/content'
import { resolve, visibleItems } from '@/lib/content/gate'
import { getArticles } from '@/lib/content/journal'
import { num, num2 } from '@/lib/format'
import { pageMeta } from '@/lib/seo/meta'

type P = { params: Promise<{ locale: Locale }> }

export async function generateMetadata({ params }: P) {
  const { locale } = await params
  return pageMeta(locale, '/', getContent(locale).home.seo)
}

export default async function Home({ params }: P) {
  const { locale } = await params
  const c = getContent(locale)
  const h = c.home
  const t = c.common
  const Arrow = locale === 'ar' ? ArrowLeft : ArrowRight

  const slides: HeroSlide[] = h.slides.map((s) => {
    const r = resolve<string[]>(s.title)!
    return { ...s, title: r.value, pending: r.pending ? t.pending : undefined }
  })
  const aboutTitle = resolve(h.about.title)!
  const aboutText = resolve(h.about.text)!
  const stat = visibleItems([h.about.stat])[0]
  const why = visibleItems(h.why.items)
  const f = c.founder
  const creds = visibleItems(f.qualifications).map((x) => ({ text: x.text, pending: x.pending }))
  const articles = getArticles(locale).slice(0, 3)
  const values = c.about.values.items.map((v) => v.replace(/\.$/, ''))

  return (
    <Motion page fx="home">
      <HeroSlider locale={locale} slides={slides} t={h.carousel} />

      {/* ---------- About (official "من نحن" block) ---------- */}
      <section className="manifesto" aria-labelledby="home-about">
        <div className="container">
          <p className="kicker" data-reveal>{h.about.kicker}</p>
          <h2 id="home-about" className="h-xl" data-words>
            {aboutTitle.value}
            {aboutTitle.pending && <> <PendingBadge label={t.pending} /></>}
          </h2>
          <p className="manifesto__text manifesto__text--body" data-fill>
            {aboutText.value}
            {aboutText.pending && <> <PendingBadge label={t.pending} /></>}
          </p>
          {stat && (
            <dl className="stats" data-stagger>
              {([{ n: stat.n, label: stat.label, pending: stat.pending as boolean | undefined }, ...(isVisible('homeExtraStats') ? h.about.extraStats.map((e) => ({ ...e, pending: undefined as boolean | undefined })) : [])]).map((x, i) => (
                <div key={i}>
                  <dt>{x.label}{x.pending && <small className="stats__note">{t.pending}</small>}</dt>
                  <dd><small>+</small><span data-count={x.n}>{num(x.n, locale)}</span></dd>
                  <span className="stats__bar" aria-hidden="true"><i /></span>
                </div>
              ))}
            </dl>
          )}
          <Link href={href(locale, '/about')} className="btn btn--line" data-reveal>{h.about.button} <Arrow aria-hidden="true" /></Link>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section className="rail" aria-labelledby="services-title">
        <div className="rail__head container">
          <div>
            <p className="kicker">{c.servicesIntro.kicker}</p>
            <h2 id="services-title" className="h-xl">{h.servicesTitle[0]}<br />{h.servicesTitle[1]}</h2>
            <p className="muted rail__lead">{c.servicesIntro.text}</p>
          </div>
          <Link href={href(locale, '/services')} className="link-arrow">{c.servicesIntro.button} <Arrow aria-hidden="true" /></Link>
        </div>
        <div className="container">
          <ol className="rail__track" data-stagger>
            {c.services.map((s, i) => (
              <li key={s.slug} className="slide">
                <Link href={href(locale, `/services/${s.slug}`)} className="slide__link">
                  <div className="slide__media">
                    <img src={svcSrc(s.img)} srcSet={svcSet(s.img)} sizes="(min-width: 1080px) 30vw, (min-width: 600px) 45vw, 90vw" width="1200" height="800" alt="" loading="lazy" />
                  </div>
                  <span className="slide__num">{num2(i + 1, locale)}</span>
                  <div className="slide__body">
                    <h3>{s.name}</h3>
                    <p>{s.headline}</p>
                    <span className="link-arrow">{t.learnMore} <Arrow aria-hidden="true" /></span>
                  </div>
                </Link>
              </li>
            ))}
            <li className="slide slide--all">
              <Link href={href(locale, '/services')} className="slide__link">
                <div className="slide__body">
                  <h3>{c.servicesIntro.all}</h3>
                  <p>{c.servicesIntro.allText}</p>
                  <span className="link-arrow">{c.servicesIntro.button} <Arrow aria-hidden="true" /></span>
                </div>
              </Link>
            </li>
          </ol>
        </div>
      </section>

      {/* ---------- Why us (official 5 points) ---------- */}
      <section className="pillars" aria-labelledby="why-title">
        <div className="container pillars__grid pillars__grid--wide">
          <div className="pillars__head">
            <p className="kicker" data-reveal>{h.why.kicker}</p>
            <h2 id="why-title" className="h-xl" data-words>{h.why.title}</h2>
            <p className="rotator" aria-label={`${h.why.rotatorLead} ${values.join('، ')}`}>
              <span aria-hidden="true">{h.why.rotatorLead}</span>
              <span className="rotator__box" aria-hidden="true">
                {values.map((v) => <span className="rotator__word" key={v}>{v}</span>)}
                <i />
              </span>
            </p>
          </div>
          <div className="pillars__stack" style={{ ['--cols' as string]: why.length }}>
            {why.map((w, i) => (
              <article key={w.title} className="pillar">
                <span className="pillar__num">{num2(i + 1, locale)}</span>
                <span className="pillar__edge" aria-hidden="true" />
                <span className="pillar__icon"><Icon name={w.icon} /></span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
                {w.pending && <PendingBadge label={t.pending} />}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Who we serve ---------- */}
      <section className="paths" aria-labelledby="paths-title">
        <div className="container">
          <p className="kicker" data-reveal>{h.audiences.kicker}</p>
          <h2 id="paths-title" className="h-xl" data-words>{h.audiences.title}</h2>
          <div className="paths__grid" data-stagger>
            {c.whoWeServe.groups.map((g, i) => (
              <Link key={g.id} href={href(locale, `/who-we-serve#${g.id}`)} className="path">
                <span className="path__k">{num2(i + 1, locale)}</span>
                <h3>{g.title}</h3>
                <p>{g.text}</p>
                <span className="link-arrow">{h.audiences.go} <Arrow aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Confidentiality ---------- */}
      <section className="teaser" aria-labelledby="teaser-title">
        <div className="container teaser__grid">
          <div className="teaser__media" data-clip>
            <img src="/images/site/about.webp" width="1400" height="1050" alt="" loading="lazy" />
          </div>
          <div className="teaser__body">
            <p className="kicker" data-reveal>{h.confidentiality.kicker}</p>
            <h2 id="teaser-title" className="h-lg" data-words>{c.confidentiality.title}</h2>
            <p data-reveal>{c.confidentiality.paragraphs[0]}</p>
            <ul className="chips" data-stagger aria-label={c.about.values.title}>{values.map((v) => <li key={v}>{v}</li>)}</ul>
            <Link href={href(locale, '/confidentiality')} className="btn btn--line" data-reveal>{h.confidentiality.button} <Arrow aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <FounderSpotlight locale={locale} kicker={h.founder.kicker} name={f.name} title={f.title} intro={h.founder.intro} creds={creds}
        pendingLabel={REVIEW ? t.pending : ""} button={h.founder.button} team={h.founder.team} />

      {/* ---------- Consultations ---------- */}
      <section className="section section--olive" aria-labelledby="consult-title">
        <div className="container split-cta">
          <div>
            <p className="kicker" data-reveal>{h.consultations.kicker}</p>
            <h2 id="consult-title" className="h-lg" data-words>{h.consultations.title}</h2>
            <p className="muted" data-reveal>{h.consultations.text}</p>
          </div>
          <div className="actions" data-reveal>
            <Link href={href(locale, '/consultations')} className="btn">{h.consultations.button} <Arrow aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      {/* ---------- Journal preview: hidden until at least one article is published ---------- */}
      {articles.length > 0 && (
        <section className="section" aria-labelledby="ins-title">
          <div className="container">
            <div className="rail__head">
              <div>
                <p className="kicker" data-reveal>{h.journal.kicker}</p>
                <h2 id="ins-title" className="h-xl" data-words>{h.journal.title}</h2>
              </div>
              <Link href={href(locale, '/journal')} className="link-arrow">{h.journal.button} <Arrow aria-hidden="true" /></Link>
            </div>
            <div className={`ins ins--${articles.length}`}>
              <div data-reveal><ArticleCard a={articles[0]} locale={locale} t={c.journalUi} big /></div>
              {articles.length > 1 && (
                <div className="ins__st" data-stagger>
                  {articles.slice(1).map((a) => <ArticleCard key={a.slug} a={a} locale={locale} t={c.journalUi} />)}
                </div>
              )}
            </div>
            <div className="center-cta" data-reveal>
              <Link href={href(locale, '/journal')} className="btn btn--line">{h.journal.button} <Arrow aria-hidden="true" /></Link>
            </div>
          </div>
        </section>
      )}

      <CtaBand locale={locale} />
    </Motion>
  )
}
