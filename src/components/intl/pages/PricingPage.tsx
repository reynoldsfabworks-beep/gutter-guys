import Link from "next/link";
import { business } from "@config/business";
import {
  farTripMiles,
  homeZones,
  offers,
  seniorMilitaryDiscount,
  tripFees,
} from "@config/offers";
import { enabledServices } from "@config/services";
import { Actions } from "@/components/intl/Buttons";
import { EnglishOnly } from "@/components/intl/EnglishOnly";
import { DiscountSection } from "@/components/content/DiscountSection";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageIntro } from "@/components/layout/PageIntro";
import { Section } from "@/components/layout/Section";
import { Fill } from "@/components/ui/Fill";
import { Keep } from "@/components/ui/Keep";
import { fill, type Translation } from "@/content/i18n";
import { bookLink, ctaIntl } from "@/lib/ctaIntl";
import { jobsOnline } from "@/lib/cta";
import { estimate } from "@/lib/estimate";
import { formatMoney, guardStartingPrice, pricesVisible } from "@/lib/format";
import { pathFor } from "@/lib/i18n";
import { dollars, fromPrice } from "@/lib/jobPrice";
import { discountNumbers } from "@/lib/seniorMilitary";
import { quotedMinimum } from "@/lib/startingPrice";
import { zoneMiles } from "@/lib/zipZones";

/** Square feet in the language's own style ("2,500", French "2 500"). */
const num = (n: number, locale: string) => n.toLocaleString(locale);

