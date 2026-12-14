import { escapeHtml, type ContactInput, type ConsultInput } from '@/lib/validation/forms'
import { services as arServices } from '@/content/ar/services'

const label = (slug: string) => (slug === 'general' ? 'استشارة عامة' : arServices.find((s) => s.slug === slug)?.name ?? slug)

const stamp = () => new Intl.DateTimeFormat('ar-EG', { dateStyle: 'full', timeStyle: 'short', timeZone: 'Africa/Cairo' }).format(new Date())

function build(title: string, rows: [string, string][]) {
  rows = [['تاريخ الإرسال', stamp()], ...rows]
  const text = [title, '', ...rows.map(([k, v]) => `${k}:\n${v}\n`)].join('\n')
  const html = `<!doctype html><html lang="ar" dir="rtl"><body style="font-family:Tahoma,Arial,sans-serif;line-height:1.7;color:#111">
<h2 style="margin:0 0 16px">${escapeHtml(title)}</h2>
<table cellpadding="8" style="border-collapse:collapse;max-width:640px">${rows
    .map(([k, v]) => `<tr><th align="right" style="vertical-align:top;border-bottom:1px solid #ddd;white-space:nowrap">${escapeHtml(k)}</th><td style="border-bottom:1px solid #ddd;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`)
    .join('')}</table>
<p style="color:#666;font-size:12px;margin-top:20px">أُرسلت هذه الرسالة من نموذج على موقع مكتب بيت الأمة. للرد على المرسل استخدم «الرد» مباشرة.</p>
</body></html>`
  return { text, html }
}

export const CONSULT_SUBJECT = 'طلب استشارة قانونية جديد — بيت الأمة'
/** Drafted wording (pending editorial approval). */
export const CONTACT_SUBJECT = 'استفسار جديد عبر الموقع — بيت الأمة'

export function consultationEmail(d: ConsultInput, locale: string) {
  return {
    subject: CONSULT_SUBJECT,
    ...build(CONSULT_SUBJECT, [
      ['الاسم', d.name], ['رقم الهاتف', d.phone], ['البريد الإلكتروني', d.email], ['نوع الاستشارة القانونية', label(d.category)],
      ['عنوان الاستشارة', d.subject], ['تفاصيل الاستشارة', d.details], ['لغة الصفحة', locale === 'en' ? 'English' : 'العربية'],
    ]),
  }
}

export function contactEmail(d: ContactInput, locale: string) {
  return {
    subject: CONTACT_SUBJECT,
    ...build(CONTACT_SUBJECT, [
      ['الاسم بالكامل', d.name], ['رقم الهاتف', d.phone], ['البريد الإلكتروني', d.email], ['نوع الخدمة القانونية المطلوبة', label(d.service)],
      ['تفاصيل الاستفسار', d.details], ['لغة الصفحة', locale === 'en' ? 'English' : 'العربية'],
    ]),
  }
}
