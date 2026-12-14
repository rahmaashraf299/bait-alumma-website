import { test } from 'node:test'
import assert from 'node:assert/strict'
import { validateContact, validateConsultation, isLikelyBot, hasHeaderInjection, escapeHtml, latinDigits, MIN_FILL_MS } from '../../lib/validation/forms.ts'

const contact = { name: 'محمد أحمد', phone: '0100 123 4567', email: 'visitor@example.com', service: 'labor-law', details: 'تفاصيل الاستفسار بطول كافٍ للاختبار.', privacy: true }
const consult = { name: 'Visitor', phone: '+20 2 2287 0066', email: 'v@example.org', category: 'family-law', subject: 'سؤال عن الحضانة', details: 'تفاصيل الاستشارة بطول كافٍ للاختبار.', privacy: true }

test('valid contact passes', () => assert.equal(validateContact(contact).ok, true))
test('valid consultation passes', () => assert.equal(validateConsultation(consult).ok, true))
test('empty contact reports every required field', () => {
  const r = validateContact({})
  assert.equal(r.ok, false)
  if (!r.ok) assert.deepEqual(Object.keys(r.errors).sort(), ['details', 'email', 'name', 'phone', 'privacy', 'service'])
})
test('rejects bad email, short details, unknown service', () => {
  const r = validateContact({ ...contact, email: 'nope@', details: 'قصير', service: 'tax-law' })
  assert.equal(r.ok, false)
  if (!r.ok) assert.deepEqual(r.errors, { email: 'invalid', details: 'invalid', service: 'invalid' })
})
test('privacy must be literally true', () => {
  const r = validateContact({ ...contact, privacy: 'true' })
  assert.equal(r.ok, false)
})
test('phone accepts Arabic-Indic digits, rejects letters', () => {
  assert.equal(validateContact({ ...contact, phone: '٠١٠٠١٢٣٤٥٦٧' }).ok, true)
  assert.equal(validateContact({ ...contact, phone: 'call me' }).ok, false)
  assert.equal(latinDigits('٢٢٨٧'), '2287')
})
test('header injection (CR/LF) is rejected in single-line fields', () => {
  for (const k of ['name', 'email', 'subject'] as const) {
    const r = validateConsultation({ ...consult, [k]: 'a@b.co\r\nBcc: x@evil.test' })
    assert.equal(r.ok, false, k)
  }
  assert.equal(hasHeaderInjection('ok', 'bad\nline'), true)
})
test('general category only when allowed', () => {
  assert.equal(validateConsultation({ ...consult, category: 'general' }, true).ok, true)
  assert.equal(validateConsultation({ ...consult, category: 'general' }, false).ok, false)
})
test('bot checks: honeypot and fill time', () => {
  const now = 1_000_000
  assert.equal(isLikelyBot({ website: 'x', startedAt: now - 60_000 }, now), true)
  assert.equal(isLikelyBot({ startedAt: now - 100 }, now), true)
  assert.equal(isLikelyBot({}, now), true)
  assert.equal(isLikelyBot({ website: '', startedAt: now - MIN_FILL_MS - 1 }, now), false)
})
test('escapeHtml neutralises markup', () => assert.equal(escapeHtml(`<script>"x"&'y'</script>`), '&lt;script&gt;&quot;x&quot;&amp;&#39;y&#39;&lt;/script&gt;'))
