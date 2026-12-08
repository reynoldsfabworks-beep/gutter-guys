import { enabledServices } from "@config/services";
import type { Translation } from "@/content/i18n";
import { serviceContent } from "@/content/services";

/**
 * The services with their own page in a language: each turned-on service
 * that has an English page and words in that language.
 */
export const translatedServiceSlugs = (t: Translation): string[] =>
  enabledServices
    .filter(
      (s) =>
        serviceContent[s.slug] &&
        t.services[s.slug] &&
        t.serviceDetails[s.slug],
    )
    .map((s) => s.slug);
