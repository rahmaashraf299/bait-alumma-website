import 'server-only'

/**
 * Minimal transactional email delivery through the Resend HTTP API (https://resend.com/docs/api-reference/emails/send-email).
 * No SDK, no storage, no logging of message content.
 *
 * Environment (server only — never exposed to the browser):
 *   EMAIL_PROVIDER_API_KEY   Resend API key
 *   EMAIL_FROM_ADDRESS       verified sender, e.g. "Beit Al-Umma Website <noreply@your-verified-domain>"
 *   CONTACT_RECIPIENT_EMAIL / CONSULTATION_RECIPIENT_EMAIL   where submissions are delivered
 *   EMAIL_TEST_MODE=true     never send; report a test-mode success (used by automated tests)
 */
export type Mail = { to: string; subject: string; text: string; html: string; replyTo: string }
export type SendResult = { status: 'sent' } | { status: 'test' } | { status: 'unconfigured' } | { status: 'failed' }

export function emailMode(recipient: string | undefined): 'live' | 'test' | 'unconfigured' {
  if (process.env.EMAIL_TEST_MODE === 'true') return 'test'
  const configured = !!(process.env.EMAIL_PROVIDER_API_KEY && process.env.EMAIL_FROM_ADDRESS && recipient)
  if (configured) return 'live'
  // Development without credentials: clearly labelled test mode. Production without credentials: a failure, never a fake success.
  return process.env.NODE_ENV === 'production' ? 'unconfigured' : 'test'
}

export async function sendMail(m: Mail): Promise<SendResult> {
  const mode = emailMode(m.to)
  if (mode !== 'live') return { status: mode }
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${process.env.EMAIL_PROVIDER_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: process.env.EMAIL_FROM_ADDRESS, to: [m.to], reply_to: m.replyTo, subject: m.subject, text: m.text, html: m.html }),
      signal: AbortSignal.timeout(10_000),
    })
    if (!res.ok) {
      // Status code only: never log the submitted content.
      console.error(`[email] provider responded ${res.status}`)
      return { status: 'failed' }
    }
    return { status: 'sent' }
  } catch {
    console.error('[email] provider request failed')
    return { status: 'failed' }
  }
}
