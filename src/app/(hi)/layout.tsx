import type { ReactNode } from "react";
import { languages } from "@config/languages";
import {
  IntlBody,
  bodyClass,
  intlLayoutMetadata,
  intlViewport,
} from "@/components/intl/IntlBody";
import { hi as t } from "@/content/hi";
import { fontClassesHi } from "@/lib/fontsHi";
import "../globals.css";

/**
 * The root layout for the Hindi pages in /hi: <html lang="{languages.hi.htmlLang}">
 * and the header, footer and phone bar in Hindi. The English pages have
 * their own in (site)/layout.tsx; moving between languages loads the page
 * fresh.
 */

// Every page is fully prerendered, so its whole text is in the initial HTML.
export const ensureStatic = "navigation";

export const metadata = intlLayoutMetadata(t);
export const viewport = intlViewport;

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang={languages.hi.htmlLang} className={fontClassesHi}>
      <body className={bodyClass}>
        <IntlBody t={t}>{children}</IntlBody>
      </body>
    </html>
  );
}
