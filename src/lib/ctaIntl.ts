import { languages } from "@config/languages";
import type { Translation } from "@/content/i18n";
import { ctaFor, jobsOnline } from "./cta";
import { pathFor } from "./i18n";

export type CtaIntl = {
  href: string;
  label: string;
  /** The link opens an English page. */
  english: boolean;
};

/**
 * A link to the booking form from a translated page: the language's own
 * form when it has one (config/languages.ts), else the English one.
 * `query` is "?offer=gutter-cleaning" or "".
 */
export function bookLink(
  t: Translation,
  query = "",
): { href: string; english: boolean } {
  // A job without booking words in the language (one kept off the lists)
  // is only on the English form.
  const offer = new URLSearchParams(query.replace(/^\?/, "")).get("offer");
  const translated = !offer || Boolean(t.bookingOffers[offer]);
  return languages[t.lang].bookingForm && translated
    ? { href: `${pathFor(t.lang, "book")}${query}`, english: false }
    : { href: `/book${query}`, english: true };
}

/**
 * The main button on a translated page, like ctaFor() on the English ones.
 * Booking and photo quotes open the language's own forms when it has them.
 */
export function ctaIntl(t: Translation, service?: string): CtaIntl {
  const en = ctaFor(service);
  if (jobsOnline() && en.href.startsWith("/book"))
    return {
      ...bookLink(t, en.href.slice("/book".length)),
      label: t.ui.bookOnline,
    };
  return languages[t.lang].quoteForm
    ? {
        href: en.href.replace(/^\/quote/, pathFor(t.lang, "quote")),
        label: t.ui.sendPhotos,
        english: false,
      }
    : { href: en.href, label: t.ui.sendPhotos, english: true };
}
