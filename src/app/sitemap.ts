import type { MetadataRoute } from "next";
import { langs, languages } from "@config/languages";
import { contentDates } from "@/content/dates";
import { translations } from "@/content/translations";
import { linkablePages, pathFor, servicePath } from "@/lib/i18n";
import { translatedServiceSlugs } from "@/lib/intlServices";
import { indexableRoutes } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site";

/**
 * lastmod comes from real content dates (src/content/dates.ts and each
 * guide), not the build time. Translated pages join once their language is
 * marked reviewed in config/languages.ts.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const translated = langs
    .filter((l) => languages[l].reviewed)
    .flatMap((l) => [
      ...linkablePages(l).map((page) => pathFor(l, page)),
      ...translatedServiceSlugs(translations[l]).map((s) => servicePath(l, s)),
    ])
    .map((path) => ({
      url: absoluteUrl(path),
      lastModified: contentDates.translations,
    }));
  return [
    ...indexableRoutes().map((r) => ({
      url: absoluteUrl(r.path),
      lastModified: r.lastModified,
    })),
    ...translated,
  ];
}
