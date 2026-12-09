import type { Lang } from "@config/languages";
import type { Translation } from "./i18n";
import { ar } from "./ar";
import { es } from "./es";
import { fr } from "./fr";
import { hi } from "./hi";
import { ko } from "./ko";
import { pa } from "./pa";
import { ru } from "./ru";
import { tl } from "./tl";
import { uk } from "./uk";
import { vi } from "./vi";
import { zh } from "./zh";

/**
 * Every language's words, for code that serves all of them at once (the
 * quote endpoint, the owner's email, the tests). Pages import their own
 * language directly so they only load its words.
 */
export const translations: Record<Lang, Translation> = {
  es,
  zh,
  tl,
  vi,
  hi,
  pa,
  ar,
  fr,
  ru,
  uk,
  ko,
};
