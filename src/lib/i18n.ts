import { languages } from "@config/languages";

/**
 * English page → its Spanish page, for the pages that have one. The language
 * links in the header, menu and footer use it; any other page links to the
 * Spanish home page.
 */
export const spanishPaths: Record<string, string> = {
  "/": "/es",
  "/services": "/es/servicios",
  "/pricing": "/es/precios",
  "/contact": "/es/contacto",
  ...(languages.es.quoteForm ? { "/quote": "/es/cotizacion" } : {}),
  ...(languages.es.bookingForm ? { "/book": "/es/reservar" } : {}),
};

/** Spanish page → its English page. */
export const englishPaths: Record<string, string> = Object.fromEntries(
  Object.entries(spanishPaths).map(([en, es]) => [es, en]),
);

/** The Spanish version of an English path, or the Spanish home page. */
export const toSpanish = (path: string): string => spanishPaths[path] ?? "/es";

/** The English version of a Spanish path, or the English home page. */
export const toEnglish = (path: string): string => englishPaths[path] ?? "/";

/** True once a Spanish speaker has read the Spanish pages (config/languages.ts). */
export const spanishReviewed = (): boolean => languages.es.reviewed;
