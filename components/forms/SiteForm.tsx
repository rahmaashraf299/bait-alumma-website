'use client'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, CircleAlert, CircleCheck, Send, ShieldCheck, FlaskConical, LoaderCircle } from 'lucide-react'
import { href, type Locale } from '@/config/site'
import { num2 } from '@/lib/format'
import { validateContact, validateConsultation, LIMITS, type FieldErrors } from '@/lib/validation/forms'

type Opt = { value: string; label: string }
type Ui = {
  required: string; sending: string; privacyAck: string; privacyLink: string; notice: string
  errors: Record<'name' | 'phone' | 'email' | 'service' | 'category' | 'subject' | 'details' | 'privacy' | 'summary', string>
  steps: { next: string; prev: string; contact: string; label: string }
  success: { title: string; text: string }; testMode: string; failure: { title: string; text: string }; rateLimited: string; again: string
}
type Labels = Record<string, string>

type State = { kind: 'idle' } | { kind: 'loading' } | { kind: 'success'; test: boolean } | { kind: 'failure'; rate?: boolean }

/**
 * Contact / consultation form. Submissions go to /api/contact or /api/consultations and are emailed to the firm.
 * Nothing is stored in the browser (no localStorage/sessionStorage, no URL parameters).
 */
export default function SiteForm({ kind, locale, labels, ui, options, title }: {
  kind: 'contact' | 'consultation'; locale: Locale; labels: Labels; ui: Ui; options: Opt[]; title: string
}) {
  const isContact = kind === 'contact'
  const selectKey = isContact ? 'service' : 'category'
  const fields = isContact ? ['name', 'phone', 'email', 'service', 'details', 'privacy'] : ['name', 'phone', 'email', 'category', 'subject', 'details', 'privacy']
  const [v, setV] = useState<Record<string, string | boolean>>({ name: '', phone: '', email: '', service: '', category: '', subject: '', details: '', privacy: false, website: '' })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [state, setState] = useState<State>({ kind: 'idle' })
  const [step, setStep] = useState(0)
  const startedAt = useRef(0)
  const summary = useRef<HTMLDivElement>(null)
  const result = useRef<HTMLDivElement>(null)
  useEffect(() => { startedAt.current = Date.now() }, [])

  // Three steps, as in the approved design: what it is about, the details, then who you are.
  const STEP_FIELDS = isContact ? [['service'], ['details'], ['name', 'phone', 'email', 'privacy']] : [['category', 'subject'], ['details'], ['name', 'phone', 'email', 'privacy']]
  const stepTitles = [isContact ? labels.service : labels.category, labels.details, ui.steps.contact]
  const Next = locale === 'ar' ? ArrowLeft : ArrowRight
  const Prev = locale === 'ar' ? ArrowRight : ArrowLeft
  const focusField = (k: string) => setTimeout(() => document.getElementById(`${kind}-${k}`)?.focus(), 50)
  const go = (n: number) => {
    if (n > step) {
      const payload = { ...v, startedAt: startedAt.current, locale }
      const res = isContact ? validateContact(payload) : validateConsultation(payload)
      const all: Record<string, unknown> = res.ok ? {} : res.errors
      const here = Object.fromEntries(Object.entries(all).filter(([k]) => STEP_FIELDS[step].includes(k)))
      if (Object.keys(here).length) { setErrors(here as FieldErrors); focusField(Object.keys(here)[0]); return }
      setErrors({})
    }
    setStep(n)
    setTimeout(() => document.querySelector<HTMLElement>(`#${kind}-step-${n} input, #${kind}-step-${n} select, #${kind}-step-${n} textarea`)?.focus({ preventScroll: true }), 60)
  }

  const msg = (k: string) => ui.errors[k as keyof Ui['errors']]
  const bind = (k: string) => ({
    id: `${kind}-${k}`, name: k, value: String(v[k] ?? ''),
    'aria-invalid': errors[k] ? ('true' as const) : undefined,
    'aria-describedby': errors[k] ? `${kind}-${k}-err` : undefined,
    'aria-required': true,
    onChange: (e: { target: { value: string } }) => { setV((o) => ({ ...o, [k]: e.target.value })); if (errors[k]) setErrors((o) => ({ ...o, [k]: undefined })) },
  })
  const label = (k: string, text: string) => <label htmlFor={`${kind}-${k}`}>{text}<span className="req" aria-hidden="true"> *</span><span className="sr-only"> ({ui.required})</span></label>
  const err = (k: string) => errors[k] && <span id={`${kind}-${k}-err`} className="field-error"><CircleAlert size={16} aria-hidden="true" />{msg(k)}</span>

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (state.kind === 'loading') return // no duplicate submissions
    const payload = { ...v, startedAt: startedAt.current, locale }
    const check = isContact ? validateContact(payload) : validateConsultation(payload)
    if (!check.ok) {
      setErrors(check.errors)
      const first = Object.keys(check.errors).find((k) => check.errors[k])
      if (first) { setStep(Math.max(0, STEP_FIELDS.findIndex((f) => f.includes(first)))); focusField(first) }
      return
    }
    setErrors({})
    setState({ kind: 'loading' })
    try {
      const res = await fetch(isContact ? '/api/contact' : '/api/consultations', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), credentials: 'same-origin',
      })
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; status?: string; error?: string; fields?: FieldErrors }
      if (res.ok && data.ok) {
        setState({ kind: 'success', test: data.status === 'test' })
        setV({ name: '', phone: '', email: '', service: '', category: '', subject: '', details: '', privacy: false, website: '' })
      } else if (data.error === 'invalid' && data.fields) {
        setErrors(data.fields); setState({ kind: 'idle' }); { const first = Object.keys(data.fields).find((k) => data.fields?.[k]); if (first) { setStep(Math.max(0, STEP_FIELDS.findIndex((f) => f.includes(first)))); focusField(first) } } return
      } else setState({ kind: 'failure', rate: res.status === 429 })
    } catch {
      setState({ kind: 'failure' })
    }
    setTimeout(() => result.current?.focus(), 30)
  }

  const errorKeys = fields.filter((k) => errors[k])
  const loading = state.kind === 'loading'

  if (state.kind === 'success') {
    return (
      <div className="form-done" ref={result} tabIndex={-1} role="status" aria-live="polite">
        <div className="form-success">
          <CircleCheck aria-hidden="true" />
          <span><b>{ui.success.title}</b><br />{ui.success.text}</span>
        </div>
        {state.test && <p className="form-test" data-test-mode><FlaskConical aria-hidden="true" />{ui.testMode}</p>}
        <button type="button" className="btn btn--line" onClick={() => { startedAt.current = Date.now(); setStep(0); setState({ kind: 'idle' }) }}>{ui.again}</button>
      </div>
    )
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate aria-labelledby={`${kind}-title`} aria-busy={loading}>
      <h2 id={`${kind}-title`} className="field--full form__title">{title}</h2>
      {errorKeys.length > 0 && (
        <div className="form-errors field--full" ref={summary} tabIndex={-1} role="alert">
          <p>{ui.errors.summary}</p>
          <ul>{errorKeys.map((k) => <li key={k}><a href={`#${kind}-${k}`}>{msg(k)}</a></li>)}</ul>
        </div>
      )}
      {state.kind === 'failure' && (
        <div className="form-fail field--full" ref={result} tabIndex={-1} role="alert">
          <CircleAlert aria-hidden="true" />
          <span><b>{ui.failure.title}</b><br />{state.rate ? ui.rateLimited : ui.failure.text}</span>
        </div>
      )}
      <ol className="stepper field--full" aria-label={ui.steps.label}>
        {stepTitles.map((t, i) => <li key={i} className={i === step ? 'is-on' : i < step ? 'is-done' : ''} aria-current={i === step ? 'step' : undefined}><b>{num2(i + 1, locale)}</b>{t}</li>)}
      </ol>

      <div className="fstep field--full" id={`${kind}-step-0`} hidden={step !== 0}>
        <div className="field">
          {label(selectKey, isContact ? labels.service : labels.category)}
          <select {...bind(selectKey)}>
            <option value="">{isContact ? labels.servicePlaceholder : labels.categoryPlaceholder}</option>
            {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          {err(selectKey)}
        </div>
        {!isContact && (
          <div className="field">
            {label('subject', labels.subject)}
            <input {...bind('subject')} maxLength={LIMITS.subject} />
            {err('subject')}
          </div>
        )}
        <div className="fnav"><span /><button type="button" className="btn" onClick={() => go(1)}>{ui.steps.next} <Next aria-hidden="true" /></button></div>
      </div>

      <div className="fstep field--full" id={`${kind}-step-1`} hidden={step !== 1}>
        <div className="field">
          {label('details', labels.details)}
          <textarea {...bind('details')} maxLength={LIMITS.details} />
          {err('details')}
        </div>
        <div className="fnav">
          <button type="button" className="btn btn--line" onClick={() => go(0)}><Prev aria-hidden="true" />{ui.steps.prev}</button>
          <button type="button" className="btn" onClick={() => go(2)}>{ui.steps.next} <Next aria-hidden="true" /></button>
        </div>
      </div>

      <div className="fstep field--full" id={`${kind}-step-2`} hidden={step !== 2}>
        <div className="two">
          <div className="field">
            {label('name', labels.name)}
            <input {...bind('name')} autoComplete="name" maxLength={LIMITS.name} />
            {err('name')}
          </div>
          <div className="field">
            {label('phone', labels.phone)}
            <input {...bind('phone')} type="tel" inputMode="tel" autoComplete="tel" dir="ltr" maxLength={LIMITS.phone} />
            {err('phone')}
          </div>
        </div>
        <div className="field">
          {label('email', labels.email)}
          <input {...bind('email')} type="email" autoComplete="email" dir="ltr" maxLength={LIMITS.email} />
          {err('email')}
        </div>
        <div className="field field--check">
          <label className="check" htmlFor={`${kind}-privacy`}>
            <input type="checkbox" id={`${kind}-privacy`} name="privacy" checked={v.privacy === true}
              aria-invalid={errors.privacy ? 'true' : undefined} aria-describedby={errors.privacy ? `${kind}-privacy-err` : undefined}
              onChange={(e) => { setV((o) => ({ ...o, privacy: e.target.checked })); if (errors.privacy) setErrors((o) => ({ ...o, privacy: undefined })) }} />
            <span>{ui.privacyAck} <Link href={href(locale, '/privacy')}>{ui.privacyLink}</Link><span className="req" aria-hidden="true"> *</span></span>
          </label>
          {err('privacy')}
        </div>
        <p className="form__note"><ShieldCheck aria-hidden="true" />{ui.notice}</p>
        <div className="fnav">
          <button type="button" className="btn btn--line" onClick={() => go(1)}><Prev aria-hidden="true" />{ui.steps.prev}</button>
          <button type="submit" className="btn" disabled={loading} aria-disabled={loading}>
            {loading ? <LoaderCircle className="spin" aria-hidden="true" /> : <Send aria-hidden="true" />}
            {loading ? ui.sending : labels.submit}
          </button>
        </div>
      </div>
      {/* Honeypot: hidden from people and assistive technology; bots that fill it are ignored. */}
      <div className="hp" aria-hidden="true">
        <label htmlFor={`${kind}-website`}>Website</label>
        <input id={`${kind}-website`} name="website" tabIndex={-1} autoComplete="off" value={String(v.website)} onChange={(e) => setV((o) => ({ ...o, website: e.target.value }))} />
      </div>
    </form>
  )
}
