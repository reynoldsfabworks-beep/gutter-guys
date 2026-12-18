import type { ReactNode } from "react";
import { languages } from "@config/languages";
import {
  IntlBody,
  bodyClass,
  intlLayoutMetadata,
  intlViewport,
} from "@/components/intl/IntlBody";
import { ru as t } from "@/content/ru";
import { fontClassesCyrillic } from "@/lib/fontsCyrillic";
import "../globals.css";

/**
 * The root layout for the Russian pages in /ru: <html lang="{languages.ru.htmlLang}">
 * and the header, footer and phone bar in Russian. The English pages have
 * their own in (site)/layout.tsx; moving between languages loads the page
 * fresh.
 */

// Every page is fully prerendered, so its whole text is in the initial HTML.
export const ensureStatic = "navigation";

export const metadata = intlLayoutMetadata(t);
export const viewport = intlViewport;

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang={languages.ru.htmlLang} className={fontClassesCyrillic}>
      <body className={bodyClass}>
        <IntlBody t={t}>{children}</IntlBody>
      </body>
    </html>
  );
}
