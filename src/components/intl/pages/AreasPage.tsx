import { Fragment } from "react";
import Link from "next/link";
import { counties } from "@config/areas";
import { business } from "@config/business";
import { Actions } from "@/components/intl/Buttons";
import { EnglishOnly } from "@/components/intl/EnglishOnly";
import { listSeparator } from "@/components/intl/meta";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageIntro } from "@/components/layout/PageIntro";
import { Section } from "@/components/layout/Section";
import { Fill } from "@/components/ui/Fill";
import { Keep } from "@/components/ui/Keep";
import type { Translation } from "@/content/i18n";
import { countyPath } from "@/lib/areas";
import { pathFor } from "@/lib/i18n";

/**
 * A translated service areas page: every county and city, linking to the
 * English county and city pages. City names stay as they are spelled.
 */
export function AreasPage({ t }: { t: Translation }) {
  const copy = t.pages.areas;
  const w = t.areas;
  const radius = business.travelRadius
    ? business.local[t.lang].travelRadius
    : undefined;
  const groups = [
    {
      id: "core",
      title: w.core,
      items: counties.filter((c) => c.tier === "core"),
    },
    {
      id: "nearby",
      title: w.nearby,
      items: counties.filter((c) => c.tier === "nearby"),
    },
  ].filter((g) => g.items.length > 0);
  return (
    <>
      <PageIntro
        heading={copy.heading}
        answer={copy.answer}
        eyebrow={t.eyebrow}
        trail={[{ name: copy.title, path: pathFor(t.lang, "areas") }]}
        home={{ name: t.ui.breadcrumbHome, path: pathFor(t.lang, "home") }}
        note={<EnglishOnly t={t} />}
      >
        <Actions t={t} location="areas-intro" />
      </PageIntro>

      <Section
        id="find"
        heading={w.findHeading}
        intro={w.findIntro}
        tone="off-white"
      >
        <div className="grid gap-10">
          {groups.map((g) => (
            <div key={g.id}>
              <h3 className="text-xl">{g.title}</h3>
              <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {g.items.map((county) => (
                  <li
                    key={county.slug}
                    className="rounded-card bg-white p-5 ring-1 ring-line"
                  >
                    <Link
                      href={countyPath(county)}
                      hrefLang="en"
                      className="font-display text-lg text-navy underline decoration-sky decoration-4 underline-offset-4 hover:decoration-navy"
                    >
                      {t.county(county.name)}
                    </Link>
                    {county.cities.length > 0 ? (
                      <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
                        {county.cities.map((city) => (
                          <li key={city.slug}>
                            <Link
                              href={`${countyPath(county)}/${city.slug}`}
                              hrefLang="en"
                              className="text-steel underline-offset-4 hover:text-navy hover:underline"
                            >
                              <Keep>{city.name}</Keep>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="not-listed" heading={w.notListedHeading}>
        <p className="max-w-2xl text-lg">
          {w.notListed}
          {radius && business.alsoServes?.length ? (
            <>
              {t.lang === "zh" ? "" : " "}
              <Fill
                text={w.radius}
                radius={radius}
                cities={(business.alsoServes ?? []).map((city, i) => (
                  // Each name kept apart, so a list of English names reads
                  // in order inside Arabic.
                  <Fragment key={city}>
                    {i > 0 ? listSeparator(t) : null}
                    <Keep>{city}</Keep>
                  </Fragment>
                ))}
              />
            </>
          ) : null}
          {t.lang === "zh" ? "" : " "}
          {w.notSure}
        </p>
      </Section>

      <CtaBand
        location={`${t.lang}-areas-cta`}
        heading={t.home.ctaHeading}
        body={t.home.ctaBody}
        actions={<Actions t={t} location="areas-cta" />}
      />
    </>
  );
}
