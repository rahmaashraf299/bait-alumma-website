import 'server-only'
import { NextResponse } from 'next/server'
import { isLikelyBot, type FieldErrors } from '@/lib/validation/forms'
import { clientKey, originAllowed, rateLimited, readJson } from './guard'
import { sendMail } from './send'

type Validated<T> = { ok: true; data: T } | { ok: false; errors: FieldErrors }

const json = (body: object, status = 200) => NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } })

/**
 * Shared POST handler: origin check → size/JSON check → rate limit → bot check → validation → email.
 * Responses never echo submitted content. Statuses: 200 sent | test, 400 invalid, 403 origin, 429 rate, 502 failed, 503 unconfigured.
 */
export async function handleForm<T extends { email: string }>(req: Request, opts: {
  validate: (d: Record<string, unknown>) => Validated<T>
  recipient: string | undefined
  build: (d: T, locale: string) => { subject: string; text: string; html: string }
}) {
  if (!originAllowed(req)) return json({ ok: false, error: 'origin' }, 403)
  const body = await readJson(req)
  if (!body) return json({ ok: false, error: 'bad_request' }, 400)
  if (rateLimited(clientKey(req))) return json({ ok: false, error: 'rate_limited' }, 429)
  // Bots get a neutral success so they learn nothing; nothing is sent.
  if (isLikelyBot(body)) return json({ ok: true, status: 'accepted' })
  const v = opts.validate(body)
  if (!v.ok) return json({ ok: false, error: 'invalid', fields: v.errors }, 400)
  const locale = body.locale === 'en' ? 'en' : 'ar'
  const mail = opts.build(v.data, locale)
  const r = await sendMail({ to: opts.recipient ?? '', replyTo: v.data.email, ...mail })
  switch (r.status) {
    case 'sent': return json({ ok: true, status: 'sent' })
    case 'test': return json({ ok: true, status: 'test' })
    case 'unconfigured': return json({ ok: false, error: 'unconfigured' }, 503)
    default: return json({ ok: false, error: 'failed' }, 502)
  }
}

export const methodNotAllowed = () => json({ ok: false, error: 'method' }, 405)
