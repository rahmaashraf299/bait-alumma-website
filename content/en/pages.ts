import type { whoWeServe as W, team as T, confidentiality as C } from '../ar/pages'

export const whoWeServe: typeof W = {
  seo: { title: 'Who We Serve | Legal services for individuals, companies and investors | Beit Al-Umma', description: 'We tailor our legal services to each client group: individuals, companies and institutions, and investors and entrepreneurs.' },
  kicker: 'Who we serve',
  title: 'Legal services for individuals, companies and investors',
  text: 'We tailor our services to the nature of each client group and the particular challenges it faces:',
  related: 'Related services',
  groups: [
    { id: 'individuals', key: 'ind', title: 'Individuals', text: 'We help individuals manage their personal, civil, criminal and family legal matters through careful consultations and the follow-up of cases and proceedings.', links: ['civil-law', 'criminal-law', 'family-law', 'labor-law', 'military-law'] },
    { id: 'companies', key: 'co', title: 'Companies and institutions', text: 'We support businesses in their transactions, contracts, labour and administrative matters, as well as company formation and disputes related to their activities.', links: ['commercial-law', 'labor-law', 'administrative-law', 'company-formation', 'civil-law'] },
    { id: 'investors', key: 'inv', title: 'Investors and entrepreneurs', text: 'We provide legal support at the formation stage of projects and review the legal aspects of commercial and investment transactions and obligations.', links: ['company-formation', 'commercial-law'] },
  ],
}

export const team: typeof T = {
  seo: { title: 'Our Team | Beit Al-Umma Law Firm & Legal Consultancy', description: 'Beit Al-Umma Law Firm brings together a team of lawyers working within a professional framework to study files and follow up legal proceedings before the competent authorities.' },
  kicker: 'Our team',
  title: 'The Beit Al-Umma team',
  text: {
    text: 'Beit Al-Umma Law Firm & Legal Consultancy brings together a team of lawyers registered with the Bar, working within a professional framework to study files and follow up legal proceedings before the competent authorities under the supervision of the firm’s management.',
    fallback: 'Beit Al-Umma Law Firm & Legal Consultancy brings together a team of lawyers, working within a professional framework to study files and follow up legal proceedings before the competent authorities under the supervision of the firm’s management.',
    gate: 'teamEnrolledWording',
  },
  role: 'Lawyer',
  head: 'Head of the firm',
  /** Names as printed on the firm's letterhead. Review build only until `teamMembers` is approved. */
  members: [
    ['عبد الناصر المليجي', 'Abdelnasser El-Meligy'], ['محمد جبيلي', 'Mohamed Gebiely'], ['سلوى بريك', 'Salwa Briek'],
    ['صلاح عبد الحي', 'Salah Abdel Hay'], ['عبده إمام', 'Abdo Emam'], ['أحمد كمال', 'Ahmed Kamal'],
    ['رغدة محمد', 'Raghda Mohamed'], ['أحمد شعبان', 'Ahmed Shaaban'], ['أحمد عادل', 'Ahmed Adel'],
    ['أهلة قطب', 'Ahella Kotb'], ['صداح إبراهيم', 'Saddah Ibrahim'], ['محمود عادل', 'Mahmoud Adel'],
  ] as [string, string][],
  membersPending: 'Team members’ names and photographs will be added once officially approved by the firm’s management.',
}

export const confidentiality: typeof C = {
  seo: { title: 'Confidentiality | Beit Al-Umma Law Firm & Legal Consultancy', description: 'Beit Al-Umma is committed to professional confidentiality and does not publish the names of client companies or individuals or any details of their cases.' },
  kicker: 'Confidentiality',
  title: 'Client privacy is a professional priority',
  paragraphs: [
    'Beit Al-Umma Law Firm & Legal Consultancy is committed to professional confidentiality and to safeguarding the information and data of its clients and their files, in line with the established rules and ethics of the legal profession.',
    'In keeping with this principle, the firm does not publish the names of the companies or clients it works with, and does not display any details of their cases on its website, believing that trust and privacy are the cornerstone of the relationship between a lawyer and their client.',
  ],
}
