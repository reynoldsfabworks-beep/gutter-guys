import Link from "next/link";
import { business } from "@config/business";
import { AccionesEs } from "@/components/es/ButtonsEs";
import { EnglishOnly } from "@/components/es/EnglishOnly";
import { PageIntro } from "@/components/layout/PageIntro";
import { QuoteForm } from "@/components/tools/QuoteForm";
import { CallLink } from "@/components/ui/CallLink";
import { Keep } from "@/components/ui/Keep";
import { CameraIcon, CheckIcon, PhoneIcon } from "@/components/ui/icons";
import { eyebrowEs, paginasEs } from "@/content/es/pages";
import { quoteFormEs } from "@/content/es/quoteForm";
import { ui } from "@/content/es/ui";
import { jobsOnline } from "@/lib/cta";
import { pageMetadata } from "@/lib/seo";

const copy = paginasEs.cotizacion;

export const metadata = pageMetadata({ ...copy, lang: "es" });

const consejos = [
  "Con la ciudad o el código postal basta para darle un precio. La dirección se la pedimos solo al reservar.",
  "Las fotos desde el suelo ayudan: las canaletas, lo que esté caído y los árboles sobre el techo.",
  "Díganos cuántos pisos tiene la casa y si es difícil llegar a alguna parte.",
  "Para un arreglo, cuente qué hay que arreglar y agregue una foto si puede.",
];

/** The photo quote form in Spanish. Replies come in English. */
export default function CotizacionPage() {
  const online = jobsOnline();
  return (
    <>
      <PageIntro
        heading={copy.heading}
        answer={copy.answer}
        eyebrow={eyebrowEs}
        trail={[{ name: copy.title, path: copy.path }]}
        home={{ name: ui.breadcrumbHome, path: "/es" }}
        note={<EnglishOnly />}
      >
        <AccionesEs location="cotizacion-intro" book={false} />
      </PageIntro>
      <div className="bg-off-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.6fr_1fr]">
          <QuoteForm source="es-quote-page" words={quoteFormEs} />
          <aside
            aria-labelledby="consejos"
            className="grid content-start gap-6"
          >
            {online ? (
              <div className="rounded-card bg-white p-6 ring-1 ring-line">
                <h2 className="text-xl">¿Quiere el precio ya?</h2>
                <p className="mt-3">
                  Muchos trabajos, como la limpieza de canaletas y de ventanas,
                  tienen precio fijo.{" "}
                  <Link
                    href="/book"
                    hrefLang="en"
                    className="font-semibold underline"
                  >
                    Vea su precio y reserve
                  </Link>{" "}
                  {ui.inEnglish}.
                </p>
              </div>
            ) : null}
            <div className="rounded-card bg-white p-6 ring-1 ring-line">
              <h2 id="consejos" className="text-xl">
                Consejos para un precio exacto
              </h2>
              <ul className="mt-4 grid gap-3">
                {consejos.map((t, i) => (
                  <li key={t} className="flex gap-3">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-sky">
                      {i === 1 ? (
                        <CameraIcon className="size-4" />
                      ) : (
                        <CheckIcon className="size-4" />
                      )}
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="surface-dark rounded-card bg-navy p-6 text-white">
              <p className="flex items-center gap-2 font-display text-xl">
                <PhoneIcon className="size-5" /> ¿Prefiere hablar?
              </p>
              <p className="mt-2 text-steel-light">
                {business.phone.texts ? "Llame o mande un texto a" : "Llame a"}{" "}
                <Keep>{business.name}</Keep> y le damos un precio por teléfono,
                en inglés.
              </p>
              <div className="mt-4">
                <CallLink
                  location="es-cotizacion-aside"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-sky px-5 py-3 font-semibold text-navy no-underline hover:bg-sky-deep"
                >
                  <PhoneIcon className="size-5" />
                  <span>
                    {ui.callUs} <Keep>{business.phone.display}</Keep>
                  </span>
                </CallLink>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
