import type { ReactNode } from "react";
import { languages } from "@config/languages";
import {
  IntlBody,
  bodyClass,
  intlLayoutMetadata,
  intlViewport,
} from "@/components/intl/IntlBody";
import { pa as t } from "@/content/pa";
import { fontClassesPa } from "@/lib/fontsPa";
import "../globals.css";

/**
 * The root layout for the Punjabi pages in /pa: <html lang="{languages.pa.htmlLang}">
 * and the header, footer and phone bar in Punjabi. The English pages have
 * their own in (site)/layout.tsx; moving between languages loads the page
 * fresh.
 */

// Every page is fully prerendered, so its whole text is in the initial HTML.
export const ensureStatic = "navigation";

export const metadata = intlLayoutMetadata(t);
export const viewport = intlViewport;

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang={languages.pa.htmlLang} className={fontClassesPa}>
      <body className={bodyClass}>
        <IntlBody t={t}>{children}</IntlBody>
      </body>
    </html>
  );
}
