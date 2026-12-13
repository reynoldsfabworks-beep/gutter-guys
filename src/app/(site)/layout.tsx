import type { Metadata, Viewport } from "next";
import { business } from "@config/business";
import { pages } from "@/content/pages";
import { siteGraph } from "@/lib/schema";
import { siteUrl } from "@/lib/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileCallBar } from "@/components/layout/MobileCallBar";
import { PromoBanner } from "@/components/layout/PromoBanner";
import { FestiveMark } from "@/components/festive/FestiveMark";
import { ConsentBanner } from "@/components/consent/ConsentBanner";
import { fontClasses } from "@/lib/fonts";
import "../globals.css";

// Every public page is fully prerendered, so its whole text is in the initial HTML.
export const ensureStatic = "navigation";

/** Vercel sets VERCEL=1 during its builds; the analytics scripts only exist there, and load only after consent. */
const onVercel = process.env.VERCEL === "1";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: pages.home.title,
  description: pages.home.description,
  applicationName: business.name,
  formatDetection: { telephone: false },
  // Search Console / Bing verification: set these env vars in Vercel, no code change needed.
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION
      ? { google: process.env.GOOGLE_SITE_VERIFICATION }
      : {}),
    ...(process.env.BING_SITE_VERIFICATION
      ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } }
      : {}),
  },
};

export const viewport: Viewport = {
  themeColor: "#102A48",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-US" className={fontClasses}>
      <body className="flex min-h-dvh flex-col pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-0">
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <JsonLd data={siteGraph()} />
        <FestiveMark />
        <PromoBanner />
        <SiteHeader />
        <main id="main" className="flex-1" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <MobileCallBar />
        <ConsentBanner analytics={onVercel} />
      </body>
    </html>
  );
}
