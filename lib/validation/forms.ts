/**
 * Shared validation for the contact and consultation forms (used in the browser and in the API routes).
 * Pure functions, no dependencies, so they are unit-tested directly (tests/unit).
 */
export const SERVICE_SLUGS = ['criminal-law', 'civil-law', 'commercial-law', 'company-formation', 'labor-law', 'administrative-law', 'military-law', 'family-law'] as const
export const CONSULT_CATEGORIES = [...SERVICE_SLUGS, 'general'] as const

export type ContactInput = { name: string; phone: string; email: string; service: string; details: string; privacy: boolean }
export type ConsultInput = { name: string; phone: string; email: string; category: string; subject: string; details: string; privacy: boolean }
export type FieldErrors = Partial<Record<string, 'required' | 'invalid'>>

export const LIMITS = { name: 120, phone: 30, email: 160, subject: 200, details: 5000, detailsMin: 20 }
/** Minimum time (ms) between rendering the form and submitting it; faster submissions are treated as bots. */
export const MIN_FILL_MS = 2500

const EMAIL = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/
const PHONE_CHARS = /^[+\d\s()\-.٠-٩]+$/
const CRLF = /[\r\n]/

const s = (v: unknown) => (typeof v === 'string' ? v : '')
/** Normalise Arabic-Indic digits to Latin so phone numbers validate in either script. */
export const latinDigits = (v: string) => v.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))

export function hasHeaderInjection(...vals: string[]) {
  return vals.some((v) => CRLF.test(v))
}

function common(d: Record<string, unknown>, e: FieldErrors) {
  const name = s(d.name).trim()
  const phone = s(d.phone).trim()
  const email = s(d.email).trim()
  if (!name) e.name = 'required'
  else if (name.length < 2 || name.length > LIMITS.name || CRLF.test(name)) e.name = 'invalid'
  const digits = latinDigits(phone).replace(/\D/g, '')
  if (!phone) e.phone = 'required'
  else if (!PHONE_CHARS.test(phone) || digits.length < 7 || digits.length > 15 || phone.length > LIMITS.phone) e.phone = 'invalid'
  if (!email) e.email = 'required'
  else if (!EMAIL.test(email) || email.length > LIMITS.email || CRLF.test(email)) e.email = 'invalid'
  const details = s(d.details).trim()
  if (!details) e.details = 'required'
  else if (details.length < LIMITS.detailsMin || details.length > LIMITS.details) e.details = 'invalid'
  if (d.privacy !== true) e.privacy = 'required'
  return { name, phone, email, details, privacy: d.privacy === true }
}

export function validateContact(d: Record<string, unknown>): { ok: true; data: ContactInput } | { ok: false; errors: FieldErrors } {
  const e: FieldErrors = {}
  const base = common(d, e)
  const service = s(d.service)
  if (!service) e.service = 'required'
  else if (!(SERVICE_SLUGS as readonly string[]).includes(service)) e.service = 'invalid'
  return Object.keys(e).length ? { ok: false, errors: e } : { ok: true, data: { ...base, service } }
}

export function validateConsultation(d: Record<string, unknown>, allowGeneral = true): { ok: true; data: ConsultInput } | { ok: false; errors: FieldErrors } {
  const e: FieldErrors = {}
  const base = common(d, e)
  const category = s(d.category)
  if (!category) e.category = 'required'
  else if (!(CONSULT_CATEGORIES as readonly string[]).includes(category) || (category === 'general' && !allowGeneral)) e.category = 'invalid'
  const subject = s(d.subject).trim()
  if (!subject) e.subject = 'required'
  else if (subject.length < 3 || subject.length > LIMITS.subject || CRLF.test(subject)) e.subject = 'invalid'
  return Object.keys(e).length ? { ok: false, errors: e } : { ok: true, data: { ...base, category, subject } }
}

/** Bot checks: hidden honeypot field must be empty and the form must not be submitted implausibly fast. */
export function isLikelyBot(d: Record<string, unknown>, now = Date.now()) {
  if (s(d.website).length > 0) return true
  const started = Number(d.startedAt)
  if (!Number.isFinite(started) || started <= 0) return true
  return now - started < MIN_FILL_MS
}

export function escapeHtml(v: string) {
  return v.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string)
}
