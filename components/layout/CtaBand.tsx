import Link from 'next/link'
import { Phone } from 'lucide-react'
import Motion from '@/components/animations/Motion'
import { business, href, tel, type Locale } from '@/config/site'
import { getContent } from '@/content'

/** Closing call to action (content document: "هل تحتاج إلى استشارة أو متابعة قانونية؟"). */
export default function CtaBand({ locale, title, text }: { locale: Locale; title?: string; text?: string }) {
  const t = getContent(locale).common
  return (
    <Motion as="section" className="cta">
      <div className="cta__media" data-clip><img src="/images/site/cta.webp" alt="" width="2000" height="857" loading="lazy" /></div>
      <div className="cta__inner">
        <p className="kicker" data-reveal>{t.cta.kicker}</p>
        <h2 data-words>{title ?? t.cta.title}</h2>
        <p data-reveal>{text ?? t.cta.text}</p>
        <div className="actions" data-reveal>
          <Link href={href(locale, '/contact')} className="btn">{t.cta.button}</Link>
          <Link href={href(locale, '/consultations')} className="btn btn--line">{t.cta.consult}</Link>
          <a href={tel(business.phones[0])} className="btn btn--line"><Phone aria-hidden="true" />{t.callNow}</a>
        </div>
      </div>
    </Motion>
  )
}
