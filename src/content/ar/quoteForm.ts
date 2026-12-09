import { MAX_PHOTO_BYTES, MAX_PHOTOS, NOT_SURE } from "@/lib/quoteSchema";
import type { QuoteFormWords } from "@/content/quoteForm";
import { services } from "./services";
import { discountNumbers } from "@/lib/seniorMilitary";

/**
 * The photo quote form in Arabic, on /ar/quote. Same keys as the English
 * words in src/content/quoteForm.ts.
 *
 * Draft translation, Dec 8, 2026. Not yet read by an Arabic speaker; see
 * docs/TRANSLATIONS.md.
 */
export const quoteForm: QuoteFormWords = {
  messages: {
    name: "اكتب اسمك.",
    nameLong: "الاسم طويل جدًا.",
    phone: "اكتب رقم هاتف من 10 أرقام.",
    email: "اكتب بريدًا إلكترونيًا صحيحًا.",
    location: "اكتب مدينتك أو الرمز البريدي.",
    service: "اختر خدمة.",
    messageLong: "يجب أن تكون الرسالة أقل من 2,000 حرف.",
    consent: "ضع علامة في المربع حتى نتمكن من التواصل معك بشأن طلبك.",
    phoneOrEmail: "أعطنا رقم هاتف أو بريدًا إلكترونيًا حتى نتمكن من الرد عليك.",
    photoCount: `أضف ${MAX_PHOTOS} صور كحد أقصى.`,
    photoType: "يجب أن تكون الصور بصيغة JPEG أو PNG أو WebP أو HEIC.",
    photoSize: "حجم الصور كبير جدًا. أضف صورًا أصغر أو عددًا أقل.",
  },
  serviceNames: {
    ...Object.fromEntries(
      Object.entries(services).map(([slug, s]) => [slug, s.name]),
    ),
    [NOT_SURE]: "لست متأكدًا بعد",
  },
  required: "(مطلوب)",
  optional: "(اختياري)",
  name: "اسمك",
  phone: "الهاتف",
  phoneHint: "نحتاج إلى رقم هاتف أو بريد إلكتروني.",
  email: "البريد الإلكتروني",
  location: "المدينة أو الرمز البريدي",
  locationHint: "لا نحتاج إلى العنوان الآن. نطلبه فقط عند حجز زيارة.",
  service: "الخدمة",
  chooseService: "اختر خدمة",
  message: "ما العمل الذي تحتاجه؟",
  messageHint:
    "مثلًا: كم طابقًا في المنزل، وهل توجد أشجار كبيرة فوق السطح، وما الإصلاح الذي تحتاجه، أو ما الأيام المناسبة لك. يمكنك الكتابة بالعربية؛ وسنرد عليك بالإنجليزية.",
  photos: "صور العمل",
  photosOptional: `(اختياري، حتى ${MAX_PHOTOS})`,
  photosHint: `JPEG أو PNG أو WebP أو HEIC، حتى ${MAX_PHOTO_BYTES / 1024 / 1024} MB في المجموع. تُصغَّر الصور قبل إرسالها، وبهذا يُحذف أيضًا الموقع المخفي فيها.`,
  consentBefore: "أوافق على أن",
  consentAfter:
    "تتواصل معي بالإنجليزية عبر الهاتف أو الرسائل النصية أو البريد الإلكتروني بشأن هذا الطلب.",
  consentHint:
    "نستخدم بياناتك لهذا الطلب فقط، ولا نستخدمها أبدًا للإعلان عن أشياء أخرى. راجع",
  privacy: "سياسة الخصوصية",
  privacyHref: "/privacy",
  linkNote: "(بالإنجليزية)",
  sending: "جارٍ الإرسال...",
  send: "اطلب السعر",
  termsBefore: "بالإرسال، أنت توافق على",
  terms: "شروط الاستخدام",
  termsHref: "/terms",
  checkOne: "راجع هذه المعلومة:",
  checkMany: "راجع هذه المعلومات:",
  failBefore: "اتصل على",
  failAfter: "وسنأخذ بياناتك عبر الهاتف، بالإنجليزية.",
  rateLimited: "أرسلت عدة طلبات في وقت قصير. انتظر بضع دقائق أو اتصل بنا.",
  notSent: "تعذّر إرسال طلبك الآن.",
  offline: "تعذّر إرسال طلبك. تحقق من اتصالك بالإنترنت.",
  sentHeading: "شكرًا، وصلنا طلبك",
  sentAfterName:
    "سيرد عليك بالإنجليزية على الهاتف أو البريد الإلكتروني الذي أعطيتنا.",
  sentUrgent: "إذا كان الأمر عاجلًا، اتصل على",
  discount: `أنا من كبار السن (${discountNumbers.age} عامًا أو أكثر)، أو عسكري في الخدمة الفعلية أو محارب قديم، أو من أفراد الاستجابة الأولى`,
  discountHint: `خصم ${discountNumbers.percent}% على عمل لمرة واحدة. لا يُجمع مع خصومات أخرى: تحصل على الخصم الذي يوفّر لك أكثر. قد نطلب رؤية بطاقة هوية عند الزيارة.`,
};
