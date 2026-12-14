import 'server-only'
import { SITE_URL } from '@/config/site'

/** Same-origin check for form posts. Accepts the configured site origin and the request's own host. */
export function originAllowed(req: Request) {
  const origin = req.headers.get('origin')
  if (!origin) return false
  let o: URL
  try { o = new URL(origin) } catch { return false }
  const host = req.headers.get('x-forwarded-host') ?? req.headers.get('host')
  const allowed = new Set([new URL(SITE_URL).host, ...(host ? [host] : [])])
  return allowed.has(o.host)
}

/**
 * In-memory sliding-window rate limit per client address. Suitable for a single server instance;
 * on serverless platforms it limits per instance (documented in docs/EMAIL.md).
 */
const hits = new Map<string, number[]>()
export const RATE = { max: 5, windowMs: 10 * 60 * 1000 }
export function rateLimited(key: string, now = Date.now()) {
  const list = (hits.get(key) ?? []).filter((t) => now - t < RATE.windowMs)
  if (list.length >= RATE.max) { hits.set(key, list); return true }
  list.push(now)
  hits.set(key, list)
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < RATE.windowMs)) hits.delete(k)
  return false
}

export function clientKey(req: Request) {
  return (req.headers.get('x-forwarded-for')?.split(',')[0] ?? req.headers.get('x-real-ip') ?? 'local').trim()
}

/** Reads a JSON body with a size cap. */
export async function readJson(req: Request, maxBytes = 20_000): Promise<Record<string, unknown> | null> {
  if (!(req.headers.get('content-type') ?? '').includes('application/json')) return null
  const text = await req.text()
  if (text.length > maxBytes) return null
  try {
    const v = JSON.parse(text)
    return v && typeof v === 'object' && !Array.isArray(v) ? v : null
  } catch { return null }
}
