import type { home as Ar } from '../ar/home'

export const home: typeof Ar = {
  seo: {
    title: 'Beit Al-Umma Law Firm & Legal Consultancy | Cairo',
    description: 'At Beit Al-Umma Law Firm we put our experience at the service of individuals, companies and investors: legal consultations, litigation and disputes, and follow-up of proceedings before the competent courts.',
  },
  slides: [
    {
      label: 'Professional experience', kicker: 'Beit Al-Umma Law Firm & Legal Consultancy',
      title: { text: ['Professional legal experience spanning', '30 years..', 'and a vision that protects your rights and interests.'], fallback: ['Professional', 'legal experience..', 'and a vision that protects your rights and interests.'], gate: 'experience30Years' },
      text: 'At Beit Al-Umma Law Firm & Legal Consultancy we put our experience at the service of individuals, companies and investors: providing legal consultations, handling cases and disputes, and following up proceedings before the various judicial bodies. We rely on a careful study of every file and an objective assessment of the legal position, giving our clients a clear view that helps them decide with confidence.',
      img: 'hero', primary: { label: 'Contact us', to: '/contact' }, second: { label: 'Our services', to: '/services' },
    },
    {
      label: 'Individuals, companies and investors', kicker: 'Who we serve',
      title: { text: ['Legal services for individuals,', 'companies', 'and investors'] },
      text: 'We tailor our services to the nature of each client group and the particular challenges it faces.',
      img: 'company-formation', primary: { label: 'Contact us', to: '/contact' }, second: { label: 'Who we serve', to: '/who-we-serve' },
    },
    {
      label: 'Professional confidentiality', kicker: 'Confidentiality',
      title: { text: ['Client privacy is', 'a professional', 'priority'] },
      text: 'Beit Al-Umma Law Firm is committed to professional confidentiality and to safeguarding the information and data of its clients and their files, in line with the established rules and ethics of the legal profession.',
      img: 'consultations', primary: { label: 'Contact us', to: '/contact' }, second: { label: 'Confidentiality', to: '/confidentiality' },
    },
  ],
  carousel: { label: 'Introductory slides', slide: 'Slide', of: 'of', prev: 'Previous slide', next: 'Next slide', pause: 'Pause automatic rotation', play: 'Start automatic rotation', go: 'Slide' },
  about: {
    kicker: 'About us',
    title: { text: 'Thirty years of legal experience', fallback: 'Experience in legal practice', gate: 'experience30Years' },
    text: {
      text: 'For three decades, Beit Al-Umma has provided legal services to individuals and companies, drawing on accumulated practical experience in litigation, consultancy and the various branches of law. We believe that effective legal work does not start only when a dispute arises; it is preceded by a sound understanding of the legal position, an assessment of potential risks, and a study of the options available to protect rights under the law. The firm is led by Counsellor Mohamed Kotb, Advocate before the Court of Cassation and the Supreme Administrative Court, whose professional career spans nearly thirty years.',
      fallback: 'Beit Al-Umma provides legal services to individuals and companies, drawing on accumulated practical experience in litigation, consultancy and the various branches of law. We believe that effective legal work does not start only when a dispute arises; it is preceded by a sound understanding of the legal position, an assessment of potential risks, and a study of the options available to protect rights under the law. The firm is led by Counsellor Mohamed Kotb, Advocate before the Court of Cassation and the Supreme Administrative Court.',
      gate: 'experience30Years',
    },
    button: 'About the firm',
    stat: { n: 30, label: 'years of legal experience', gate: 'experience30Years' },
    extraStats: [{ n: 1200, label: 'cases handled' }, { n: 800, label: 'clients served' }],
  },
  audiences: { kicker: 'Who we serve', title: 'Legal services for individuals, companies and investors', go: 'More' },
  why: {
    kicker: 'Why us', title: 'Why choose Beit Al-Umma?', rotatorLead: 'We work with',
    items: [
      { title: 'Long experience', text: 'Professional legal experience spanning 30 years.', icon: 'Hourglass', gate: 'experience30Years' },
      { title: 'Specialised legal leadership', text: 'Under the supervision of Counsellor Mohamed Kotb, Advocate before the Court of Cassation and the Supreme Administrative Court.', icon: 'Landmark' },
      { title: 'Careful file review', text: 'Examining documents and facts carefully before setting the legal course.', icon: 'FileSearch' },
      { title: 'Clarity and objectivity', text: 'Presenting the legal position and the available options clearly and objectively.', icon: 'MessageSquareText' },
      { title: 'Professional confidentiality', text: 'Respecting client privacy and keeping their information and files confidential.', icon: 'LockKeyhole' },
    ],
  },
  servicesTitle: ['Our legal', 'services'],
  confidentiality: { kicker: 'Confidentiality', button: 'Confidentiality' },
  founder: { kicker: 'Founder', intro: 'Qualifications and experience', button: 'Counsellor Mohamed Kotb', team: 'Our team' },
  journal: { kicker: 'Beit Al-Umma Journal', title: 'From the Beit Al-Umma Journal', button: 'Explore the Beit Al-Umma Journal' },
  consultations: {
    kicker: 'Legal consultations',
    title: 'Send your consultation request to the firm',
    text: 'The firm receives consultation requests through the website; a representative reviews each request and replies to you directly by email.',
    button: 'Request a consultation',
  },
}
