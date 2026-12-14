'use client'
import { useRef, type ReactNode, type ElementType } from 'react'
import { useGSAP } from '@gsap/react'
import { wireMotion, homeFx, ScrollTrigger } from '@/lib/motion/engine'

const FX = { home: homeFx }

/**
 * Applies the shared scroll motion (the artifact's usePageMotion) to server-rendered children.
 * `page` marks the top-level page wrapper: it resets scroll first so scroll triggers are
 * created from the top of the new page.
 */
export default function Motion({ children, as: Tag = 'div', page = false, className, id, fx, now = false }: {
  children: ReactNode; as?: ElementType; page?: boolean; className?: string; id?: string; fx?: keyof typeof FX; now?: boolean
}) {
  const ref = useRef<HTMLElement>(null)
  useGSAP(() => {
    if (page && !window.location.hash) window.scrollTo(0, 0)
    wireMotion(ref.current)
    if (fx) FX[fx]()
    ScrollTrigger.refresh()
  }, { scope: ref })
  return <Tag ref={ref} className={className} id={id} data-now={now ? '' : undefined}>{children}</Tag>
}
