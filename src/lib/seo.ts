import type { Metadata } from "next";
import { business } from "@config/business";
import { languages } from "@config/languages";
import { siteKeywords } from "@/content/keywords";
import { englishPaths, spanishPaths, spanishReviewed } from "./i18n";
import { absoluteUrl } from "./site";

export type MetaInput = {
  title: string;
  description: string;
  path: string;
  /** Use the title as-is, without the brand suffix. */
  absoluteTitle?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
  /** Search phrases for this page; the site-wide list when left out. */
  keywords?: string[];
  /** The page's language. English when left out. */
  lang?: "en" | "es";
};

/**
 * hreflang links between an English page and its Spanish page. Only once a
 * Spanish speaker has read the Spanish pages; until then they are noindex
 * and nothing points search engines to them.
 */
function languageLinks(path: string): Record<string, string> | undefined {
  if (!spanishReviewed()) return undefined;
  const en = spanishPaths[path] ? path : englishPaths[path];
  const es = spanishPaths[path] ?? (englishPaths[path] ? path : undefined);
  if (!en || !es) return undefined;
  return {
    "en-US": absoluteUrl(en),
    "es-US": absoluteUrl(es),
    "x-default": absoluteUrl(en),
  };
}

/** Kept short so the page's own words and price fit in search results. */
export const titleSuffix = ` | ${business.name}`;

const MAX_DESCRIPTION = 160;

/**
 * Puts a starting price into a page's title and description for search
 * results: "Gutter Cleaning in Fremont, CA, From $150", and "From $150. See
 * your price and book online." in place of a closing "Call ..." line. Falls
 * back to the plain text when there is no price or it would not fit.
 */
export function withPrice(
  meta: { title: string; description: string },
  from: number | null,
  bookOnline: boolean,
): { title: string; description: string } {
  if (from === null) return meta;
  const price = `$${from.toLocaleString("en-US")}`;
  const base = meta.description
    .replace(/\s*Call \(\d{3}\) \d{3}-\d{4}(?: or request a quote)?\.$/, "")
    .trim();
  const endings = bookOnline
    ? [
        `From ${price}. See your price and book online.`,
        `From ${price}, book online.`,
      ]
    : [`From ${price}. Call ${business.phone.display}.`, `From ${price}.`];
  const description =
    endings
      .map((e) => `${base} ${e}`)
      .find((d) => d.length <= MAX_DESCRIPTION) ?? meta.description;
  return { title: `${meta.title}, From ${price}`, description };
}

export function fullTitle(
  input: Pick<MetaInput, "title" | "absoluteTitle">,
): string {
  return input.absoluteTitle ? input.title : `${input.title}${titleSuffix}`;
}

/**
 * Per-page metadata: unique title and description, canonical URL, Open Graph
 * and Twitter cards. The share image comes from app/opengraph-image.tsx
 * automatically (setting `images` here would override it).
 */
export function pageMetadata(input: MetaInput): Metadata {
  const url = absoluteUrl(input.path);
  const title = fullTitle(input);
  const spanish = input.lang === "es";
  const links = languageLinks(input.path);
  // Spanish pages stay out of Google until a Spanish speaker has read them.
  const noindex = input.noindex || (spanish && !spanishReviewed());
  return {
    title: { absolute: title },
    description: input.description,
    keywords: input.keywords ?? (spanish ? undefined : siteKeywords()),
    alternates: { canonical: url, ...(links ? { languages: links } : {}) },
    openGraph: {
      type: input.type ?? "website",
      url,
      siteName: business.name,
      locale: spanish ? languages.es.ogLocale : "en_US",
      title,
      description: input.description,
      ...(input.type === "article"
        ? {
            publishedTime: input.publishedTime,
            modifiedTime: input.modifiedTime,
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: input.description,
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
