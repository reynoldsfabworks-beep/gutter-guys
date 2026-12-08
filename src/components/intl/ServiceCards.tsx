import Link from "next/link";
import { enabledServices, handyman } from "@config/services";
import { ArrowIcon, ServiceIcon } from "@/components/ui/icons";
import { Keep } from "@/components/ui/Keep";
import type { Translation } from "@/content/i18n";
import { ctaIntl } from "@/lib/ctaIntl";
import { jobsOnline } from "@/lib/cta";
import { servicePath } from "@/lib/i18n";
import { translatedServiceSlugs } from "@/lib/intlServices";
import { dollars } from "@/lib/jobPrice";
import { startingPriceFor } from "@/lib/startingPrice";

/**
 * One card per service, in the page's language, with its starting price
 * from config and a button to price it. `only` picks and orders the
 * services. "More info" opens the service's own page in the same language;
 * the handyman card, which has none, opens the English services page.
 */
export function ServiceCards({
  t,
  only,
  withHandyman = false,
}: {
  t: Translation;
  only?: string[];
  withHandyman?: boolean;
}) {
  const picked = only
    ? only
        .map((slug) => enabledServices.find((s) => s.slug === slug))
        .filter((s) => s !== undefined)
    : enabledServices;
  const own = translatedServiceSlugs(t);
  const cards = [
    ...picked.map((s) =>
      own.includes(s.slug)
        ? {
            slug: s.slug,
            icon: s.icon,
            more: servicePath(t.lang, s.slug),
            english: false,
          }
        : {
            slug: s.slug,
            icon: s.icon,
            more: `/services/${s.slug}`,
            english: true,
          },
    ),
    ...(withHandyman && handyman.enabled
      ? [
          {
            slug: handyman.slug,
            icon: handyman.icon,
            more: `/services#${handyman.slug}`,
            english: true,
          },
        ]
      : []),
  ];
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((c) => {
        const words = t.services[c.slug];
        if (!words) return null;
        const from = startingPriceFor(c.slug);
        const cta = ctaIntl(t, c.slug);
        const priced = jobsOnline() && cta.href.includes("offer=");
        return (
          <li
            key={c.slug}
            id={c.slug}
            className="flex h-full scroll-mt-24 flex-col rounded-card border border-line bg-white p-5 text-navy shadow-sm sm:p-6"
          >
            <div className="flex items-center gap-4 sm:block">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-sky text-navy">
                <ServiceIcon name={c.icon} className="size-7" />
              </span>
              <h3 className="font-display text-xl sm:mt-5">{words.name}</h3>
            </div>
            <p className="mt-2 text-steel">{words.summary}</p>
            {from !== null ? (
              <p className="mt-3 font-semibold">
                {t.ui.from} <Keep>{dollars(from)}</Keep>
              </p>
            ) : null}
            <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-5">
              <Link
                href={cta.href}
                hrefLang={cta.english ? "en" : undefined}
                className={
                  priced
                    ? "inline-flex min-h-11 items-center gap-1 rounded-lg bg-sky px-4 font-semibold text-navy no-underline hover:bg-sky-deep"
                    : "inline-flex min-h-11 items-center gap-1 font-semibold text-navy underline"
                }
              >
                {priced ? t.ui.seeMyPrice : t.ui.getQuote}
                <span className="sr-only">: {words.name.toLowerCase()}</span>
                {cta.english ? (
                  <span className="font-normal"> {t.ui.inEnglish}</span>
                ) : null}
                <ArrowIcon className="size-4" />
              </Link>
              <Link
                href={c.more}
                hrefLang={c.english ? "en" : undefined}
                className="inline-flex min-h-11 items-center font-semibold text-navy underline"
              >
                {t.ui.moreInfo}
                {c.english ? ` ${t.ui.inEnglish}` : null}
                <span className="sr-only">: {words.name.toLowerCase()}</span>
              </Link>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
