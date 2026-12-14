# Deployment

One Next.js application. Static pages + two serverless functions (`/api/contact`, `/api/consultations`).
No database, no CMS, no separate backend. Nothing has been deployed: deployment needs the firm's authorization.

## Recommended: Vercel (or any Next.js-compatible host)

1. Push the project to a private Git repository owned by the firm.
2. Import it in Vercel → Framework: Next.js (defaults: `npm install`, `npm run build`).
3. Set the environment variables (Production):

| Variable | Required | Notes |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | yes | e.g. `https://www.<official-domain>` — canonical URLs, sitemap, form origin check |
| `EMAIL_PROVIDER_API_KEY` | yes | Resend API key |
| `EMAIL_FROM_ADDRESS` | yes | sender on a **verified** domain, e.g. `Beit Al-Umma Website <noreply@<domain>>` |
| `CONTACT_RECIPIENT_EMAIL` | yes | confirmed by the firm |
| `CONSULTATION_RECIPIENT_EMAIL` | yes | designated representative, confirmed by the firm |

Never set `NEXT_PUBLIC_REVIEW_MODE` or `EMAIL_TEST_MODE=true` on production.

4. Add the official domain in Vercel → Domains, then create the DNS records it shows at the domain registrar
   (A/ALIAS for the apex, CNAME for `www`). HTTPS certificates are issued automatically. HSTS is sent by the app.
5. Redeploy after every content change (journal articles, approvals, translations): content is built in.

## Other hosts

Any Node.js 20.9+ host: `npm ci && npm run build && npm run start` behind HTTPS. The in-memory rate limit is per
process; with several instances consider the host's own rate limiting/WAF in front of `/api/*`.
A pure static export (`output: 'export'`) is **not** used because it would disable the email endpoints.

## Verify after deploying

- `https://<domain>/` redirects to `/ar`; `/robots.txt` and `/sitemap.xml` use the official domain.
- Submit one contact and one consultation request with a test address you control; confirm receipt and Reply-To.
- Submit the sitemap in Google Search Console; match name/address/phone/hours with the Google Business Profile.
