# Publication checklist

Complete every item before the public launch. Approvals must be **in writing** from the firm's management (as the
content document requires). After approving an item, set its flag in `config/approvals.ts` to `true`, rebuild,
run `scripts/check-public-leaks.sh` (update its patterns as items become approved), and redeploy.

## A. Written approvals (from the content document's appendix)

| # | Item | Flag | Until approved, the public site shows |
|---|---|---|---|
| A1 | Founder: adviser to Prince Walid Al Saud and Prince Bandar Al Saud at the Royal Court (exact wording) | `royalAdvisorTitle` | **approved 2026-12-10** (highlighted in the client-marked handoff `Beit_AlUmma_Website_Final_Handoff2222.docx`); now published |
| A2 | Founder: exact official names of memberships and former positions | `membershipTitles` | **approved 2026-12-10** (same marked handoff); now published |
| A3 | Describing all team members as "المحامين المقيدين على العريضة" | `teamEnrolledWording` | "فريقاً من المحامين" |
| A4 | 30 years of professional experience | `experience30Years` | **approved 2026-12-10** (same marked handoff); now published |
| A5 | All contact details, working hours and the address | — (always shown; the site needs them) | **must be confirmed before launch** |

## B. Content drafted for the website (needs editorial approval)

| # | Item | Where |
|---|---|---|
| B1 | Consultations page intro, process steps, form notice, success/failure messages | `content/ar/forms.ts` (`consultations`, `formUi`) |
| B2 | Privacy policy and legal notice (shown as the target of the form's privacy acknowledgement) | `content/ar/forms.ts` (`privacy`) |
| B3 | Contact email subject "استفسار جديد عبر الموقع — بيت الأمة" | `lib/email/templates.ts` |
| B4 | Section labels not in the document (e.g. "دعوة للتواصل", "لنبدأ حديثنا", "لماذا نحن", journal UI labels) | `content/ar/common.ts`, `home.ts` |
| B5 | Optional "general consultation" category in the consultation form | flag `generalConsultationOption` |
| B6 | FAQ page (wording drafted from official content) | flag `faqPage` (review build only) |
| B7 | Team member names (from the letterhead) and the role "محامٍ" | flag `teamMembers` |
| B8 | English translation of the whole site | flag `englishTranslation` |
| B9 | Audience tags per service (directory filter), derived from "Who we serve" | `content/ar/services.ts` |

## C. Technical settings

- [ ] `NEXT_PUBLIC_SITE_URL` = official domain
- [ ] Resend account + verified sending domain; `EMAIL_PROVIDER_API_KEY`, `EMAIL_FROM_ADDRESS`
- [ ] `CONTACT_RECIPIENT_EMAIL` confirmed by the firm
- [ ] `CONSULTATION_RECIPIENT_EMAIL` (designated representative) confirmed by the firm
- [ ] One real test submission per form received, Reply-To verified
- [ ] Phone dial format confirmed (links use `tel:+202XXXXXXXX`, Cairo landline)
- [ ] Map pin confirmed (the embed uses the address text: `config/site.ts` → `mapQuery`)
- [ ] Name/address/phone/hours match the Google Business Profile (used in LegalService JSON-LD)
- [ ] Sitemap submitted to Google Search Console

## D. Missing assets

- [ ] Official founder portrait(s): none supplied, so the crest emblem is shown in their place
- [ ] Team photographs (optional): none supplied, so none are shown
- [ ] Journal: no approved articles yet, so the journal shows its empty state and the home preview is hidden
