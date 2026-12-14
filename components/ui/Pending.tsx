import { Hourglass } from 'lucide-react'
import type { ReactNode } from 'react'

/** Review-build marker for content that still needs the firm's written approval. Never rendered in public builds. */
export function PendingBadge({ label, small = true }: { label: string; small?: boolean }) {
  return (
    <span className={`pending${small ? ' pending--sm' : ''}`} data-pending>
      <Hourglass size={small ? 13 : 15} aria-hidden="true" />
      {label}
    </span>
  )
}

/** Wraps gated text in review builds so reviewers can see exactly what is pending. */
export function Gt({ children, pending, label }: { children: ReactNode; pending: boolean; label: string }) {
  if (!pending) return <>{children}</>
  return (
    <mark className="gated" title={label} data-pending>
      {children}
    </mark>
  )
}
