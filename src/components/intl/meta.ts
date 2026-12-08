import type { Metadata } from "next";
import type { PageKey, Translation } from "@/content/i18n";
import { pathFor } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

/** Title, description, canonical address and noindex for a translated page. */
export function intlMetadata(t: Translation, page: PageKey): Metadata {
  return pageMetadata({
    ...t.pages[page],
    path: pathFor(t.lang, page),
    lang: t.lang,
    absoluteTitle: page === "home",
    // The thank-you page is never for search results.
    noindex: page === "quoteSent",
  });
}

/** Sentences joined the way the language writes them: no spaces in Chinese. */
export const joinSentences = (t: Translation, parts: string[]): string =>
  parts.filter(Boolean).join(t.lang === "zh" ? "" : " ");

/** The full stop the language uses. */
export const stop = (t: Translation): string => (t.lang === "zh" ? "。" : ".");
