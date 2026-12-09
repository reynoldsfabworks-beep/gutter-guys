/**
 * Languages the site has its own pages in, besides English: the four most
 * spoken in the Bay Area after English (Spanish, Chinese, Tagalog,
 * Vietnamese), then Hindi, Punjabi and Arabic, added Dec 8, 2026, and
 * French, Russian, Ukrainian and Korean, added Dec 9, 2026, all at Jacob's
 * request. Each has its own pages and the photo quote and booking forms,
 * under its own folder (/es, /zh, /tl, /vi, /hi, /pa, /ar, /fr, /ru, /uk,
 * /ko). Arabic pages run right to left (`dir: "rtl"`).
 *
 * Every other language reads the English pages with the translate button
 * built into phones and browsers. The business name, phone number, email and
 * prices are marked so those translators leave them alone.
 *
 * `listed: true` lets Google list a language's pages: they are indexable,
 * in the sitemap, and the English pages point to them (hreflang). `false`
 * keeps them out (noindex). All of them were listed on Dec 8, 2026, when Jacob
 * said "just post them" (and asked for Hindi, Punjabi and Arabic the same
 * day), before anyone fluent had read them. See docs/TRANSLATIONS.md.
 *
 * `quoteForm`: the photo quote form in that language. When false, its "send
 * photos" buttons open the English form and say so.
 *
 * `bookingForm`: the online booking form in that language, with the
 * booking terms translated next to it, at /es/reservar (/zh/book and so
 * on). Booking agrees to the terms, and California's Civil Code 1632 names
 * the first four of these languages, so this waited for the lawyer: on Dec
 * 8, 2026 Jacob said the lawyer said it is OK (docs/LEGAL_REVIEW.md, section
 * 20). Hindi, Punjabi and Arabic got the same translated booking terms the
 * same day, and French, Russian, Ukrainian and Korean on Dec 9; the lawyer
 * should hear about those too, Korean above all, since Civil Code 1632 names
 * it as well. When false, the "see prices and book" buttons open the English form
 * and say "(in English)" in the page's language.
 */
export type Language = {
  /** The name in its own language, for language links. */
  name: string;
  /** For the owner's emails and the docs. */
  englishName: string;
  /** For <html lang> and hreflang. */
  htmlLang: string;
  /** For Open Graph. */
  ogLocale: string;
  /** "rtl" for languages written right to left (Arabic). */
  dir?: "rtl";
  listed: boolean;
  quoteForm: boolean;
  bookingForm: boolean;
};

export const languages = {
  es: {
    name: "Español",
    englishName: "Spanish",
    htmlLang: "es-US",
    ogLocale: "es_US",
    // Written by Claude Dec 8, 2026, and listed in Google the same day at
    // Jacob's request. No Spanish speaker has read it yet.
    listed: true,
    quoteForm: true,
    bookingForm: true,
  },
  zh: {
    // Traditional characters: what most Bay Area Chinese readers (Cantonese
    // and Taiwanese families, and San Francisco's city notices) use.
    name: "中文",
    englishName: "Chinese (Traditional)",
    htmlLang: "zh-Hant",
    ogLocale: "zh_TW",
    // Written by Claude Dec 8, 2026, and listed in Google the same day at
    // Jacob's request. Not yet read by a Chinese speaker.
    listed: true,
    quoteForm: true,
    bookingForm: true,
  },
  tl: {
    name: "Tagalog",
    englishName: "Tagalog",
    htmlLang: "tl",
    ogLocale: "tl_PH",
    // Written by Claude Dec 8, 2026, and listed in Google the same day at
    // Jacob's request. Not yet read by a Tagalog speaker.
    listed: true,
    quoteForm: true,
    bookingForm: true,
  },
  vi: {
    name: "Tiếng Việt",
    englishName: "Vietnamese",
    htmlLang: "vi",
    ogLocale: "vi_VN",
    // Written by Claude Dec 8, 2026, and listed in Google the same day at
    // Jacob's request. Not yet read by a Vietnamese speaker.
    listed: true,
    quoteForm: true,
    bookingForm: true,
  },
  hi: {
    name: "हिन्दी",
    englishName: "Hindi",
    htmlLang: "hi",
    ogLocale: "hi_IN",
    // Added Dec 8, 2026 at Jacob's request and listed in Google the same
    // day, like the others. Not yet read by a Hindi speaker.
    listed: true,
    quoteForm: true,
    bookingForm: true,
  },
  pa: {
    // Gurmukhi script: what Punjabi readers from India, most of the Bay
    // Area's Punjabi speakers, read.
    name: "ਪੰਜਾਬੀ",
    englishName: "Punjabi",
    htmlLang: "pa",
    ogLocale: "pa_IN",
    // Added Dec 8, 2026 at Jacob's request and listed in Google the same
    // day. Not yet read by a Punjabi speaker.
    listed: true,
    quoteForm: true,
    bookingForm: true,
  },
  ar: {
    // Modern Standard Arabic, right to left.
    name: "العربية",
    englishName: "Arabic",
    htmlLang: "ar",
    ogLocale: "ar_AR",
    dir: "rtl",
    // Added Dec 8, 2026 at Jacob's request and listed in Google the same
    // day. Not yet read by an Arabic speaker.
    listed: true,
    quoteForm: true,
    bookingForm: true,
  },
  fr: {
    name: "Français",
    englishName: "French",
    htmlLang: "fr",
    ogLocale: "fr_FR",
    // Added Dec 9, 2026 at Jacob's request and listed in Google the same
    // day, like the others. Not yet read by a French speaker.
    listed: true,
    quoteForm: true,
    bookingForm: true,
  },
  ru: {
    name: "Русский",
    englishName: "Russian",
    htmlLang: "ru",
    ogLocale: "ru_RU",
    // Added Dec 9, 2026 at Jacob's request and listed in Google the same
    // day. Not yet read by a Russian speaker.
    listed: true,
    quoteForm: true,
    bookingForm: true,
  },
  uk: {
    name: "Українська",
    englishName: "Ukrainian",
    htmlLang: "uk",
    ogLocale: "uk_UA",
    // Added Dec 9, 2026 at Jacob's request and listed in Google the same
    // day. Not yet read by a Ukrainian speaker.
    listed: true,
    quoteForm: true,
    bookingForm: true,
  },
  ko: {
    name: "한국어",
    englishName: "Korean",
    htmlLang: "ko",
    ogLocale: "ko_KR",
    // Added Dec 9, 2026 at Jacob's request and listed in Google the same
    // day. Not yet read by a Korean speaker. Korean is one of the five
    // languages California's Civil Code 1632 names (docs/LEGAL_REVIEW.md,
    // section 20).
    listed: true,
    quoteForm: true,
    bookingForm: true,
  },
} satisfies Record<string, Language>;

export type Lang = keyof typeof languages;

/**
 * In menu order: the first four by how many people speak them in the Bay
 * Area, then the rest in the order Jacob asked for them.
 */
export const langs = Object.keys(languages) as Lang[];

export const isLang = (s: string): s is Lang => s in languages;

/** "rtl" for Arabic, else "ltr": for <html dir> and the no-JS pages. */
export const dirOf = (lang: Lang): "ltr" | "rtl" =>
  (languages[lang] as Language).dir ?? "ltr";

/**
 * The language Jacob speaks with customers. The translated pages say calls,
 * texts and visits are in English.
 */
export const spokenLanguage = "English";
