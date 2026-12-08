import { business } from "@config/business";
import { guardStartingPrice, pricesVisible } from "./format";
import { serviceFromPrice } from "./jobPrice";

/**
 * The owner's minimum for a job priced after seeing it (quotedMinimums in
 * config/business.ts), or null when it has none or prices are hidden.
 */
export function quotedMinimum(slug: string): number | null {
  if (!pricesVisible()) return null;
  const p = business.pricing;
  if (!p.quotedOnSite.includes(slug)) return null;
  return p.quotedMinimums?.[slug] ?? null;
}

/** The "From $X" price for a service, or null when it has none on the site. */
export function startingPriceFor(slug: string): number | null {
  if (!pricesVisible()) return null;
  if (slug === "gutter-guard-installation") return guardStartingPrice();
  return serviceFromPrice(slug) ?? quotedMinimum(slug);
}
