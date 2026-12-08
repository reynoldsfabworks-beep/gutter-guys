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
     * The photo quote form in Spanish, at /es/cotizacion. When false, the
     * Spanish "send photos" buttons open the English form and say
     * "(en inglés)".
     */
    quoteForm: true,
    /**
     * The booking form in Spanish, at /es/reservar. Not built yet: booking
     * agrees to the terms, which are in English only. Ask the lawyer first
     * (docs/LEGAL_REVIEW.md, section 20). Until then the Spanish "see prices
     * and book" buttons open the English form and say "(en inglés)".
     */
    bookingForm: false,
  },
} as const;

/**
 * The language Jacob speaks with customers. The Spanish pages say calls,
 * texts and visits are in English.
 */
export const spokenLanguage = "English";
