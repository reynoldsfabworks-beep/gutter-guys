import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { business } from "@config/business";
import { ConsentBanner } from "@/components/consent/ConsentBanner";
import { FestiveMark } from "@/components/festive/FestiveMark";
import { PromoBanner } from "@/components/layout/PromoBanner";
import { JsonLd } from "@/components/seo/JsonLd";
import type { Translation } from "@/content/i18n";
import { siteGraph } from "@/lib/schema";
import { siteUrl } from "@/lib/site";
import { MobileCallBar } from "./MobileCallBar";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

/** Vercel sets VERCEL=1 during its builds; the analytics scripts only exist there, and load only after consent. */
const onVercel = process.env.VERCEL === "1";

/** Defaults for a language's root layout. */
export const intlLayoutMetadata = (t: Translation): Metadata => ({
  metadataBase: new URL(siteUrl),
  title: t.pages.home.title,
  description: t.pages.home.description,
  applicationName: business.name,
  formatDetection: { telephone: false },
});

export const intlViewport: Viewport = { themeColor: "#102A48" };

/**
 * Everything inside <body> on a translated page: skip link, header, the
 * page, footer, phone bar and the analytics choice panel, all in the
 * page's language. Each language's root layout (app/(es)/layout.tsx and
 * the others) wraps it in <html lang> and <body>.
 */
export function IntlBody({
  t,
  children,
}: {
  t: Translation;
  children: ReactNode;
}) {
  return (
    <>
      <a href="#main" className="skip-link">
        {t.ui.skipLink}
      </a>
      <JsonLd data={siteGraph()} />
      <FestiveMark />
      <PromoBanner lang={t.lang} />
      <SiteHeader t={t} />
      <main id="main" className="flex-1" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter t={t} />
      <MobileCallBar t={t} />
      <ConsentBanner analytics={onVercel} words={t.consent} />
    </>
  );
}

/** The <body> classes shared with the English layout. */
export const bodyClass =
  "flex min-h-dvh flex-col pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-0";
