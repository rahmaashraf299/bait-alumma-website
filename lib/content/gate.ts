import { approvals, REVIEW, type ApprovalKey } from '@/config/approvals'

export type Resolved<T> = { value: T; pending: boolean } | null

type GatedLike<T> = { text: T; fallback?: T; gate?: ApprovalKey }

/**
 * Resolve a possibly gated value for the current build.
 * - Approved (or no gate): the official text.
 * - Not approved, review build: the official text, flagged `pending` (rendered with a marker).
 * - Not approved, public build: the fallback, or `null` (the item is omitted).
 */
export function resolve<T>(v: T | GatedLike<T>): Resolved<T> {
  if (v && typeof v === 'object' && 'text' in (v as object) && ('gate' in (v as object) || 'fallback' in (v as object))) {
    const g = v as GatedLike<T>
    if (!g.gate || approvals[g.gate]) return { value: g.text, pending: false }
    if (REVIEW) return { value: g.text, pending: true }
    return g.fallback !== undefined ? { value: g.fallback, pending: false } : null
  }
  if (v && typeof v === 'object' && 'text' in (v as object) && !('gate' in (v as object))) {
    return { value: (v as GatedLike<T>).text, pending: false }
  }
  return { value: v as T, pending: false }
}

/** Resolve to the value only (fallback or official text); `null` when hidden. */
export const txt = <T,>(v: T | GatedLike<T>): T | null => resolve(v)?.value ?? null

/** Keep only list items that may be shown in this build. */
export function visibleItems<I extends { gate?: ApprovalKey }>(items: I[]): (I & { pending: boolean })[] {
  return items.flatMap((it): (I & { pending: boolean })[] => {
    if (!it.gate || approvals[it.gate]) return [{ ...it, pending: false }]
    return REVIEW ? [{ ...it, pending: true }] : []
  })
}

export const shown = (gate?: ApprovalKey) => !gate || approvals[gate] || REVIEW
export const pendingGate = (gate?: ApprovalKey) => !!gate && !approvals[gate] && REVIEW
