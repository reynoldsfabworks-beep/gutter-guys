import type { ReactNode } from "react";
import { languages } from "@config/languages";
import {
  IntlBody,
  bodyClass,
  intlLayoutMetadata,
  intlViewport,
} from "@/components/intl/IntlBody";
import { ar as t } from "@/content/ar";
import { fontClassesAr } from "@/lib/fontsAr";
import "../globals.css";

/**
 * The root layout for the Arabic pages in /ar: <html lang="{languages.ar.htmlLang}"
 * dir="rtl"> and the header, footer and phone bar in Arabic, right to left. The English pages have
 * their own in (site)/layout.tsx; moving between languages loads the page
 * fresh.
 */

// Every page is fully prerendered, so its whole text is in the initial HTML.
export const ensureStatic = "navigation";

export const metadata = intlLayoutMetadata(t);
export const viewport = intlViewport;

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html
      lang={languages.ar.htmlLang}
      dir={languages.ar.dir}
      className={fontClassesAr}
    >
      <body className={bodyClass}>
        <IntlBody t={t}>{children}</IntlBody>
      </body>
    </html>
  );
}
