import {
  Scale, Gavel, HeartHandshake, Building2, HardHat, Landmark, Handshake, ShieldCheck, Hourglass,
  FileSearch, MessageSquareText, LockKeyhole, Users, Briefcase, TrendingUp, type LucideProps,
} from 'lucide-react'

// Explicit map keeps the bundle to the icons actually used.
const ICONS = { Scale, Gavel, HeartHandshake, Building2, HardHat, Landmark, Handshake, ShieldCheck, Hourglass, FileSearch, MessageSquareText, LockKeyhole, Users, Briefcase, TrendingUp }
export type IconName = keyof typeof ICONS

export default function Icon({ name, ...props }: { name: string } & LucideProps) {
  const C = ICONS[name as IconName] ?? Scale
  return <C aria-hidden="true" focusable="false" strokeWidth={1.75} {...props} />
}
