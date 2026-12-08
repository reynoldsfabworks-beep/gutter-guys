/**
 * Languages the site has its own pages in, besides English.
 *
 * Every other language (Chinese, Vietnamese, Tagalog, Hindi, Korean and the
 * rest) reads the English pages with the translate button built into phones
 * and browsers. The business name, phone number, email and prices are marked
 * so those translators leave them alone.
 *
 * `reviewed: false` keeps a language's pages out of Google (noindex), out of
 * the sitemap, and out of the English pages' hreflang links. Set it to true
 * once someone fluent has read every page and fixed what reads wrong. See
 * docs/TRANSLATIONS.md.
 */
export const languages = {
  es: {
    /** The name in its own language, for the language link. */
    name: "Español",
    englishName: "Spanish",
    /** For <html lang>. */
    htmlLang: "es-US",
    /** For Open Graph. */
    ogLocale: "es_US",
    // Machine-quality draft written Dec 8, 2026. No Spanish speaker has
    // read it yet.
    reviewed: false,
    /**
     * True once the booking and quote forms have Spanish pages
     * (/es/reservar and /es/cotizacion). Until then the Spanish buttons open
     * the English forms and say "(en inglés)".
     */
    forms: false,
  },
} as const;

/**
 * The language Jacob speaks with customers. The Spanish pages say calls,
 * texts and visits are in English.
 */
export const spokenLanguage = "English";
