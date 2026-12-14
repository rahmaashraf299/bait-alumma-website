# Email delivery (contact form and consultation requests)

Provider: **Resend** HTTP API, called with `fetch` from `lib/email/send.ts`. No SDK, no storage, no attachments.

## Flow

Browser form → `POST /api/contact` or `POST /api/consultations` → checks → email to the recipient → JSON result.

Checks, in order (`lib/email/handler.ts`):
1. **Origin**: the `Origin` header must be the site's own origin (`NEXT_PUBLIC_SITE_URL` or the request host). Otherwise 403.
2. **Body**: JSON only, ≤ 20 KB. Otherwise 400.
3. **Rate limit**: 5 requests per 10 minutes per client address (in memory, per server instance). Otherwise 429.
4. **Bot check**: hidden honeypot field `website` must be empty and the form must have been open ≥ 2.5 s.
   Bots get a neutral `{ ok: true, status: "accepted" }` and nothing is sent.
5. **Validation** (`lib/validation/forms.ts`, same rules in the browser): required fields, email/phone format,
   lengths, known service/category, privacy acknowledgement, and **no CR/LF** in single-line fields (header injection).
6. **Send**: subject `طلب استشارة قانونية جديد — بيت الأمة` (consultations) or `استفسار جديد عبر الموقع — بيت الأمة`
   (contact; drafted wording). `Reply-To` is the visitor's validated email; `From` is always `EMAIL_FROM_ADDRESS`
   (the visitor is never used as the sender). Text and HTML bodies; every value is HTML-escaped.
   The email includes the submission date (Cairo time), name, phone, email, category/service, subject, details.

Responses never echo the submitted content. The server logs only provider status codes, never form content.
The browser stores nothing (no localStorage/sessionStorage/cookies; nothing in URLs; no analytics).

| Result | HTTP | What the visitor sees |
|---|---|---|
| sent | 200 | success |
| test mode | 200 | success + a visible "test mode: no email was sent" notice |
| invalid | 400 | field errors |
| rate limited | 429 | "several requests… try again shortly" |
| provider rejected / network error | 502 | failure message with phone/email alternatives |
| not configured (production) | 503 | failure message — never a fake success |

## Modes

- **Live**: `EMAIL_PROVIDER_API_KEY`, `EMAIL_FROM_ADDRESS` and the recipient variable are set.
- **Test**: `EMAIL_TEST_MODE=true`, or development (`next dev`) without credentials. No email is sent.
- **Unconfigured**: production without credentials → 503.

## Setting up Resend (needs the firm's authorization; may involve an account and DNS changes)

1. Create a Resend account owned by the firm.
2. Add and verify the firm's own domain (SPF/DKIM DNS records). A Gmail address cannot be a verified sender.
3. Create an API key with "sending access" only, and put it in `EMAIL_PROVIDER_API_KEY` on the host.
4. Set `EMAIL_FROM_ADDRESS`, `CONTACT_RECIPIENT_EMAIL`, `CONSULTATION_RECIPIENT_EMAIL`.
5. Send one test from each form to an address you control and confirm Reply-To works.

### SMTP alternative

If the firm prefers an existing authorized SMTP mailbox, replace the body of `sendMail` in `lib/email/send.ts`
with an SMTP client (e.g. nodemailer) and use `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`,
`SMTP_SECURE=true` instead of `EMAIL_PROVIDER_API_KEY`. Keep the same From/Reply-To rules. Not implemented by default.

## Status

Production delivery has **not** been verified: no credentials or verified domain were available. All automated
tests run with `EMAIL_TEST_MODE=true` and never send email.
