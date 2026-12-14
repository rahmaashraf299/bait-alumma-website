// Shared interface wording (Arabic). Official strings come from the content document.
export const common = {
  firmName: 'مكتب بيت الأمة للمحاماة والاستشارات القانونية',
  brand: 'بيت الأمة للمحاماة',
  brandLatin: 'BEIT AL-UMMA LAW FIRM',
  skip: 'تخطَّ إلى المحتوى',
  nav: {
    home: 'الرئيسية', about: 'من نحن', founder: 'مؤسس المكتب', services: 'الخدمات القانونية',
    whoWeServe: 'العملاء والقطاعات', journal: 'يوميات بيت الأمة', team: 'فريق العمل',
    contact: 'تواصل معنا', consultations: 'الاستشارات القانونية', confidentiality: 'السرية المهنية',
    privacy: 'الخصوصية', faq: 'الأسئلة الشائعة',
  },
  menuOpen: 'فتح القائمة', menuClose: 'إغلاق القائمة', menuLabel: 'القائمة', mainNav: 'التنقل الرئيسي',
  directContact: 'تواصل مباشر', quickContact: 'تواصل سريع', callNow: 'اتصل الآن',
  phone: 'الهاتف', email: 'البريد الإلكتروني', address: 'العنوان', hours: 'مواعيد العمل',
  hoursText: 'من السبت إلى الأربعاء، من الساعة 7:00 مساءً حتى 11:00 مساءً.',
  langSwitch: 'English', langSwitchLabel: 'التبديل إلى الإنجليزية',
  learnMore: 'اعرف أكثر', home: 'الرئيسية', breadcrumb: 'مسار التنقل',
  footer: {
    about: { text: 'خبرة مهنية في العمل القانوني تمتد لـ 30 عاماً في تقديم خدمات المحاماة والاستشارات القانونية للأفراد والشركات.', fallback: 'خبرة مهنية في العمل القانوني في تقديم خدمات المحاماة والاستشارات القانونية للأفراد والشركات.', gate: 'experience30Years' as const },
    quick: 'روابط سريعة', services: 'الخدمات القانونية', contact: 'بيانات الاتصال', big: 'لنبدأ حديثنا',
    rights: 'جميع الحقوق محفوظة © مكتب بيت الأمة للمحاماة والاستشارات القانونية.',
  },
  cta: {
    kicker: 'دعوة للتواصل',
    title: 'هل تحتاج إلى استشارة أو متابعة قانونية؟',
    text: 'تواصل مع مكتب بيت الأمة لمناقشة وضعك القانوني والتعرف على آليات الدعم المناسبة لحالتك.',
    button: 'تواصل مع المكتب',
    consult: 'الاستشارات القانونية',
  },
  pending: 'بانتظار اعتماد المكتب',
  reviewRibbon: 'نسخة مراجعة داخلية — تتضمن بنوداً بانتظار الاعتماد ولا تُنشر',
  notFound: { kicker: 'خطأ ٤٠٤', title: 'الصفحة غير موجودة', text: 'الرابط الذي فتحته غير متاح. يمكنك العودة إلى الصفحة الرئيسية أو تصفح الخدمات القانونية.', home: 'العودة إلى الرئيسية', services: 'الخدمات القانونية' },
  audiences: { all: 'الكل', ind: 'أفراد', co: 'شركات', inv: 'مستثمرون' },
}
export type Common = typeof common
