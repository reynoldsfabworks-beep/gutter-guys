import Link from "next/link";
import { AccionesEs } from "@/components/es/ButtonsEs";
import { EnglishOnly } from "@/components/es/EnglishOnly";
import { PageIntro } from "@/components/layout/PageIntro";
import { eyebrowEs, paginasEs } from "@/content/es/pages";
import { ui } from "@/content/es/ui";
import { pageMetadata } from "@/lib/seo";

const copy = paginasEs.cotizacionEnviada;

// Confirmation for Spanish quote requests sent without JavaScript. Not for search results.
export const metadata = pageMetadata({ ...copy, lang: "es", noindex: true });

export default function CotizacionEnviadaPage() {
  return (
    <PageIntro
      heading={copy.heading}
      answer={copy.answer}
      eyebrow={eyebrowEs}
      home={{ name: ui.breadcrumbHome, path: "/es" }}
      note={<EnglishOnly />}
    >
      <AccionesEs location="cotizacion-enviada" book={false} />
      <Link
        href="/es/servicios"
        className="inline-flex min-h-12 items-center rounded-lg border-2 border-white px-5 font-semibold text-white no-underline hover:bg-white hover:text-navy"
      >
        Ver nuestros servicios
      </Link>
    </PageIntro>
  );
}
