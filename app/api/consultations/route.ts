import { handleForm, methodNotAllowed } from '@/lib/email/handler'
import { consultationEmail } from '@/lib/email/templates'
import { validateConsultation } from '@/lib/validation/forms'
import { shown } from '@/lib/content/gate'

export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  return handleForm(req, { validate: (d) => validateConsultation(d, shown('generalConsultationOption')), recipient: process.env.CONSULTATION_RECIPIENT_EMAIL, build: consultationEmail })
}
export const GET = methodNotAllowed
