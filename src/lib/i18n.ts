import { isLang, languages, langs, type Lang } from "@config/languages";
import type { PageKey } from "@/content/i18n";

/** The English page each translated page matches. */
export const englishPages: Record<PageKey, string> = {
  home: "/",
  services: "/services",
  pricing: "/pricing",
  contact: "/contact",
  quote: "/quote",
  quoteSent: "/quote/sent",
};

/** English page names in the address, under the language's folder. */
const under = (prefix: string): Record<PageKey, string> => ({
  home: prefix,
  services: `${prefix}/services`,
  pricing: `${prefix}/pricing`,
  contact: `${prefix}/contact`,
  quote: `${prefix}/quote`,
  quoteSent: `${prefix}/quote/sent`,
});

/**
 * Where each language's pages live. Spanish uses Spanish words in the
 * address (it came first and is already shared); the others use the English
 * page names, which anyone can type.
 */
export const localPages: Record<Lang, Record<PageKey, string>> = {
  es: {
    home: "/es",
    services: "/es/servicios",
    pricing: "/es/precios",
    contact: "/es/contacto",
    quote: "/es/cotizacion",
    quoteSent: "/es/cotizacion/enviada",
  },
  zh: under("/zh"),
  tl: under("/tl"),
  vi: under("/vi"),
};

export const pathFor = (lang: Lang, page: PageKey): string =>
  localPages[lang][page];

/** Pages a language link can open: the thank-you page is not one. */
export const linkablePages = (lang: Lang): PageKey[] => [
  "home",
  "services",
  "pricing",
  "contact",
  ...(languages[lang].quoteForm ? (["quote"] as const) : []),
];

/** The language a path belongs to, or undefined for an English page. */
export function langOf(path: string): Lang | undefined {
  const first = path.split("/")[1] ?? "";
  return isLang(first) ? first : undefined;
}

/** English path → the same page in a language, or that language's home page. */
export function toLanguage(lang: Lang, englishPath: string): string {
  const page = linkablePages(lang).find((p) => englishPages[p] === englishPath);
  return localPages[lang][page ?? "home"];
}

/** Translated path → the same page in English, or the English home page. */
export function toEnglish(path: string): string {
  const lang = langOf(path);
  if (!lang) return path;
  const page = (Object.keys(localPages[lang]) as PageKey[]).find(
    (p) => localPages[lang][p] === path,
  );
  return page && page !== "quoteSent" ? englishPages[page] : "/";
}

/** Any page → the same page in `to` ("en" or a language), or its home page. */
export function switchTo(to: Lang | "en", path: string): string {
  const english = langOf(path) ? toEnglish(path) : path;
  return to === "en" ? english : toLanguage(to, english);
}

/**
 * hreflang links for an English or translated page: English plus every
 * reviewed language that has the same page. Undefined while none has been
 * reviewed, so nothing points search engines to unchecked translations.
 * Paths, not full addresses.
 */
export function languageAlternates(
  path: string,
): Record<string, string> | undefined {
  const english = langOf(path) ? toEnglish(path) : path;
  const page = (Object.keys(englishPages) as PageKey[]).find(
    (p) => englishPages[p] === english && p !== "quoteSent",
  );
  if (!page) return undefined;
  const reviewed = langs.filter(
    (l) => languages[l].reviewed && linkablePages(l).includes(page),
  );
  if (reviewed.length === 0) return undefined;
  return {
    "en-US": english,
    ...Object.fromEntries(
      reviewed.map((l) => [languages[l].htmlLang, localPages[l][page]]),
    ),
    "x-default": english,
  };
}

/**
 * The language a quote form was sent from, by its `source`: the translated
 * forms send "<lang>-quote-page". English forms have no language prefix.
 */
export function sourceLang(source: string): Lang | undefined {
  const prefix = source.split("-")[0] ?? "";
  return source.includes("-") && isLang(prefix) ? prefix : undefined;
}
