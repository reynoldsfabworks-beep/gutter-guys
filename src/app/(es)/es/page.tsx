import Link from "next/link";
import { business } from "@config/business";
import { counties } from "@config/areas";
import { homePageServices } from "@config/services";
import { AccionesEs } from "@/components/es/ButtonsEs";
import { EnglishOnly } from "@/components/es/EnglishOnly";
import { ServiceCardsEs } from "@/components/es/ServiceCardsEs";
import { CtaBand } from "@/components/layout/CtaBand";
import { Section } from "@/components/layout/Section";
import { Keep } from "@/components/ui/Keep";
import { CheckIcon } from "@/components/ui/icons";
import {
  condado,
  cotizacionGratis,
  paginasEs,
  pasosEs,
} from "@/content/es/pages";
import { jobsOnline } from "@/lib/cta";
import { isAlwaysOpen } from "@/lib/hours";
import { pageMetadata } from "@/lib/seo";

const copy = paginasEs.inicio;

export const metadata = pageMetadata({
  ...copy,
  absoluteTitle: true,
  lang: "es",
});

/** The Spanish home page: what we do, prices, how it works, where, and how to reach us. */
export default function InicioPage() {
  const core = counties
    .filter((c) => c.tier === "core")
    .map((c) => condado(c.name));
  // Promises in Spanish, from config/business.ts, only when the English one is on.
  const guarantee = business.guarantee ? business.es.guarantee : undefined;
  const insurance = business.insurance ? business.es.insurance : undefined;
  return (
    <>
      <section
        aria-labelledby="hero-heading"
        className="surface-dark relative overflow-hidden bg-navy text-white"
      >
        <div className="mx-auto max-w-6xl px-4 pt-10 pb-14 sm:px-6 sm:pt-16 sm:pb-20">
          <h1
            id="hero-heading"
            className="max-w-4xl text-[2.4rem] leading-[1.05] sm:text-6xl"
          >
            <span className="text-sky">
              <Keep>{business.name}</Keep>,
            </span>{" "}
            {copy.heading}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white sm:text-xl">
            {copy.answer}
          </p>
          <EnglishOnly detail className="mt-6" />
          <div className="mt-7 flex flex-wrap gap-3">
            <AccionesEs location="hero" />
          </div>
        </div>
      </section>

      <Section
        id="servicios"
        heading="¿Qué hacemos?"
        intro="Los mismos precios que en nuestro sitio en inglés. Vea el suyo antes de reservar."
      >
        <ServiceCardsEs only={homePageServices} />
        <p className="mt-8 text-lg">
          <Link href="/es/servicios" className="font-semibold underline">
            Ver todos los servicios
          </Link>
        </p>
      </Section>

      {jobsOnline() ? (
        <Section id="como-funciona" heading="¿Cómo funciona?" tone="off-white">
          <ol className="grid gap-6 md:grid-cols-3">
            {pasosEs.map((p, i) => (
              <li key={p.title} className="rounded-card bg-white p-6">
                <span className="grid size-10 place-items-center rounded-full bg-navy font-display text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-xl">{p.title}</h3>
                <p className="mt-2 text-steel">{p.body}</p>
              </li>
            ))}
          </ol>
        </Section>
      ) : null}

      <Section id="por-que" heading="¿Por qué elegirnos?">
        <ul className="grid max-w-3xl gap-4 text-lg">
          {guarantee ? (
            <li className="flex gap-3">
              <CheckIcon className="mt-1 size-6 shrink-0 text-navy" />
              <span>
                <strong>{guarantee.short}.</strong> {guarantee.detail}
              </span>
            </li>
          ) : null}
          {insurance ? (
            <li className="flex gap-3">
              <CheckIcon className="mt-1 size-6 shrink-0 text-navy" />
              <span>{insurance.detail}</span>
            </li>
          ) : null}
          {business.freeQuotes ? (
            <li className="flex gap-3">
              <CheckIcon className="mt-1 size-6 shrink-0 text-navy" />
              <span>{cotizacionGratis}</span>
            </li>
          ) : null}
          {isAlwaysOpen(business.hours) ? (
            <li className="flex gap-3">
              <CheckIcon className="mt-1 size-6 shrink-0 text-navy" />
              <span>
                Abierto las 24 horas, los 7 días. Llame o mande un texto a
                cualquier hora.
              </span>
            </li>
          ) : null}
        </ul>
      </Section>

      <Section id="donde" heading="¿Dónde trabajamos?" tone="off-white">
        <p className="max-w-3xl text-lg">
          Tenemos base en {business.baseCity}, {business.state}, y vamos a su
          casa en todo el Área de la Bahía de San Francisco: {core.join(", ")}.
          También trabajamos en ciudades a unas 2½ horas en auto de{" "}
          {business.baseCity}. No tenemos oficina ni tienda para visitar.
        </p>
        <p className="mt-4 text-lg">
          <Link
            href="/service-areas"
            hrefLang="en"
            className="font-semibold underline"
          >
            Ver todas las ciudades (en inglés)
          </Link>
        </p>
      </Section>

      <CtaBand
        location="es-home-cta"
        heading="Pida su precio hoy"
        body="Vea su precio en línea, o llámenos o mándenos un texto. Atendemos en inglés."
        actions={<AccionesEs location="home-cta" />}
      />
    </>
  );
}
