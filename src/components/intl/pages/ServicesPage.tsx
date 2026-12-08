import { enabledServices, handyman } from "@config/services";
import { Actions } from "@/components/intl/Buttons";
import { EnglishOnly } from "@/components/intl/EnglishOnly";
import { ServiceCards } from "@/components/intl/ServiceCards";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageIntro } from "@/components/layout/PageIntro";
import { Section } from "@/components/layout/Section";
import type { Translation } from "@/content/i18n";
import { pathFor } from "@/lib/i18n";

const groups = [
  "gutters",
  "home",
  "concrete",
  "yard",
  "lighting",
  "repairs",
] as const;

/** Every service, in the page's language, grouped like the English services page. */
export function ServicesPage({ t }: { t: Translation }) {
  const copy = t.pages.services;
  const tones = ["white", "off-white"] as const;
  return (
    <>
      <PageIntro
        heading={copy.heading}
        answer={copy.answer}
        eyebrow={t.eyebrow}
        trail={[{ name: copy.title, path: pathFor(t.lang, "services") }]}
        home={{ name: t.ui.breadcrumbHome, path: pathFor(t.lang, "home") }}
        note={<EnglishOnly t={t} />}
      >
        <Actions t={t} location="services-intro" />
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
            id={`group-${g}`}
            heading={t.groups[g]}
            tone={tones[i % 2]}
          >
            <ServiceCards t={t} only={slugs} withHandyman={g === "repairs"} />
          </Section>
        ))}
      <CtaBand
        location={`${t.lang}-services-cta`}
        heading={t.servicesPage.ctaHeading}
        body={t.servicesPage.ctaBody}
        actions={<Actions t={t} location="services-cta" />}
      />
    </>
  );
}
