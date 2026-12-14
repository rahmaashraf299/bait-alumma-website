import Link from 'next/link'
import { href, type Locale } from '@/config/site'
import { CREST } from '@/components/ui/Img'

export default function Brand({ locale, name, latin, homeLabel }: { locale: Locale; name: string; latin: string; homeLabel: string }) {
  return (
    <Link href={href(locale)} className="brand" aria-label={`${name} — ${homeLabel}`}>
      <img src={CREST} alt="" width="48" height="48" />
      <span className="brand__text">
        <strong>{name}</strong>
        <span>{latin}</span>
      </span>
    </Link>
  )
}
