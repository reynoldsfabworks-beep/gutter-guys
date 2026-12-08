import type { ReactNode } from "react";
import { languages } from "@config/languages";
import {
  IntlBody,
  bodyClass,
  intlLayoutMetadata,
  intlViewport,
} from "@/components/intl/IntlBody";
import { es as t } from "@/content/es";
import { fontClasses } from "@/lib/fonts";
import "../globals.css";

/**
 * The root layout for the Spanish pages in /es: <html lang="{languages.es.htmlLang}">
 * and the header, footer and phone bar in Spanish. The English pages have
 * their own in (site)/layout.tsx; moving between languages loads the page
 * fresh.
 */

// Every page is fully prerendered, so its whole text is in the initial HTML.
export const ensureStatic = "navigation";

export const metadata = intlLayoutMetadata(t);
export const viewport = intlViewport;

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang={languages.es.htmlLang} className={fontClasses}>
      <body className={bodyClass}>
        <IntlBody t={t}>{children}</IntlBody>
      </body>
    </html>
  );
}
