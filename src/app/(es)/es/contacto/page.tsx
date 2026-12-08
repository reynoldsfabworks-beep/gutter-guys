import { business } from "@config/business";
import { AccionesEs, BookButtonEs } from "@/components/es/ButtonsEs";
import { EnglishOnly } from "@/components/es/EnglishOnly";
import { PageIntro } from "@/components/layout/PageIntro";
import { Section } from "@/components/layout/Section";
import { CallLink } from "@/components/ui/CallLink";
import { Keep } from "@/components/ui/Keep";
import { TextLink } from "@/components/ui/TextLink";
import { ClockIcon, MapIcon, PhoneIcon } from "@/components/ui/icons";
import { eyebrowEs, paginasEs } from "@/content/es/pages";
import { ui } from "@/content/es/ui";
import { ctaEs } from "@/lib/ctaEs";
import { isAlwaysOpen } from "@/lib/hours";
import { pageMetadata } from "@/lib/seo";

const copy = paginasEs.contacto;

export const metadata = pageMetadata({ ...copy, lang: "es" });

/** How to reach us, in Spanish, with the plain note that we speak English. */
export default function ContactoPage() {
  const quote = ctaEs("handyman");
  return (
    <>
      <PageIntro
        heading={copy.heading}
        answer={copy.answer}
        eyebrow={eyebrowEs}
        trail={[{ name: copy.title, path: copy.path }]}
        home={{ name: ui.breadcrumbHome, path: "/es" }}
        note={<EnglishOnly detail />}
      >
        <AccionesEs location="contacto-intro" />
      </PageIntro>

      <Section id="datos" heading="¿Cómo nos encuentra?">
        <div className="grid gap-6 md:grid-cols-2">
          <address className="grid gap-5 rounded-card bg-off-white p-6 not-italic">
            <p className="font-display text-xl">
              <Keep>{business.name}</Keep>
            </p>
            {business.legalName ? (
              <p>
                <span className="block font-semibold">Nombre legal</span>
                <Keep>{business.legalName}</Keep>, que opera como{" "}
                <Keep>{business.name}</Keep>
              </p>
            ) : null}
            <p className="flex items-start gap-3">
              <PhoneIcon className="mt-1 size-5 shrink-0" />
              <span>
                <span className="block font-semibold">
                  {business.phone.texts ? "Llame o mande un texto" : "Teléfono"}
                </span>
                <CallLink
                  location="es-contacto-details"
                  className="font-display text-2xl text-navy underline decoration-sky decoration-4 underline-offset-4"
                >
                  <Keep>{business.phone.display}</Keep>
                </CallLink>
                {business.phone.texts ? (
                  <TextLink
                    location="es-contacto-details-text"
                    body={ui.textBody}
                    className="mt-1 block font-semibold underline"
                  >
                    {ui.textUs}
                  </TextLink>
                ) : null}
              </span>
            </p>
            {business.email ? (
              <p>
                <span className="block font-semibold">Correo</span>
                <a
                  href={`mailto:${business.email}`}
                  className="text-lg underline"
                >
                  <Keep>{business.email}</Keep>
                </a>
              </p>
            ) : null}
            {isAlwaysOpen(business.hours) ? (
              <p className="flex items-start gap-3">
                <ClockIcon className="mt-1 size-5 shrink-0" />
                <span>
                  <span className="block font-semibold">Horario</span>
                  {ui.footer.hours}
                </span>
              </p>
            ) : null}
            <p className="flex items-start gap-3">
              <MapIcon className="mt-1 size-5 shrink-0" />
              <span>
                <span className="block font-semibold">Dónde trabajamos</span>
                {ui.footer.based} No tenemos oficina ni tienda para visitar.
              </span>
            </p>
          </address>
          <div className="surface-dark rounded-card bg-navy p-6 text-white">
            <h3 className="text-2xl">¿Prefiere escribir?</h3>
            <p className="mt-3 text-steel-light">
              Mande el formulario con su ciudad, el trabajo que necesita y unas
              fotos si las tiene
              {business.email ? (
                <>
                  , o escriba a <Keep>{business.email}</Keep>
                </>
              ) : null}
              . Le respondemos con un precio, en inglés.
            </p>
            {business.phone.texts ? (
              <p className="mt-3 text-steel-light">{ui.textBodyNote}</p>
            ) : null}
            <div className="mt-6">
              <BookButtonEs href={quote.href} english={quote.english}>
                Abrir el formulario
              </BookButtonEs>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
