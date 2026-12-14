import type { ApprovalKey } from '@/config/approvals'

/** A piece of text that needs written approval before it is published. */
export type Gated = { text: string; fallback?: string; gate: ApprovalKey }
export type Txt = string | Gated
export type GatedItem = { text: string; gate?: ApprovalKey; role?: string }

export type Audience = 'ind' | 'co' | 'inv'

export type ServiceSection =
  | { kind: 'list'; title: string; items: string[] }
  | { kind: 'steps'; title: string; items: string[] }
  | { kind: 'text'; title: string; text: string }
  | { kind: 'pairs'; title: string; items: { label: string; text: string }[] }

export type Service = {
  slug: string
  name: string
  h1: string
  headline: string
  intro: string[]
  sections: ServiceSection[]
  cta: { title: string; text: string }
  seo: { title: string; description: string }
  audiences: Audience[]
  img: string
  icon: string
}

export type Seo = { title: string; description: string }
