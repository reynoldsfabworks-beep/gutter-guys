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
 * The main button on a translated page, like ctaFor() on the English ones.
 * Booking opens the English form (see config/languages.ts); photo quotes
 * open the language's own form when it has one.
 */
export function ctaIntl(t: Translation, service?: string): CtaIntl {
  const en = ctaFor(service);
  if (jobsOnline() && en.href.startsWith("/book"))
    return { href: en.href, label: t.ui.bookOnline, english: true };
  return languages[t.lang].quoteForm
    ? {
        href: en.href.replace(/^\/quote/, pathFor(t.lang, "quote")),
        label: t.ui.sendPhotos,
        english: false,
      }
    : { href: en.href, label: t.ui.sendPhotos, english: true };
}
