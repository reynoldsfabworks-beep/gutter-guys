import type { ReactNode } from "react";
import { languages } from "@config/languages";
import {
  IntlBody,
  bodyClass,
  intlLayoutMetadata,
  intlViewport,
} from "@/components/intl/IntlBody";
import { uk as t } from "@/content/uk";
import { fontClassesCyrillic } from "@/lib/fontsCyrillic";
import "../globals.css";

/**
 * The root layout for the Ukrainian pages in /uk: <html lang="{languages.uk.htmlLang}">
 * and the header, footer and phone bar in Ukrainian. The English pages have
 * their own in (site)/layout.tsx; moving between languages loads the page
 * fresh.
 */

// Every page is fully prerendered, so its whole text is in the initial HTML.
export const ensureStatic = "navigation";

export const metadata = intlLayoutMetadata(t);
export const viewport = intlViewport;

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang={languages.uk.htmlLang} className={fontClassesCyrillic}>
      <body className={bodyClass}>
        <IntlBody t={t}>{children}</IntlBody>
      </body>
    </html>
  );
}
