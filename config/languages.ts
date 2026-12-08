/**
 * Languages the site has its own pages in, besides English: the four most
 * spoken in the Bay Area after English (Spanish, Chinese, Tagalog,
 * Vietnamese). Each has a home, services, prices and contact page and the
 * photo quote form, under its own folder (/es, /zh, /tl, /vi).
 *
 * Every other language reads the English pages with the translate button
 * built into phones and browsers. The business name, phone number, email and
 * prices are marked so those translators leave them alone.
 *
 * `reviewed: false` keeps a language's pages out of Google (noindex), out of
 * the sitemap, and out of the English pages' hreflang links. Set it to true
 * once someone fluent has read every page and fixed what reads wrong. See
 * docs/TRANSLATIONS.md.
 *
 * `quoteForm`: the photo quote form in that language. When false, its "send
 * photos" buttons open the English form and say so.
 *
 * The booking form is in English only, for every language: booking agrees
 * to the terms, which are in English, and California's Civil Code 1632 names
 * exactly these four languages. Ask the lawyer before translating it
 * (docs/LEGAL_REVIEW.md, section 20). The "see prices and book" buttons open
 * the English form and say "(in English)" in the page's language.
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
  reviewed: boolean;
  quoteForm: boolean;
};

export const languages = {
  es: {
    name: "Español",
    englishName: "Spanish",
    htmlLang: "es-US",
    ogLocale: "es_US",
    // Machine-quality draft written Dec 8, 2026. No Spanish speaker has
    // read it yet.
    reviewed: false,
    quoteForm: true,
  },
  zh: {
    // Traditional characters: what most Bay Area Chinese readers (Cantonese
    // and Taiwanese families, and San Francisco's city notices) use.
    name: "中文",
    englishName: "Chinese (Traditional)",
    htmlLang: "zh-Hant",
    ogLocale: "zh_TW",
    // Draft written Dec 8, 2026. Not yet read by a Chinese speaker.
    reviewed: false,
    quoteForm: true,
  },
  tl: {
    name: "Tagalog",
    englishName: "Tagalog",
    htmlLang: "tl",
    ogLocale: "tl_PH",
    // Draft written Dec 8, 2026. Not yet read by a Tagalog speaker.
    reviewed: false,
    quoteForm: true,
  },
  vi: {
    name: "Tiếng Việt",
    englishName: "Vietnamese",
    htmlLang: "vi",
    ogLocale: "vi_VN",
    // Draft written Dec 8, 2026. Not yet read by a Vietnamese speaker.
    reviewed: false,
    quoteForm: true,
  },
} satisfies Record<string, Language>;

export type Lang = keyof typeof languages;

/** In menu order: by how many people speak it in the Bay Area. */
export const langs = Object.keys(languages) as Lang[];

export const isLang = (s: string): s is Lang => s in languages;

/**
 * The language Jacob speaks with customers. The translated pages say calls,
 * texts and visits are in English.
 */
export const spokenLanguage = "English";
