import { offers, type Offer } from "@config/offers";
import type { OfferWords, Translation } from "@/content/i18n";

/**
 * An offer with its words in another language: the same id, prices and
 * times, so it prices exactly like the English one. Words missing from the
 * translation stay in English (tests/languages.test.ts checks none are).
 */
/**
 * A translated hint with {amount} filled in from the English one ("$30 less
 * than booking it on its own"), so amounts only live in config/offers.ts.
 */
const withAmount = (local: string, english: string) =>
  local.replace("{amount}", english.match(/\$[\d,.]+/)?.[0] ?? "");

export function localOffer(
  o: Offer,
  base: { name: string; blurb: string },
  w: OfferWords,
): Offer {
  const m = o.measure;
  const mw = w.measure;
  const measure: Offer["measure"] =
    m.kind === "home" || !mw
      ? m
      : m.kind === "choice"
        ? {
            ...m,
            label: mw.label,
            options: m.options.map((x) => ({
              ...x,
              label: mw.options?.[x.id] ?? x.label,
            })),
          }
        : m.kind === "count"
          ? {
              ...m,
              label: mw.label,
              unit: mw.unit ?? m.unit,
              units: mw.units ?? m.units,
              ...(m.hint ? { hint: mw.hint ?? m.hint } : {}),
            }
          : { ...m, label: mw.label };
  return {
    ...o,
    name: base.name,
    blurb: base.blurb,
    includes: w.includes,
    ...(o.prep ? { prep: w.prep ?? o.prep } : {}),
    measure,
    extras: o.extras.map((x) => {
      const xw = w.extras?.[x.id];
      if (!xw) return x;
      return {
        ...x,
        label: xw.label,
        ...(x.hint ? { hint: withAmount(xw.hint ?? x.hint, x.hint) } : {}),
        ...(x.per
          ? {
              per: {
                ...x.per,
                unit: xw.unit ?? x.per.unit,
                units: xw.units ?? x.per.units,
              },
            }
          : {}),
      };
    }),
    ...(o.plans
      ? {
          plans: o.plans.map((pl) => ({
            ...pl,
            label: w.plans?.[pl.id] ?? pl.label,
          })),
        }
      : {}),
    ...(o.bundle
      ? { bundle: { ...o.bundle, label: w.bundle ?? o.bundle.label } }
      : {}),
  };
}

/**
 * The offers a language's booking form shows, in its words: every offer
 * with a translation. Jobs kept off the lists (`quiet`) have none yet, so
 * they are booked on the English form.
 */
export function localOffers(t: Translation): Offer[] {
  return offers.flatMap((o) => {
    const base = t.offers[o.id];
    const w = t.bookingOffers[o.id];
    return base && w ? [localOffer(o, base, w)] : [];
  });
}
