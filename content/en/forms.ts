import type * as A from '../ar/forms'

export const contact: typeof A.contact = {
  seo: { title: 'Contact Us | Beit Al-Umma Law Firm | Nasr City, Cairo', description: 'Contact Beit Al-Umma Law Firm & Legal Consultancy: 4 Abdel Hay Hegazy St., off Abbas El-Akkad, Nasr City, Cairo. Tel. 22870066 – 22711833.' },
  kicker: 'Contact us',
  title: 'Contact Beit Al-Umma Law Firm & Legal Consultancy',
  text: 'Whether you are looking for legal advice, need representation in court, or wish to discuss a legal matter concerning your business, we are pleased to hear from you during official office hours.',
  detailsTitle: 'Contact details',
  phones: 'Phone numbers',
  formTitle: 'Contact form',
  mapTitle: 'Office location map',
  mapOpen: 'Open in Google Maps',
  form: { name: 'Full name', phone: 'Phone number', email: 'Email', service: 'Legal service required', servicePlaceholder: 'Choose a service', details: 'Details of your enquiry', submit: 'Send enquiry' },
}

export const formUi: typeof A.formUi = {
  required: 'Required',
  sending: 'Sending…',
  privacyAck: 'I have read the privacy policy and agree to my data being used only to respond to my request.',
  privacyLink: 'Privacy policy',
  notice: 'Please do not send documents or highly sensitive data through this form. Contacting the firm through the website does not create a lawyer–client relationship.',
  errors: {
    name: 'Please enter your full name.', phone: 'Please enter a valid phone number.', email: 'Please enter a valid email address.',
    service: 'Please choose a service.', category: 'Please choose a consultation category.', subject: 'Please enter a subject.',
    details: 'Please enter the details (at least 20 characters).', privacy: 'Please accept the privacy policy.', summary: 'Please review the following fields:',
  },
  steps: { next: 'Next', prev: 'Back', contact: 'Your details', label: 'Form steps' },
  success: { title: 'Your request has been received', text: 'Thank you for contacting Beit Al-Umma. A representative of the firm will review your request and reply by email or phone.' },
  testMode: 'Test mode (development): no email was sent because the email provider is not configured.',
  failure: { title: 'Your request could not be sent', text: 'Something went wrong while sending. Please try again, or contact the firm by phone or email.' },
  rateLimited: 'Several requests were sent in a short time. Please try again shortly.',
  again: 'Send another request',
}

export const consultations: typeof A.consultations = {
  seo: { title: 'Legal Consultations | Send a consultation request | Beit Al-Umma', description: 'Send a legal consultation request to Beit Al-Umma Law Firm in criminal, civil, commercial, company formation, labour, administrative, military and family matters.' },
  kicker: 'Legal consultations',
  title: 'Send your consultation request to the firm',
  text: 'You can send a legal consultation request using the form below. It goes directly to the firm, and a representative will review it and reply to you by email.',
  steps: { title: 'How is your request handled?', items: ['You enter your contact details, subject and the details of your question.', 'The request goes straight to the firm’s email; it is not stored on the website.', 'A representative of the firm reviews it and replies to you by email.'] },
  formTitle: 'Consultation request form',
  form: { name: 'Full name', phone: 'Phone number', email: 'Email', category: 'Legal consultation type', categoryPlaceholder: 'Choose a type', general: 'General consultation', subject: 'Consultation title', details: 'Consultation details', submit: 'Send consultation' },
}

export const privacy: typeof A.privacy = {
  seo: { title: 'Privacy Policy | Beit Al-Umma Law Firm & Legal Consultancy', description: 'How Beit Al-Umma handles data sent through the website’s contact and consultation forms.' },
  kicker: 'Privacy', title: 'Privacy policy and legal notice', toc: 'Contents',
  draft: 'Draft: this page was written for the website and requires review and approval by the firm before final publication.',
  sections: [
    { h: 'Legal notice', body: ['The information on this website is provided to introduce the firm’s services only and does not constitute legal advice. Contacting the firm through the website does not create a lawyer–client relationship.'] },
    { h: 'Professional confidentiality', body: ['The firm is committed to professional confidentiality and to safeguarding its clients’ information and files, and does not publish the names of client companies or individuals or any details of their cases.'] },
    { h: 'Data we ask for', body: ['When you use the contact form or the consultation request form we ask for:'], list: ['Your name, phone number and email address.', 'The service or consultation category, subject and details.'] },
    { h: 'How the data is used', body: ['Data is sent directly to the firm’s email solely to respond to your request. The website does not store submissions in a database and does not use tracking or third-party analytics tools.'] },
    { h: 'Contact', body: ['For any question about this page, you can email the firm at beitelummalawfirm@gmail.com'] },
  ],
}

export const faq: typeof A.faq = {
  seo: { title: 'FAQ | Beit Al-Umma Law Firm & Legal Consultancy', description: 'Short answers about how Beit Al-Umma works, professional confidentiality and consultation requests.' },
  kicker: 'FAQ', title: 'Frequently asked questions', text: 'Short answers about how the firm works, confidentiality and consultation requests.',
  filter: 'Question category', all: 'All', more: { title: 'Didn’t find your answer?', text: 'Send a consultation request or contact the firm during office hours.' },
  items: [
    { cat: 'General', q: 'Does the firm serve individuals or companies?', a: 'The firm provides legal services to individuals, companies and institutions, and investors and entrepreneurs.' },
    { cat: 'Confidentiality', q: 'Does the firm keep information confidential?', a: 'Yes. The firm is committed to professional confidentiality and to safeguarding its clients’ information and files.' },
    { cat: 'Confidentiality', q: 'Does contacting the firm through the website create a lawyer–client relationship?', a: 'No. Contacting the firm through the website does not create a lawyer–client relationship.' },
    { cat: 'Consultations', q: 'How do I send a consultation request?', a: 'Through the form on the Legal Consultations page, or by calling the firm during office hours.' },
    { cat: 'Consultations', q: 'What are the office hours?', a: 'Saturday to Wednesday, 7:00 pm to 11:00 pm.' },
  ],
}

export const journalUi: typeof A.journalUi = {
  seo: { title: 'Beit Al-Umma Journal | Legal information and news | Beit Al-Umma', description: 'The Beit Al-Umma Journal: legal information, updates, firm news, events, and articles and opinions.' },
  kicker: 'Beit Al-Umma Journal', title: 'Beit Al-Umma Journal', text: 'Legal information, updates and news from Beit Al-Umma Law Firm & Legal Consultancy.',
  featured: 'Featured', all: 'All', search: 'Search the journal', searchLabel: 'Search the journal', filter: 'Journal category',
  loadMore: 'Load more', readMore: 'Read more', minutes: 'min read', minute: 'min read',
  empty: { title: 'No posts yet', text: 'Journal posts will appear here once approved by the firm’s management.' },
  noMatch: { title: 'No matching results', text: 'Try another search term or choose a different category.', reset: 'Reset' },
  back: 'Back to the Beit Al-Umma Journal', related: 'More from the journal', share: 'Share', copy: 'Copy link', copied: 'Link copied',
  by: 'By', published: 'Published', unpublished: 'Draft — not published',
  disclaimer: 'Published content is for general awareness and is not legal advice on any particular case.',
}
