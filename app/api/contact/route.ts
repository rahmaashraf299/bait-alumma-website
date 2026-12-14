import { handleForm, methodNotAllowed } from '@/lib/email/handler'
import { contactEmail } from '@/lib/email/templates'
import { validateContact } from '@/lib/validation/forms'

export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  return handleForm(req, { validate: validateContact, recipient: process.env.CONTACT_RECIPIENT_EMAIL, build: contactEmail })
}
export const GET = methodNotAllowed
