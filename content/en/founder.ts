import type { founder as Ar } from '../ar/founder'

export const founder: typeof Ar = {
  seo: { title: 'Counsellor Mohamed Kotb | Advocate before the Court of Cassation | Beit Al-Umma', description: 'Beit Al-Umma Law Firm is led by Counsellor Mohamed Kotb, Advocate before the Court of Cassation and the Supreme Administrative Court, holder of a Bachelor of Laws and a Bachelor of Mass Communication.' },
  kicker: 'Founder',
  name: 'Counsellor Mohamed Kotb',
  nameLatin: 'MOHAMED KOTB',
  title: 'Advocate before the Court of Cassation and the Supreme Administrative Court',
  bio: {
    text: 'Beit Al-Umma Law Firm & Legal Consultancy is led by Counsellor Mohamed Kotb, whose professional experience spans 30 years in legal practice, pleading, handling cases and providing consultations. His education combines a Bachelor of Laws and a Bachelor of Mass Communication, and his career has ranged across legal practice and a number of professional, syndicate, media and sports roles, giving him a broader reading of matters with legal and institutional dimensions and the ability to break down complex files and draft defences and legal positions with precision and clarity.',
    fallback: 'Beit Al-Umma Law Firm & Legal Consultancy is led by Counsellor Mohamed Kotb, with professional experience in legal practice, pleading, handling cases and providing consultations. His education combines a Bachelor of Laws and a Bachelor of Mass Communication, and his career has ranged across legal practice and a number of professional, syndicate, media and sports roles, giving him a broader reading of matters with legal and institutional dimensions and the ability to break down complex files and draft defences and legal positions with precision and clarity.',
    gate: 'experience30Years',
  },
  qualificationsTitle: 'Qualifications and experience',
  qualifications: [
    { text: 'Advocate before the Court of Cassation and the Supreme Administrative Court.' },
    { text: 'Bachelor of Laws.' },
    { text: 'Bachelor of Mass Communication.' },
    { text: '30 years of practical experience in legal practice and consultancy.', gate: 'experience30Years' },
  ],
  membershipsTitle: 'Memberships and positions',
  memberships: [
    { text: 'Member of the Arab Lawyers Union.', gate: 'membershipTitles' },
    { text: 'Former member of the Political Affairs Committee of the Bar Association.', gate: 'membershipTitles' },
    { text: 'Former member of the Football Disciplinary Committee.', gate: 'membershipTitles' },
    { text: 'Chairman of the Board of the El Watan News website.', gate: 'membershipTitles' },
    { text: 'Adviser to Prince Walid Al Saud and Prince Bandar Al Saud at the Royal Court.', gate: 'royalAdvisorTitle' },
  ],
  photoNote: 'Official portrait — awaiting delivery from the firm',
}
