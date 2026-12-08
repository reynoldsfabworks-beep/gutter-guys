import Link from "next/link";
import { business } from "@config/business";
import { counties } from "@config/areas";
import { homePageServices } from "@config/services";
import { Actions } from "@/components/intl/Buttons";
import { EnglishOnly } from "@/components/intl/EnglishOnly";
import { joinSentences, stop } from "@/components/intl/meta";
import { ServiceCards } from "@/components/intl/ServiceCards";
import { CtaBand } from "@/components/layout/CtaBand";
import { Section } from "@/components/layout/Section";
import { Keep } from "@/components/ui/Keep";
import { CheckIcon } from "@/components/ui/icons";
import { fill, type Translation } from "@/content/i18n";
import { jobsOnline } from "@/lib/cta";
import { isAlwaysOpen } from "@/lib/hours";
import { pathFor } from "@/lib/i18n";

/** A translated home page: what we do, prices, how it works, where, and how to reach us. */
export function HomePage({ t }: { t: Translation }) {
  const copy = t.pages.home;
  const core = counties
    .filter((c) => c.tier === "core")
    .map((c) => t.county(c.name));
  const local = business.local[t.lang];
  // Promises in this language, from config/business.ts, only when the English one is on.
  const guarantee = business.guarantee ? local.guarantee : undefined;
  const insurance = business.insurance ? local.insurance : undefined;
  const radius = business.travelRadius ? local.travelRadius : undefined;
  const hours = (business.booking?.arrivalWindowMinutes ?? 120) / 60;
  const check = <CheckIcon className="mt-1 size-6 shrink-0 text-navy" />;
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
              <Keep>{business.name}</Keep>
              {t.lang === "zh" ? "：" : t.lang === "ar" ? "،" : ","}
            </span>
            {/* Chinese puts no space after its colon; Arabic has its own comma. */}
            {t.lang === "zh" ? "" : " "}
            {copy.heading}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white sm:text-xl">
            {copy.answer}
          </p>
          <EnglishOnly t={t} detail className="mt-6" />
          <div className="mt-7 flex flex-wrap gap-3">
            <Actions t={t} location="hero" />
          </div>
        </div>
      </section>

      <Section
        id="services"
        heading={t.home.servicesHeading}
        intro={t.home.servicesIntro}
      >
        <ServiceCards t={t} only={homePageServices} />
        <p className="mt-8 text-lg">
          <Link
            href={pathFor(t.lang, "services")}
            className="font-semibold underline"
          >
            {t.home.allServices}
          </Link>
        </p>
      </Section>

      {jobsOnline() ? (
        <Section id="how" heading={t.home.howHeading} tone="off-white">
          <ol className="grid gap-6 md:grid-cols-3">
            {t.home.steps.map((p, i) => (
              <li key={p.title} className="rounded-card bg-white p-6">
                <span className="grid size-10 place-items-center rounded-full bg-navy font-display text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-xl">{p.title}</h3>
                <p className="mt-2 text-steel">{fill(p.body, { hours })}</p>
              </li>
            ))}
          </ol>
        </Section>
      ) : null}

      <Section id="why" heading={t.home.whyHeading}>
        <ul className="grid max-w-3xl gap-4 text-lg">
          {guarantee ? (
            <li className="flex gap-3">
              {check}
              <span>
                <strong>
                  {guarantee.short}
                  {stop(t)}
                </strong>{" "}
                {guarantee.detail}
              </span>
            </li>
          ) : null}
          {insurance ? (
            <li className="flex gap-3">
              {check}
              <span>{insurance.detail}</span>
            </li>
          ) : null}
          {business.freeQuotes ? (
            <li className="flex gap-3">
              {check}
              <span>{t.home.freeQuotes}</span>
            </li>
          ) : null}
          {isAlwaysOpen(business.hours) ? (
            <li className="flex gap-3">
              {check}
              <span>{t.home.alwaysOpen}</span>
            </li>
          ) : null}
        </ul>
      </Section>

      <Section id="where" heading={t.home.whereHeading} tone="off-white">
        <p className="max-w-3xl text-lg">
          {joinSentences(t, [
            fill(t.home.where, {
              city: business.baseCity,
              state: business.state,
              counties: core.join(t.lang === "zh" ? "、" : ", "),
            }),
            radius ? fill(t.home.whereRadius, { radius }) : "",
            t.home.noOffice,
          ])}
        </p>
        <p className="mt-4 text-lg">
          <Link
            href="/service-areas"
            hrefLang="en"
            className="font-semibold underline"
          >
            {t.home.allCities} {t.ui.inEnglish}
          </Link>
        </p>
      </Section>

      <CtaBand
        location={`${t.lang}-home-cta`}
        heading={t.home.ctaHeading}
        body={t.home.ctaBody}
        actions={<Actions t={t} location="home-cta" />}
      />
    </>
  );
}
