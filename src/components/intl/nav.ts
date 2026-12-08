import type { Translation } from "@/content/i18n";
import { pathFor } from "@/lib/i18n";

/** The main menu on a translated page. */
export const navFor = (t: Translation) => [
  { href: pathFor(t.lang, "services"), label: t.ui.nav.services },
  { href: pathFor(t.lang, "pricing"), label: t.ui.nav.pricing },
  { href: pathFor(t.lang, "contact"), label: t.ui.nav.contact },
];