/** The prices page in the page's language. Every number comes from config, like the English page. */
export function PricingPage({ t }: { t: Translation }) {
  const copy = t.pages.pricing;
  const w = t.pricing;
  const showPrices = pricesVisible();
  const online = jobsOnline();
  const pricing = business.pricing;
  const shown = offers.filter(
    (o) =>
      !o.quiet &&
      t.offers[o.id] &&
      (!o.service || enabledServices.some((s) => s.slug === o.service)),
  );
  const guardsFrom = guardStartingPrice();
  const onSite = enabledServices.filter(
    (s) => pricing.quotedOnSite.includes(s.slug) && t.services[s.slug],
  );
  const cta = ctaIntl(t);
  // The language's own booking form, or the English one (config/languages.ts).
  const bookHref = (id: string) => (online ? bookLink(t, `?offer=${id}`) : cta);
  const nearMiles = zoneMiles[Math.max(...homeZones) - 1];
  const zones = ([1, 2, 3, 4] as const).map((z) => ({
    miles:
      z === 1
        ? fill(w.zoneUpTo, { miles: zoneMiles[0] })
        : fill(w.zoneBetween, { a: zoneMiles[z - 2], b: zoneMiles[z - 1] }),
    fee: tripFees[z] > 0 ? dollars(tripFees[z]) : w.noFee,
  }));
  if (farTripMiles)
    zones.push({
      miles: fill(w.zoneBetween, { a: zoneMiles[3], b: farTripMiles }),
      fee: w.farFee,
    });
  const sizes = pricing.homeSizes.map((h, i, all) => ({
    id: h.id,
    label:
      i === 0
        ? fill(w.sizeUnder, { n: num(h.sqft[1], t.bookingForm.locale) })
        : i === all.length - 1
          ? fill(w.sizeOver, { n: num(h.sqft[0], t.bookingForm.locale) })
          : fill(w.sizeBetween, {
              a: num(h.sqft[0], t.bookingForm.locale),
              b: num(h.sqft[1], t.bookingForm.locale),
            }),
  }));
  const stories = { 1: w.oneStory, 2: w.twoStories, 3: w.threeStories };
  const guarantee = business.guarantee
    ? business.local[t.lang].guarantee
    : undefined;
  const tones = ["white", "off-white"] as const;
  let n = 0;
  const nextTone = () => tones[n++ % 2];
  const discountWords = {
    percent: String(discountNumbers.percent),
    age: String(discountNumbers.age),
  };

  return (
    <>
      <PageIntro
        heading={copy.heading}
        answer={copy.answer}
        eyebrow={t.eyebrow}
        trail={[{ name: copy.title, path: pathFor(t.lang, "pricing") }]}
        home={{ name: t.ui.breadcrumbHome, path: pathFor(t.lang, "home") }}
        note={<EnglishOnly t={t} />}
      >
        <Actions t={t} location="pricing-intro" />
      </PageIntro>

      {showPrices ? (
        <Section
          id="starting-prices"
          heading={w.startingHeading}
          intro={online ? w.startingIntroOnline : w.startingIntroOffline}
          tone={nextTone()}
        >
          <div
            className="table-wrap"
            role="region"
            aria-label={w.startingLabel}
            tabIndex={0}
          >
            <table className="w-full text-start">
              <caption className="sr-only">{w.startingCaption}</caption>
              <thead>
                <tr className="border-b-2 border-navy">
                  <th scope="col" className="py-3 pe-4">
                    {w.colService}
                  </th>
                  <th scope="col" className="py-3 pe-4">
                    {w.colFrom}
                  </th>
                  <th scope="col" className="py-3">
                    {w.colHow}
                  </th>
                </tr>
              </thead>
              <tbody>
                {shown.map((o) => {
                  const link = bookHref(o.id);
                  return (
                    <tr key={o.id} className="border-b border-line">
                      <th scope="row" className="py-3 pe-4 font-semibold">
                        <Link
                          href={link.href}
                          hrefLang={link.english ? "en" : undefined}
                          className="underline"
                        >
                          {t.offers[o.id].name}
                        </Link>
                      </th>
                      <td className="py-3 pe-4 font-display text-lg whitespace-nowrap">
                        <Keep>{dollars(fromPrice(o))}</Keep>
                      </td>
                      <td className="py-3">{t.offers[o.id].blurb}</td>
                    </tr>
                  );
                })}
                {guardsFrom !== null &&
                t.services["gutter-guard-installation"] ? (
                  <tr className="border-b border-line">
                    <th scope="row" className="py-3 pe-4 font-semibold">
                      {t.services["gutter-guard-installation"].name}
                    </th>
                    <td className="py-3 pe-4 font-display text-lg whitespace-nowrap">
                      <Keep>{formatMoney(guardsFrom)}</Keep>
                    </td>
                    <td className="py-3">{w.guardsHow}</td>
                  </tr>
                ) : null}
                {onSite.map((s) => {
                  const min = quotedMinimum(s.slug);
                  return (
                    <tr key={s.slug} className="border-b border-line">
                      <th scope="row" className="py-3 pe-4 font-semibold">
                        {t.services[s.slug].name}
                      </th>
                      {min !== null ? (
                        <td className="py-3 pe-4 font-display text-lg whitespace-nowrap">
                          <Keep>{formatMoney(min)}</Keep>
                        </td>
                      ) : (
                        <td className="py-3 pe-4">{t.ui.quoted}</td>
                      )}
                      <td className="py-3">
                        {min !== null ? (
                          <Fill
                            text={w.quotedMinHow}
                            min={<Keep>{formatMoney(min)}</Keep>}
                          />
                        ) : (
                          w.quotedHow
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {online ? (
            <p className="mt-4 text-muted">{w.linksOpenBooking}</p>
          ) : null}
        </Section>
      ) : null}

      {seniorMilitaryDiscount ? (
        <DiscountSection
          heading={fill(t.discount.heading, discountWords)}
          who={fill(t.discount.who, discountWords)}
          how={fill(t.discount.how, discountWords)}
          tone={nextTone()}
        />
      ) : null}

      {showPrices ? (
        <Section
          id="gutter-cleaning"
          heading={w.gutterHeading}
          intro={online ? w.gutterIntroOnline : w.gutterIntroOffline}
          tone={nextTone()}
        >
          <div
            className="table-wrap"
            role="region"
            aria-label={w.gutterLabel}
            tabIndex={0}
          >
            <table>
              <caption>{w.gutterCaption}</caption>
              <thead>
                <tr>
                  <th scope="col">{w.colHomeSize}</th>
                  {([1, 2, 3] as const).map((s) => (
                    <th key={s} scope="col">
                      {stories[s]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sizes.map((h) => (
                  <tr key={h.id}>
                    <th scope="row">{h.label}</th>
                    {([1, 2, 3] as const).map((s) => {
                      const r = estimate(pricing, {
                        stories: s,
                        size: { kind: "home", id: h.id },
                        addOns: {},
                      });
                      return (
                        <td key={s}>
                          {r ? (
                            <Keep>
                              {fill(w.range, {
                                low: formatMoney(r.total[0]),
                                high: formatMoney(r.total[1]),
                              })}
                            </Keep>
                          ) : (
                            w.callForPrice
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-3xl">
            <Fill
              text={w.minimumJob}
              min={<Keep>{formatMoney(pricing.minimumJob)}</Keep>}
            />
          </p>
        </Section>
      ) : null}

      {showPrices ? (
        <Section
          id="trip-fee"
          heading={w.tripHeading}
          intro={fill(w.tripIntro, {
            miles: nearMiles,
            city: business.baseCity,
            how: online ? w.tripOnline : w.tripOffline,
          })}
          tone={nextTone()}
        >
          <div
            className="table-wrap max-w-xl"
            role="region"
            aria-label={w.tripLabel}
            tabIndex={0}
          >
            <table className="w-full text-start">
              <caption className="sr-only">
                {fill(w.tripCaption, { city: business.baseCity })}
              </caption>
              <thead>
                <tr className="border-b-2 border-navy">
                  <th scope="col" className="py-3 pe-4">
                    {fill(w.colDistance, { city: business.baseCity })}
                  </th>
                  <th scope="col" className="py-3">
                    {w.colFee}
                  </th>
                </tr>
              </thead>
              <tbody>
                {zones.map((z) => (
                  <tr key={z.miles} className="border-b border-line">
                    <th scope="row" className="py-3 pe-4 font-normal">
                      {z.miles}
                    </th>
                    <td className="py-3">
                      <Keep>{z.fee}</Keep>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      ) : null}

      {guarantee ? (
        <Section id="promise" heading={guarantee.short} tone={nextTone()}>
          <p className="max-w-3xl text-lg">{guarantee.detail}</p>
        </Section>
      ) : null}

      <CtaBand
        location={`${t.lang}-pricing-cta`}
        heading={w.ctaHeading}
        body={w.ctaBody}
        actions={<Actions t={t} location="pricing-cta" />}
      />
    </>
  );
}
