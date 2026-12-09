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
  book: "/book",
  bookManage: "/quote/manage",
  about: "/about",
  faq: "/faq",
  areas: "/service-areas",
};

/** English page names in the address, under the language's folder. */
const under = (prefix: string): Record<PageKey, string> => ({
  home: prefix,
  services: `${prefix}/services`,
  pricing: `${prefix}/pricing`,
  contact: `${prefix}/contact`,
  quote: `${prefix}/quote`,
  quoteSent: `${prefix}/quote/sent`,
  book: `${prefix}/book`,
  bookManage: `${prefix}/book/manage`,
  about: `${prefix}/about`,
  faq: `${prefix}/faq`,
  areas: `${prefix}/service-areas`,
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
    book: "/es/reservar",
    bookManage: "/es/reservar/administrar",
    about: "/es/nosotros",
    faq: "/es/preguntas",
    areas: "/es/zonas",
  },
  zh: under("/zh"),
  tl: under("/tl"),
  vi: under("/vi"),
  hi: under("/hi"),
  pa: under("/pa"),
  ar: under("/ar"),
  fr: under("/fr"),
  ru: under("/ru"),
  uk: under("/uk"),
  ko: under("/ko"),
};

export const pathFor = (lang: Lang, page: PageKey): string =>
  localPages[lang][page];

/**
 * A service's own page in a language, under its services page:
 * /es/servicios/gutter-cleaning. The slug stays in English, like the English
 * page's (/services/gutter-cleaning), so each maps to the other. Every
 * language has a page for every service that has an English one
 * (tests/languages.test.ts checks).
 */
export const servicePath = (lang: Lang, slug: string): string =>
  `${localPages[lang].services}/${slug}`;

const slugPattern = /^[a-z0-9-]+$/;

/** The service slug of a service page's path in `lang` ("en" for English). */
export function serviceSlugOf(lang: Lang | "en", path: string): string | null {
  const base =
    lang === "en" ? englishPages.services : localPages[lang].services;
  if (!path.startsWith(`${base}/`)) return null;
  const slug = path.slice(base.length + 1);
  return slugPattern.test(slug) ? slug : null;
}

/**
 * Pages a language link can open: not the thank-you page, nor the page that
 * cancels a booking (it needs the link from the confirmation).
 */
export const linkablePages = (lang: Lang): PageKey[] => [
  "home",
  "services",
  "pricing",
  "contact",
  "about",
  "faq",
  "areas",
  ...(languages[lang].quoteForm ? (["quote"] as const) : []),
  ...(languages[lang].bookingForm ? (["book"] as const) : []),
];

/** Pages no language link or search engine opens on their own. */
const privatePages: PageKey[] = ["quoteSent", "bookManage"];

/** The language a path belongs to, or undefined for an English page. */
export function langOf(path: string): Lang | undefined {
  const first = path.split("/")[1] ?? "";
  return isLang(first) ? first : undefined;
}

/** English path → the same page in a language, or that language's home page. */
export function toLanguage(lang: Lang, englishPath: string): string {
  const slug = serviceSlugOf("en", englishPath);
  if (slug) return servicePath(lang, slug);
  const page = linkablePages(lang).find((p) => englishPages[p] === englishPath);
  return localPages[lang][page ?? "home"];
}

/** Translated path → the same page in English, or the English home page. */
export function toEnglish(path: string): string {
  const lang = langOf(path);
  if (!lang) return path;
  const slug = serviceSlugOf(lang, path);
  if (slug) return `${englishPages.services}/${slug}`;
  const page = (Object.keys(localPages[lang]) as PageKey[]).find(
    (p) => localPages[lang][p] === path,
  );
  return page && !privatePages.includes(page) ? englishPages[page] : "/";
}

/** Any page → the same page in `to` ("en" or a language), or its home page. */
export function switchTo(to: Lang | "en", path: string): string {
  const english = langOf(path) ? toEnglish(path) : path;
  return to === "en" ? english : toLanguage(to, english);
}

/**
 * hreflang links for an English or translated page: English plus every
 * listed language that has the same page (config/languages.ts). Undefined
 * while none is listed.
 * Paths, not full addresses.
 */
export function languageAlternates(
  path: string,
): Record<string, string> | undefined {
  const english = langOf(path) ? toEnglish(path) : path;
  const slug = serviceSlugOf("en", english);
  const page = (Object.keys(englishPages) as PageKey[]).find(
    (p) => englishPages[p] === english && !privatePages.includes(p),
  );
  if (!page && !slug) return undefined;
  const listed = langs.filter(
    (l) => languages[l].listed && (slug || linkablePages(l).includes(page!)),
  );
  if (listed.length === 0) return undefined;
  const there = (l: Lang) =>
    slug ? servicePath(l, slug) : localPages[l][page!];
  return {
    "en-US": english,
    ...Object.fromEntries(listed.map((l) => [languages[l].htmlLang, there(l)])),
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
