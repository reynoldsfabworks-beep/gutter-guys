import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { business } from "@config/business";
import { languages } from "@config/languages";
import { ConsentBanner } from "@/components/consent/ConsentBanner";
import { MobileCallBarEs } from "@/components/es/MobileCallBarEs";
import { SiteFooterEs } from "@/components/es/SiteFooterEs";
import { SiteHeaderEs } from "@/components/es/SiteHeaderEs";
import { JsonLd } from "@/components/seo/JsonLd";
import { paginasEs } from "@/content/es/pages";
import { ui } from "@/content/es/ui";
import { fontClasses } from "@/lib/fonts";
import { siteGraph } from "@/lib/schema";
import { siteUrl } from "@/lib/site";
import "../globals.css";

/**
 * The root layout for the Spanish pages in /es: <html lang="es-US"> and the
 * Spanish header, footer and phone bar. The English pages have their own in
 * (site)/layout.tsx; moving between the two loads the page fresh.
 */

// Every page is fully prerendered, so its whole text is in the initial HTML.
export const ensureStatic = "navigation";

/** Vercel sets VERCEL=1 during its builds; the analytics scripts only exist there, and load only after consent. */
const onVercel = process.env.VERCEL === "1";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: paginasEs.inicio.title,
  description: paginasEs.inicio.description,
  applicationName: business.name,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#102A48",
};

export default function SpanishLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={languages.es.htmlLang} className={fontClasses}>
      <body className="flex min-h-dvh flex-col pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-0">
        <a href="#main" className="skip-link">
          {ui.skipLink}
        </a>
        <JsonLd data={siteGraph()} />
        <SiteHeaderEs />
        <main id="main" className="flex-1" tabIndex={-1}>
          {children}
        </main>
        <SiteFooterEs />
        <MobileCallBarEs />
        <ConsentBanner analytics={onVercel} lang="es" />
      </body>
    </html>
  );
}
