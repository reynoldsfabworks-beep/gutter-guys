import { languages } from "@config/languages";
import { ui } from "@/content/es/ui";
import { ctaFor, jobsOnline } from "./cta";

/** True once the booking and quote forms have Spanish pages (config/languages.ts). */
const spanishForms: boolean = languages.es.forms;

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
    return spanishForms
      ? {
          href: en.href.replace(/^\/book/, "/es/reservar"),
          label: ui.bookOnline,
          english: false,
        }
      : { href: en.href, label: ui.bookOnline, english: true };
  }
  return spanishForms
    ? {
        href: en.href.replace(/^\/quote/, "/es/cotizacion"),
        label: ui.sendPhotos,
        english: false,
      }
    : { href: en.href, label: ui.sendPhotos, english: true };
}
