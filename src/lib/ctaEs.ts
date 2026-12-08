import { languages } from "@config/languages";
import { ui } from "@/content/es/ui";
import { ctaFor, jobsOnline } from "./cta";

/** Which forms have Spanish pages (config/languages.ts). */
const spanishBooking: boolean = languages.es.bookingForm;
const spanishQuote: boolean = languages.es.quoteForm;

export type CtaEs = {
  href: string;
  label: string;
  /** The link opens an English page. */
  english: boolean;
};

/** The main button on a Spanish page, like ctaFor() on the English ones. */
export function ctaEs(service?: string): CtaEs {
  const en = ctaFor(service);
  if (jobsOnline() && en.href.startsWith("/book")) {
    return spanishBooking
      ? {
          href: en.href.replace(/^\/book/, "/es/reservar"),
          label: ui.bookOnline,
          english: false,
        }
      : { href: en.href, label: ui.bookOnline, english: true };
  }
  return spanishQuote
    ? {
        href: en.href.replace(/^\/quote/, "/es/cotizacion"),
        label: ui.sendPhotos,
        english: false,
      }
    : { href: en.href, label: ui.sendPhotos, english: true };
}
