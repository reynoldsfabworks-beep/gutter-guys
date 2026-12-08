import type { Translation } from "@/content/i18n";

/**
 * Words used across the Arabic pages: header, menu, footer, buttons, the
 * phone bar, the analytics choice panel and the no-JavaScript form replies.
 * Page text is in src/content/ar/pages.ts.
 *
 * Draft translation, Dec 8, 2026. Not yet read by an Arabic speaker; see
 * docs/TRANSLATIONS.md. Plain Modern Standard Arabic that readers from any
 * country follow. The pages run right to left (dir="rtl").
 */
export const ui: Translation["ui"] = {
  skipLink: "الانتقال إلى المحتوى الرئيسي",
  homeLabel: "الصفحة الرئيسية",
  tagline: "المزاريب والعناية بالمنزل",
  menu: "القائمة",
  mainNavLabel: "الرئيسية",
  newTab: "(يفتح في علامة تبويب جديدة)",
  nav: { services: "الخدمات", pricing: "الأسعار", contact: "اتصل بنا" },
  englishOnly: {
    short: "نتحدث بالإنجليزية",
    full: "نتحدث الإنجليزية. المكالمات والرسائل النصية والزيارات تكون بالإنجليزية.",
    detail:
      "يمكنك الاطلاع على الأسعار في هذه الصفحات. إذا راسلتنا، فالرسالة النصية مكتوبة مسبقًا بالإنجليزية حتى نتمكن من قراءتها.",
  },
  translationNote:
    "هذه الصفحات ترجمة لموقعنا باللغة الإنجليزية. إذا اختلف شيء، فالمعتمد هو ما تقوله الصفحة الإنجليزية.",
  call: "اتصل",
  callUs: "اتصل على",
  text: "رسالة",
  textPhotos: "أرسل لنا صورًا برسالة نصية",
  seePrice: "اعرف السعر",
  seeMyPrice: "اعرف سعري",
  bookOnline: "اطّلع على الأسعار واحجز",
  getQuote: "اطلب سعرًا",
  sendPhotos: "أرسل صورًا لمعرفة السعر",
  inEnglish: "(بالإنجليزية)",
  from: "يبدأ من",
  quoted: "السعر بعد المعاينة",
  moreInfo: "مزيد من المعلومات",
  textBodyNote:
    "الرسالة مكتوبة مسبقًا بالإنجليزية: «مرحبًا، أريد معرفة السعر. هذه صور العمل». فقط أضف الصور وأرسلها.",
  openAlways: "مفتوح 24 ساعة، 7 أيام في الأسبوع",
  callBarLabel: "اتصل أو أرسل رسالة أو اعرف السعر",
  breadcrumbHome: "الرئيسية",
  otherLanguages: "لغات أخرى",
};

export const footer: Translation["footer"] = {
  based:
    "مقرّنا في {city}، {state}. نعمل في منطقة خليج سان فرانسيسكو وفي المدن {radius}.",
  basedNoRadius:
    "مقرّنا في {city}، {state}. نعمل في منطقة خليج سان فرانسيسكو والمقاطعات المجاورة.",
  textAt: "أرسل رسالة إلى",
  pages: "الصفحات العربية",
  english: "الصفحات الإنجليزية",
  englishLinks: [
    { href: "/about", label: "من نحن" },
    { href: "/faq", label: "الأسئلة الشائعة" },
    { href: "/service-areas", label: "المدن التي نعمل فيها" },
    { href: "/privacy", label: "سياسة الخصوصية" },
    { href: "/terms", label: "الشروط" },
    { href: "/cookies", label: "سياسة ملفات تعريف الارتباط" },
    { href: "/accessibility", label: "إمكانية الوصول" },
  ],
  findUs: "تجدنا على الإنترنت",
  rights:
    "تنظيف المزاريب والنوافذ والعناية بالمنزل في منطقة خليج سان فرانسيسكو.",
  cookieSettings: "إعدادات ملفات تعريف الارتباط",
};

export const consent: Translation["consent"] = {
  heading: "هل نحتسب زيارتك؟",
  body: "نستخدم Vercel Web Analytics لمعرفة الصفحات المفيدة للناس. بلا ملفات تعريف ارتباط، وبلا تتبع عبر المواقع، ولا يرى أبدًا ما تكتبه.",
  countedNow: " زياراتك تُحتسب الآن.",
  notCountedNow: " زياراتك لا تُحتسب الآن.",
  policy: "اقرأ سياسة ملفات تعريف الارتباط (بالإنجليزية)",
  yes: "احتسب زيارتي",
  no: "لا تحتسب زيارتي",
};

export const server: Translation["server"] = {
  notSent: "لم يُرسل طلبك",
  fix: "هناك بيانات يجب تصحيحها",
  back: "العودة إلى النموذج",
  or: "أو اتصل على",
  unavailable: "الطلبات عبر الإنترنت غير متاحة حاليًا.",
};
