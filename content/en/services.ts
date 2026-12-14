import type { Service } from '../types'
import type { servicesIntro as I } from '../ar/services'

export const servicesIntro: typeof I = {
  kicker: 'Legal services',
  title: 'Our legal services',
  text: 'We cover a range of legal services that meet the needs of individuals and commercial and investment entities:',
  button: 'Explore all our services',
  seo: { title: 'Legal Services | Beit Al-Umma Law Firm & Legal Consultancy', description: 'A range of legal services for individuals and businesses: criminal, civil, commercial, labour, administrative, military and family matters, and company formation.' },
  filterLabel: 'Filter services by client group',
  searchLabel: 'Search services',
  searchPlaceholder: 'Search: criminal, compensation, company, divorce…',
  empty: 'No matching service. Try another word or choose “All”.',
  service: 'Service', of: 'of',
  scopeCta: 'Talk to the firm', scopeCtaText: 'Contact Beit Al-Umma to discuss the details of your case.',
  consult: 'Request a consultation', all: 'All services', allText: 'Details of each service, its scope and how we work.',
  related: 'Other services', next: 'Next service', prev: 'Previous service', fits: 'Who is this service for?',
}

const why = 'Why Beit Al-Umma?'
export const services: Service[] = [
  {
    slug: 'criminal-law', name: 'Criminal cases', img: 'criminal', icon: 'Gavel', audiences: ['ind'],
    h1: 'Criminal defence lawyer', headline: 'Careful legal study and specialised follow-up of criminal cases',
    intro: ['Criminal cases require a careful study of the facts, the evidence and the legal procedures of each case. At Beit Al-Umma we examine the case papers, analyse their elements and identify the legal and procedural issues that need study, in order to prepare the appropriate defences according to the circumstances of each file.'],
    sections: [
      { kind: 'list', title: 'Our scope in criminal cases', items: ['Studying case papers and the related facts.', 'Examining the available evidence, documents and presumptions.', 'Reviewing the legal and procedural issues of the case.', 'Preparing lines of defence and legal pleas.', 'Following up proceedings and stages of litigation before the competent courts.'] },
      { kind: 'steps', title: 'How do we handle a case?', items: ['Listening to the details of the incident and understanding the legal position.', 'Reviewing the documents and case papers.', 'Assessing the legal and procedural position.', 'Identifying lines of defence and the appropriate legal steps.', 'Following up the proceedings according to the nature of the case.'] },
      { kind: 'text', title: why, text: 'We rely on legal experience and a careful study of every file, explaining to the client their legal position and the available options, with a commitment to professional confidentiality.' },
    ],
    cta: { title: 'Do you need legal help with a criminal case?', text: 'Contact Beit Al-Umma to discuss the details of the case and the available documents.' },
    seo: { title: 'Criminal Defence Lawyer in Cairo | Beit Al-Umma', description: 'Beit Al-Umma provides legal representation in criminal cases, from studying the case papers and examining evidence to preparing the defence and following up proceedings.' },
  },
  {
    slug: 'civil-law', name: 'Civil cases and compensation', img: 'civil', icon: 'Scale', audiences: ['ind', 'co'],
    h1: 'Civil litigation and compensation lawyer', headline: 'Protecting rights and claims in civil disputes',
    intro: ['Civil disputes arise when parties disagree about rights and obligations, the performance of contracts, or financial claims and compensation. Beit Al-Umma handles these disputes by studying the facts and documents, identifying the legal basis for the claim or defence, and following up the proceedings according to the nature of each dispute.'],
    sections: [
      { kind: 'list', title: 'Our scope in civil cases', items: ['Disputes concerning civil rights and obligations.', 'Financial claims and their supporting documents.', 'Disputes arising from contracts and contractual obligations.', 'Civil liability and compensation claims.', 'Following up litigation in civil disputes.'] },
      { kind: 'steps', title: 'How do we handle a dispute?', items: ['Identifying the right or obligation in dispute.', 'Reviewing contracts, correspondence and documents.', 'Studying the legal basis for the claim or defence.', 'Explaining the available legal routes.', 'Following up the necessary legal proceedings.'] },
      { kind: 'text', title: 'Our approach to civil cases', text: 'We study each dispute according to its circumstances and documents, identify the legal points that matter, and explain the position to the client before taking action.' },
    ],
    cta: { title: 'Do you have a civil dispute or a compensation claim?', text: 'Contact Beit Al-Umma to present the facts and documents and receive a legal assessment of your position.' },
    seo: { title: 'Civil Litigation & Compensation Lawyer in Cairo | Beit Al-Umma', description: 'Beit Al-Umma provides legal representation in civil disputes, compensation, contracts, rights and obligations, with document review and a clear legal assessment.' },
  },
  {
    slug: 'commercial-law', name: 'Commercial cases', img: 'commercial', icon: 'Handshake', audiences: ['co', 'inv'],
    h1: 'Commercial litigation lawyer', headline: 'Legal support in commercial disputes and transactions',
    intro: ['Commercial transactions require clear obligations and precise handling of contracts and agreements. Disputes may arise that require an examination of the documents and facts and a determination of each party’s legal position.', 'Beit Al-Umma supports clients in commercial cases by studying the nature of the commercial relationship and identifying the points of dispute and the legal basis for the claim or defence.'],
    sections: [
      { kind: 'list', title: 'Our scope in commercial cases', items: ['Disputes arising from commercial contracts.', 'Financial claims related to commercial transactions.', 'Disputes between companies and traders.', 'Studying contractual obligations and related documents.', 'Following up legal proceedings in commercial disputes.'] },
      { kind: 'steps', title: 'How do we handle commercial disputes?', items: ['Understanding the business and the commercial relationship.', 'Reviewing contracts, correspondence and documents.', 'Identifying obligations and points of dispute.', 'Studying each party’s legal position.', 'Following up the appropriate legal proceedings.'] },
      { kind: 'text', title: 'Legal support that understands business', text: 'We recognise the importance of handling commercial disputes from a legal perspective that takes account of the nature of transactions and obligations, so we study the details of each case before setting the appropriate legal course.' },
    ],
    cta: { title: 'Are you facing a commercial dispute?', text: 'Contact Beit Al-Umma to discuss the nature of the dispute and your legal position.' },
    seo: { title: 'Commercial Litigation Lawyer in Cairo | Beit Al-Umma', description: 'Legal support in commercial disputes and transactions, including disputes arising from commercial contracts, financial claims and disputes between companies and traders.' },
  },
  {
    slug: 'company-formation', name: 'Company formation and legal consultancy', img: 'company-formation', icon: 'Building2', audiences: ['co', 'inv'],
    h1: 'Company formation and legal consultancy', headline: 'Clear formation steps and legal support for business needs',
    intro: ['Forming a company is an important stage that requires studying the appropriate legal form, reviewing documents and contracts, and understanding the governing legal procedures and requirements.', 'Beit Al-Umma assists individuals and investors with the steps of company formation and provides legal consultancy on commercial transactions and obligations, according to the nature of each project.'],
    sections: [
      { kind: 'list', title: 'Company formation services', items: ['Helping individuals and investors study the legal form of the company.', 'Reviewing formation documents and contracts.', 'Explaining the legal requirements and procedures.', 'Following up completion of formation procedures under the governing laws.', 'Providing legal consultancy on commercial transactions.'] },
      { kind: 'text', title: 'Legal consultancy for business', text: 'Legal advice helps you understand obligations and rights and assess the legal aspects of transactions before making decisions. The firm studies the matters raised and explains the legal position and the available options.' },
      { kind: 'steps', title: 'How we work', items: ['Understanding the business and the project’s objectives.', 'Discussing the appropriate legal form in light of the available information.', 'Reviewing documents and contracts.', 'Identifying the necessary procedures and requirements.', 'Following up the agreed legal procedures.'] },
    ],
    cta: { title: 'Planning to form a company or need legal advice?', text: 'Contact Beit Al-Umma to discuss your project’s needs.' },
    seo: { title: 'Company Formation & Legal Consultancy in Cairo | Beit Al-Umma', description: 'Beit Al-Umma assists individuals and investors with company formation, reviewing contracts and documents, choosing the right legal form and completing procedures.' },
  },
  {
    slug: 'labor-law', name: 'Labour cases', img: 'labor', icon: 'HardHat', audiences: ['ind', 'co'],
    h1: 'Labour law lawyer', headline: 'Legal handling of employment disputes',
    intro: ['Labour disputes may arise over wages and entitlements, working conditions or the termination of employment. These disputes require a review of the contractual relationship, documents and facts to determine each party’s legal rights and obligations.', 'Beit Al-Umma supports employers and employees in disputes arising from employment relationships, in accordance with the Labour Law and related legal rules.'],
    sections: [
      { kind: 'list', title: 'Our scope in labour cases', items: ['Disputes concerning wages and labour entitlements.', 'Disputes related to employment contracts and their terms.', 'Disputes concerning termination of employment.', 'Studying the documents and facts of the employment relationship.', 'Following up the legal proceedings of the dispute.'] },
      { kind: 'pairs', title: 'Our services for employers and employees', items: [{ label: 'For employers', text: 'Studying disputes related to employment relationships, contractual obligations and entitlements.' }, { label: 'For employees', text: 'Studying labour claims and rights arising from the employment relationship and the supporting documents.' }] },
      { kind: 'steps', title: 'How do we handle a case?', items: ['Identifying the nature of the employment relationship and the parties.', 'Reviewing the employment contract and documents.', 'Studying the rights and obligations in dispute.', 'Explaining the legal position.', 'Following up the appropriate proceedings.'] },
    ],
    cta: { title: 'Are you facing an employment dispute?', text: 'Contact Beit Al-Umma to present the details of your case.' },
    seo: { title: 'Labour Law Lawyer in Cairo | Beit Al-Umma', description: 'Beit Al-Umma provides legal support in employment disputes between employers and employees, including wages, entitlements and termination of employment contracts.' },
  },
  {
    slug: 'administrative-law', name: 'Administrative cases', img: 'administrative', icon: 'Landmark', audiences: ['co'],
    h1: 'Administrative law lawyer', headline: 'Reviewing administrative decisions and following up legal disputes',
    intro: ['Administrative disputes require an examination of the decision or measure in dispute, its grounds and effects, and its conformity with the governing legal rules.', 'Beit Al-Umma supports clients in administrative disputes and challenges to administrative decisions by studying documents and facts, analysing the legal and procedural issues, and following up cases before the competent courts.'],
    sections: [
      { kind: 'list', title: 'Our scope in administrative cases', items: ['Studying disputes arising from administrative decisions.', 'Examining decisions and measures issued by administrative bodies.', 'Researching legal issues concerning the legality of an administrative decision.', 'Preparing and following up administrative challenges and cases as appropriate.', 'Following up proceedings before the competent courts.'] },
      { kind: 'steps', title: 'How do we handle an administrative dispute?', items: ['Identifying the decision or measure in dispute.', 'Reviewing documents, decisions and correspondence.', 'Studying the legal and procedural aspects.', 'Identifying the available legal routes.', 'Following up proceedings before the competent authorities.'] },
      { kind: 'text', title: 'A legal study of every decision', text: 'We examine each administrative decision in light of the circumstances in which it was issued and its related documents, to identify the legal issues that can be relied on in handling the dispute.' },
    ],
    cta: { title: 'Do you want to review or challenge an administrative decision?', text: 'Contact Beit Al-Umma to present the decision and its related documents.' },
    seo: { title: 'Administrative Law & Decision Challenges Lawyer in Cairo | Beit Al-Umma', description: 'Legal representation in administrative disputes and challenges to administrative decisions, examining the legality of decisions and following up cases before the competent courts.' },
  },
  {
    slug: 'military-law', name: 'Military cases', img: 'military', icon: 'ShieldCheck', audiences: ['ind'],
    h1: 'Military cases lawyer', headline: 'Legal follow-up of cases under military jurisdiction',
    intro: ['Military cases are subject to special rules and procedures that require each file to be handled according to its nature and the applicable jurisdiction.', 'Beit Al-Umma follows up cases under military jurisdiction by studying the papers and facts, understanding the related legal and procedural issues, and following up proceedings within the rules governing this type of case.'],
    sections: [
      { kind: 'list', title: 'Our scope in military cases', items: ['Studying the papers of cases under military jurisdiction.', 'Reviewing the facts and documents of the file.', 'Researching the related legal and procedural issues.', 'Identifying the appropriate lines of defence according to the circumstances of the case.', 'Following up proceedings before the competent bodies according to jurisdiction.'] },
      { kind: 'steps', title: 'How we handle the case', items: ['Understanding the nature of the case and the competent body.', 'Reviewing the available documents and papers.', 'Assessing the legal and procedural position.', 'Explaining the available legal steps.', 'Following up proceedings according to the nature of the file.'] },
      { kind: 'text', title: 'Confidentiality and careful study', text: 'We respect the privacy of military files and the sensitivity of the information they contain, maintaining professional confidentiality and studying each case according to its circumstances.' },
    ],
    cta: { title: 'Do you need advice on a military case?', text: 'Contact Beit Al-Umma to discuss the basic information and available documents in confidence.' },
    seo: { title: 'Military Cases Lawyer in Cairo | Beit Al-Umma', description: 'Beit Al-Umma follows up cases under military jurisdiction, studying the file and respecting the special rules and procedures that govern this type of case.' },
  },
  {
    slug: 'family-law', name: 'Family and personal status cases', img: 'family', icon: 'HeartHandshake', audiences: ['ind'],
    h1: 'Family and personal status lawyer', headline: 'Professional legal handling that respects the privacy of family matters',
    intro: ['Family and personal status cases are sensitive and directly linked to personal and family life, so they require careful legal study and respect for the privacy of those involved.', 'Beit Al-Umma provides support in family and personal status disputes, including divorce, maintenance, custody, visitation and related matters, with a commitment to professional confidentiality and responsible handling of every file.'],
    sections: [
      { kind: 'list', title: 'Our scope in family cases', items: ['Divorce cases and related disputes.', 'Maintenance cases and related claims.', 'Custody and visitation disputes.', 'Other personal status matters within the firm’s scope of practice.', 'Following up legal proceedings in family disputes.'] },
      { kind: 'steps', title: 'How do we handle family cases?', items: ['Listening to the facts and understanding the matter.', 'Reviewing the available documents and information.', 'Studying the legal position and procedural options.', 'Explaining the appropriate procedures.', 'Following up the file while preserving confidentiality and privacy.'] },
      { kind: 'text', title: 'Every case is private', text: 'We recognise that no two family cases are alike, so we study each file independently and handle it professionally and with respect for the privacy of those involved.' },
    ],
    cta: { title: 'Do you need advice on a family or personal status matter?', text: 'Contact Beit Al-Umma to discuss your situation in professional confidence.' },
    seo: { title: 'Family & Personal Status Lawyer in Cairo | Beit Al-Umma', description: 'Beit Al-Umma provides legal support in family and personal status cases, including divorce, maintenance, custody and visitation, with respect for the privacy of each file.' },
  },
]
