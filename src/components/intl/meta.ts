import type { Metadata } from "next";
import type { PageKey, Translation } from "@/content/i18n";
import { bookingMode } from "@/lib/bookingStatus";
import { pathFor } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

/** Title, description, canonical address and noindex for a translated page. */
export function intlMetadata(t: Translation, page: PageKey): Metadata {
  // With online booking off, the booking address shows the photo quote form,
  // with the quote page's words, as in English.
  const asQuote = page === "book" && bookingMode() === "off";
  const copy = asQuote ? t.pages.quote : t.pages[page];
  return pageMetadata({
    ...copy,
    path: pathFor(t.lang, page),
    // Then it is the quote page's twin, so search engines are sent there.
    ...(asQuote ? { canonicalPath: pathFor(t.lang, "quote") } : {}),
    lang: t.lang,
    absoluteTitle: page === "home",
    // The thank-you page and each customer's booking page are never for
    // search results.
    noindex: page === "quoteSent" || page === "bookManage",
  });
}

/** Sentences joined the way the language writes them: no spaces in Chinese. */
export const joinSentences = (t: Translation, parts: string[]): string =>
  parts.filter(Boolean).join(t.lang === "zh" ? "" : " ");

/** The full stop the language uses. */
export const stop = (t: Translation): string => (t.lang === "zh" ? "。" : ".");

/** The comma after a name: "，" in Chinese, "،" in Arabic. */
export const comma = (t: Translation): string =>
  t.lang === "zh" ? "，" : t.lang === "ar" ? "، " : ", ";

/** Between the names in a list: "、" in Chinese, "،" in Arabic. */
export const listSeparator = (t: Translation): string =>
  t.lang === "zh" ? "、" : t.lang === "ar" ? "، " : ", ";
