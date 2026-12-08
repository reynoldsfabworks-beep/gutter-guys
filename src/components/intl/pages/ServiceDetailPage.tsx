import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { business } from "@config/business";
import { languages } from "@config/languages";
import { enabledServices, getService } from "@config/services";
import { Actions } from "@/components/intl/Buttons";
import { EnglishOnly } from "@/components/intl/EnglishOnly";
import { ServiceCards } from "@/components/intl/ServiceCards";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageIntro } from "@/components/layout/PageIntro";
import { Section } from "@/components/layout/Section";
import { Fill } from "@/components/ui/Fill";
import { Keep } from "@/components/ui/Keep";
import { ArrowIcon, CheckIcon } from "@/components/ui/icons";
import { fill, type Translation } from "@/content/i18n";
import { jobsOnline } from "@/lib/cta";
import { bookLink } from "@/lib/ctaIntl";
import { formatMoney, guardStartingPrice, pricesVisible } from "@/lib/format";
import { pathFor, servicePath } from "@/lib/i18n";
import { translatedServiceSlugs } from "@/lib/intlServices";
import { dollars, fromPrice, offersFor } from "@/lib/jobPrice";
import { pageMetadata } from "@/lib/seo";
import { quotedMinimum } from "@/lib/startingPrice";

/** Keeps the build valid if every service is switched off. */
const PLACEHOLDER = "__none__";

/** For each language's generateStaticParams. */
export function serviceDetailParams(t: Translation) {
  const slugs = translatedServiceSlugs(t).map((slug) => ({ slug }));
  return slugs.length > 0 ? slugs : [{ slug: PLACEHOLDER }];
}

function load(t: Translation, slug: string) {
  const service = getService(slug);
  if (!service || !translatedServiceSlugs(t).includes(slug)) return null;
  return {
    service,
    words: t.services[slug],
    detail: t.serviceDetails[slug],
  };
}

/** Title, description, canonical address and noindex for a service page. */
export function serviceDetailMetadata(t: Translation, slug: string): Metadata {
  const data = load(t, slug);
  if (!data) return {};
  const d = t.serviceDetail;
  return pageMetadata({
    title: fill(d.title, { name: data.words.name }),
    description: fill(d.description, {
      name: data.words.name,
      summary: data.words.summary,
    }),
    path: servicePath(t.lang, slug),
    lang: t.lang,
  });
}

type Row = {
  name: string;
  price: ReactNode;
  note?: ReactNode;
  href: string;
  /** The link opens an English page. */
  english: boolean;
  cta: string;
};

/**
 * The price lines for a service, like the English page's price box: each
 * bookable job, a gutter add-on, guards, or a job priced after seeing it.
 * Every number comes from config. Empty when prices are hidden.
 */
function priceRows(t: Translation, slug: string): Row[] {
  if (!pricesVisible()) return [];
  const w = t.pricing;
  const d = t.serviceDetail;
  const name = t.services[slug].name;
  const online = jobsOnline();
  const quote = languages[t.lang].quoteForm
    ? {
        href: `${pathFor(t.lang, "quote")}?service=${slug}`,
        english: false,
      }
    : { href: `/quote?service=${slug}`, english: true };
  // The language's own booking form, or the English one (config/languages.ts).
  const book = (offer: string) =>
    online
      ? { ...bookLink(t, `?offer=${offer}`), cta: t.ui.seeMyPrice }
      : { ...quote, cta: t.ui.getQuote };
  const from = (n: number) => (
    <>
      {t.ui.from} <Keep>{dollars(n)}</Keep>
    </>
  );

  const rows: Row[] = offersFor(slug)
    .filter((o) => !o.quiet && t.offers[o.id])
    .map((o) => ({
      name: t.offers[o.id].name,
      price: from(fromPrice(o)),
      note: t.offers[o.id].blurb,
      ...book(o.id),
    }));
  const addOn = business.pricing.addOns[slug];
  if (addOn)
    rows.push({
      name,
      price: (
        <Fill
          text={addOn.unit === "downspout" ? d.perDownspout : d.perHome}
          price={<Keep>{formatMoney(addOn.price)}</Keep>}
        />
      ),
      note: d.addOnNote,
      ...book("gutter-cleaning"),
    });
  const guards =
    slug === "gutter-guard-installation" ? guardStartingPrice() : null;
  if (guards !== null)
    rows.push({
      name,
      price: from(guards),
      note: w.guardsHow,
      ...quote,
      cta: t.ui.sendPhotos,
    });
  if (business.pricing.quotedOnSite.includes(slug)) {
    const min = quotedMinimum(slug);
    rows.push({
      name,
      price: min !== null ? from(min) : t.ui.quoted,
      note:
        min !== null ? (
          <Fill text={w.quotedMinHow} min={<Keep>{formatMoney(min)}</Keep>} />
        ) : (
          w.quotedHow
        ),
      ...quote,
      cta: t.ui.sendPhotos,
    });
  }
  return rows;
}

