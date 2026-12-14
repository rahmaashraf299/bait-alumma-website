/**
 * Publication approvals.
 *
 * The official content document lists items that need WRITTEN approval from the firm's
 * management before they are published. Each item is a flag here. While a flag is `false`
 * the item is left out of public builds (a neutral fallback is rendered where the page needs
 * text), and it is only visible in a local review build (`npm run build:review`).
 *
 * When the firm approves an item in writing: set its flag to `true`, rebuild, redeploy.
 * See docs/PUBLICATION_CHECKLIST.md.
 */
export const approvals = {
  /** "30 years" of professional experience (hero, about, founder, footer, counter). */
  experience30Years: true, // approved: highlighted in the client-marked handoff (Beit_AlUmma_Website_Final_Handoff2222.docx), 2026-12-10
  /** Founder: adviser to Prince Walid Al Saud and Prince Bandar Al Saud at the Royal Court. */
  royalAdvisorTitle: true, // approved: highlighted in the client-marked handoff (Beit_AlUmma_Website_Final_Handoff2222.docx), 2026-12-10
  /** Founder: exact official names of memberships and former positions. */
  membershipTitles: true, // approved: highlighted in the client-marked handoff (Beit_AlUmma_Website_Final_Handoff2222.docx), 2026-12-10
  /** Team: describing every member as "enrolled on the bar roll" (المقيدين على العريضة). */
  teamEnrolledWording: false,
  /** Team: individual names (and later photographs) of team members. */
  teamMembers: false,
  /** English translations (drafts until approved). Controls the whole /en locale. */
  englishTranslation: false,
  /** Consultation form: the extra "general consultation" category (the brief allows it only if approved). */
  generalConsultationOption: false,
  /** Home: the two extra counters (1200 cases / 800 clients) from the approved design. Figures are the design's sample numbers. */
  homeExtraStats: true, // enabled on the client's explicit instruction 2026-12-14; set false if the firm does not confirm the figures
  /** Optional pages whose wording was drafted for the website (FAQ). */
  faqPage: false,
} as const

export type ApprovalKey = keyof typeof approvals

/** Local review build: shows unapproved items with a visible "awaiting approval" marker. */
export const REVIEW = process.env.NEXT_PUBLIC_REVIEW_MODE === 'true'

export const isApproved = (k: ApprovalKey) => approvals[k]
/** Rendered at all? Approved items always; unapproved ones only in a review build. */
export const isVisible = (k: ApprovalKey) => approvals[k] || REVIEW
