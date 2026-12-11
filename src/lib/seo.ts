import type { Metadata } from "next";
import { business } from "@config/business";
import { languages, type Lang } from "@config/languages";
import { siteKeywords } from "@/content/keywords";
import { languageAlternates } from "./i18n";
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
  /**
   * Where search engines should send people instead of this address, when
   * the page shows the same thing as another one.
   */
  canonicalPath?: string;
  /** Search phrases for this page; the site-wide list when left out. */
  keywords?: string[];
  /** The page's language. English when left out. */
  lang?: "en" | Lang;
};

/** hreflang links, as full addresses, to each listed translation. */
function languageLinks(path: string): Record<string, string> | undefined {
  const links = languageAlternates(path);
  return links
    ? Object.fromEntries(
        Object.entries(links).map(([k, v]) => [k, absoluteUrl(v)]),
      )
    : undefined;
}

/** Kept short so the page's own words and price fit in search results. */
export const titleSuffix = ` | ${business.name}`;

const MAX_DESCRIPTION = 160;
/** About what search results show of a title before cutting it off. */
const MAX_TITLE = 60;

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
  // The price goes in the title only while the whole title still fits in
  // search results (about 60 characters).
  const priced = `${meta.title}, From ${price}`;
  const title =
    `${priced}${titleSuffix}`.length <= MAX_TITLE ? priced : meta.title;
  return { title, description };
}

/**
 * The page's title with " | Gutter Guys" after it, or alone when the suffix
 * would push it past what search results show (the site name still shows
 * there from the site's own data).
 */
export function fullTitle(
  input: Pick<MetaInput, "title" | "absoluteTitle">,
): string {
  const suffixed = `${input.title}${titleSuffix}`;
  return input.absoluteTitle || [...suffixed].length > MAX_TITLE
    ? input.title
    : suffixed;
}

/**
 * Per-page metadata: unique title and description, canonical URL, Open Graph
 * and Twitter cards. The share image comes from app/opengraph-image.tsx
 * automatically (setting `images` here would override it).
 */
export function pageMetadata(input: MetaInput): Metadata {
  const canonical = input.canonicalPath ?? input.path;
  const url = absoluteUrl(canonical);
  const title = fullTitle(input);
  const lang = input.lang && input.lang !== "en" ? input.lang : undefined;
  const links = languageLinks(canonical);
  // A language's pages stay out of Google until it is listed.
  const noindex = input.noindex || (lang && !languages[lang].listed);
  return {
    title: { absolute: title },
    description: input.description,
    keywords: input.keywords ?? (lang ? undefined : siteKeywords()),
    alternates: { canonical: url, ...(links ? { languages: links } : {}) },
    openGraph: {
      type: input.type ?? "website",
      url,
      siteName: business.name,
      locale: lang ? languages[lang].ogLocale : "en_US",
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
