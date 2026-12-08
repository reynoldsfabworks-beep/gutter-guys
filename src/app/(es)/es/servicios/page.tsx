import { enabledServices, handyman } from "@config/services";
import { AccionesEs } from "@/components/es/ButtonsEs";
import { EnglishOnly } from "@/components/es/EnglishOnly";
import { ServiceCardsEs } from "@/components/es/ServiceCardsEs";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageIntro } from "@/components/layout/PageIntro";
import { Section } from "@/components/layout/Section";
import { eyebrowEs, paginasEs } from "@/content/es/pages";
import { gruposEs } from "@/content/es/services";
import { ui } from "@/content/es/ui";
import { pageMetadata } from "@/lib/seo";

const copy = paginasEs.servicios;

export const metadata = pageMetadata({ ...copy, lang: "es" });

const groups = [
  "gutters",
  "home",
  "concrete",
  "yard",
  "lighting",
  "repairs",
] as const;

/** Every service, in Spanish, grouped like the English services page. */
export default function ServiciosPage() {
  const tones = ["white", "off-white"] as const;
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
        <AccionesEs location="servicios-intro" />
      </PageIntro>
      {groups
        .map((g) => ({
          g,
          slugs: enabledServices
            .filter((s) => s.group === g)
            .map((s) => s.slug),
        }))
        .filter(
          ({ g, slugs }) =>
            slugs.length > 0 || (g === "repairs" && handyman.enabled),
        )
        .map(({ g, slugs }, i) => (
          <Section
            key={g}
            id={`grupo-${g}`}
            heading={gruposEs[g]}
            tone={tones[i % 2]}
          >
            <ServiceCardsEs only={slugs} withHandyman={g === "repairs"} />
          </Section>
        ))}
      <CtaBand
        location="es-servicios-cta"
        heading="Pida su precio hoy"
        body="Vea su precio en línea, o llámenos o mándenos un texto. Atendemos en inglés."
        actions={<AccionesEs location="servicios-cta" />}
      />
    </>
  );
}
