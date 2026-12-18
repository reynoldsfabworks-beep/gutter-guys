import type { ReactNode } from "react";
import { languages } from "@config/languages";
import {
  IntlBody,
  bodyClass,
  intlLayoutMetadata,
  intlViewport,
} from "@/components/intl/IntlBody";
import { vi as t } from "@/content/vi";
import { fontClassesVi } from "@/lib/fontsVi";
import "../globals.css";

/**
 * The root layout for the Vietnamese pages in /vi: <html lang="{languages.vi.htmlLang}">
 * and the header, footer and phone bar in Vietnamese. The English pages have
 * their own in (site)/layout.tsx; moving between languages loads the page
 * fresh.
 */

// Every page is fully prerendered, so its whole text is in the initial HTML.
export const ensureStatic = "navigation";

export const metadata = intlLayoutMetadata(t);
export const viewport = intlViewport;

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang={languages.vi.htmlLang} className={fontClassesVi}>
      <body className={bodyClass}>
        <IntlBody t={t}>{children}</IntlBody>
      </body>
    </html>
  );
}
