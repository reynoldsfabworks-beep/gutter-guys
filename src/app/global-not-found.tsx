import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileCallBar } from "@/components/layout/MobileCallBar";
import { NotFoundContent } from "@/components/layout/NotFoundContent";
import { fontClasses } from "@/lib/fonts";
import { siteUrl } from "@/lib/site";
import { titleSuffix } from "@/lib/seo";
import "./globals.css";

/**
 * The 404 page for any address that matches no page. The site has two root
 * layouts, English in (site) and Spanish in (es), so this one brings its own
 * <html> and the English header and footer.
 */
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { absolute: `Page not found${titleSuffix}` },
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  return (
    <html lang="en-US" className={fontClasses}>
      <body className="flex min-h-dvh flex-col pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-0">
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1" tabIndex={-1}>
          <NotFoundContent />
        </main>
        <SiteFooter />
        <MobileCallBar />
      </body>
    </html>
  );
}