/** Services shown under a service page: others of the same kind. */
function relatedServices(slug: string, group: string): string[] {
  const kinds = [
    ["gutters"],
    ["home", "concrete", "yard"],
    ["lighting", "repairs"],
  ];
  const kind = kinds.find((k) => k.includes(group)) ?? [group];
  return enabledServices
    .filter((s) => kind.includes(s.group) && s.slug !== slug)
    .map((s) => s.slug)
    .slice(0, 6);
}

/**
 * One service's page in the page's language: what it is, what it includes
 * and its price, with a link to the longer English page (steps, questions
 * and answers, photos).
 */
export function ServiceDetailPage({
  t,
  slug,
}: {
  t: Translation;
  slug: string;
}) {
  const data = load(t, slug);
  if (!data) notFound();
  const { service, words, detail } = data;
  const d = t.serviceDetail;
  const rows = priceRows(t, slug);
  const related = relatedServices(slug, service.group);
  const servicesPath = pathFor(t.lang, "services");

  return (
    <>
      <PageIntro
        heading={words.name}
        answer={detail.answer}
        eyebrow={t.eyebrow}
        trail={[
          { name: t.pages.services.title, path: servicesPath },
          { name: words.name, path: servicePath(t.lang, slug) },
        ]}
        home={{ name: t.ui.breadcrumbHome, path: pathFor(t.lang, "home") }}
        note={<EnglishOnly t={t} />}
      >
        <Actions t={t} location={`service-${slug}`} service={slug} />
      </PageIntro>

      <Section id="includes" heading={d.includesHeading}>
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <ul className="grid content-start gap-3">
            {detail.includes.map((item) => (
              <li key={item} className="flex gap-3 text-lg">
                <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-sky">
                  <CheckIcon className="size-4" />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <div className="grid content-start gap-6">
            {rows.length > 0 ? (
              <div className="rounded-card border-2 border-navy bg-white p-6">
                <h3 className="text-xl">{d.priceHeading}</h3>
                <ul className="mt-4 grid gap-4">
                  {rows.map((r) => (
                    <li key={r.name + r.href}>
                      <p className="flex flex-wrap items-baseline justify-between gap-x-4">
                        <span className="font-semibold">{r.name}</span>
                        <span className="font-display text-xl text-navy">
                          {r.price}
                        </span>
                      </p>
                      {r.note ? (
                        <p className="mt-1 text-muted">{r.note}</p>
                      ) : null}
                      <p className="mt-1">
                        <Link
                          href={r.href}
                          hrefLang={r.english ? "en" : undefined}
                          className="inline-flex min-h-11 items-center font-semibold underline"
                        >
                          {r.cta}
                          <span className="sr-only">
                            : {r.name.toLowerCase()}
                          </span>
                          {r.english ? (
                            <span className="font-normal">
                              &nbsp;{t.ui.inEnglish}
                            </span>
                          ) : null}
                        </Link>
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {detail.excludes && detail.excludes.length > 0 ? (
              <div className="rounded-card bg-off-white p-6">
                <h3 className="text-xl">{d.excludesHeading}</h3>
                <ul className="mt-3 grid list-disc gap-2 ps-5 text-lg marker:text-navy">
                  {detail.excludes.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </Section>

      <Section id="in-english" heading={d.englishHeading} tone="off-white">
        <p className="max-w-2xl text-lg">{d.englishBody}</p>
        <p className="mt-5">
          <Link
            href={`/services/${slug}`}
            hrefLang="en"
            className="inline-flex min-h-11 items-center gap-1 font-semibold text-navy underline"
          >
            {d.englishLink}
            <span className="font-normal">&nbsp;{t.ui.inEnglish}</span>
            <ArrowIcon className="size-4" />
          </Link>
        </p>
      </Section>

      {related.length > 0 ? (
        <Section id="related" heading={d.relatedHeading}>
          <ServiceCards
            t={t}
            only={related}
            withHandyman={service.group === "repairs"}
          />
          <p className="mt-8">
            <Link
              href={servicesPath}
              className="inline-flex min-h-11 items-center gap-1 text-lg font-semibold text-navy underline"
            >
              {t.home.allServices}
              <ArrowIcon className="size-4" />
            </Link>
          </p>
        </Section>
      ) : null}

      <CtaBand
        location={`${t.lang}-service-${slug}-cta`}
        heading={t.servicesPage.ctaHeading}
        body={t.servicesPage.ctaBody}
        actions={
          <Actions t={t} location={`service-${slug}-cta`} service={slug} />
        }
      />
    </>
  );
}
