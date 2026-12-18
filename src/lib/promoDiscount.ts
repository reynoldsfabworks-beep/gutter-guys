import { offers } from "@config/offers";
import { dollars } from "./jobPrice";

/**
 * Money off from a promotion the owner set on the owner page (Promotions
 * tab). The booking page shows it in the price, and the server takes it off
 * again when the job is booked, so the two always agree. Safe to use in the
 * browser: nothing here reads the database.
 *
 * One promotion per booking: when two run at once, the one that takes the
 * most off counts. It comes off the job booked (for a repeat plan, the
 * first visit), after plan savings and before the neighbor deal and
 * referral discounts. A promotion can also be limited to jobs done on or
 * before a day (`doneBy`): a job booked for a later day pays full price.
 */

export const PROMO_OFF_KINDS = ["none", "dollars", "percent"] as const;

/** Most money off one promotion can take, so a typo can't give jobs away. */
export const PROMO_MAX_DOLLARS = 500;
export const PROMO_MAX_PERCENT = 50;

export type PromoOff = {
  kind: "dollars" | "percent";
  /** Whole dollars or whole percent. */
  amount: number;
  /** One job's offer id (config/offers.ts); every job when left out. */
  offer?: string;
  /** Only jobs done on or before this day, "2026-12-31"; any day when left out. */
  doneBy?: string;
};

/** A running promotion that takes money off, as the booking page gets it. */
export type PromoDeal = {
  id: string;
  headline: string;
  ends: string;
  off: PromoOff;
};

/** True for a well-formed discount within the limits above. */
export function isPromoOff(v: unknown): v is PromoOff {
  if (typeof v !== "object" || v === null) return false;
  const o = v as Partial<PromoOff>;
  const max =
    o.kind === "dollars"
      ? PROMO_MAX_DOLLARS
      : o.kind === "percent"
        ? PROMO_MAX_PERCENT
        : 0;
  return (
    max > 0 &&
    typeof o.amount === "number" &&
    Number.isInteger(o.amount) &&
    o.amount >= 1 &&
    o.amount <= max &&
    (o.offer === undefined || offers.some((x) => x.id === o.offer)) &&
    (o.doneBy === undefined ||
      (typeof o.doneBy === "string" && /^\d{4}-\d{2}-\d{2}$/.test(o.doneBy)))
  );
}

/** The promotions in a list that take money off. */
export function promoDeals(
  list: { id: string; headline: string; ends: string; off?: unknown }[],
): PromoDeal[] {
  return list.flatMap((p) =>
    isPromoOff(p.off)
      ? [{ id: p.id, headline: p.headline, ends: p.ends, off: p.off }]
      : [],
  );
}

/**
 * Whole dollars off a job's price, never more than the price. `date` is the
 * day the job is done, once it is picked; a promotion with a `doneBy` day
 * takes nothing off a job on a later day.
 */
export function promoAmount(
  off: PromoOff,
  offerId: string,
  price: number,
  date?: string,
): number {
  if (!isPromoOff(off) || (off.offer && off.offer !== offerId)) return 0;
  if (off.doneBy && date && date > off.doneBy) return 0;
  if (!(price > 0)) return 0;
  const raw = off.kind === "dollars" ? off.amount : (price * off.amount) / 100;
  return Math.max(0, Math.min(Math.round(raw), Math.floor(price)));
}

/**
 * The running promotion that takes the most off this job, or null. On a
 * tie the first in the list (the newest) wins.
 */
export function bestPromo(
  deals: PromoDeal[],
  offerId: string,
  price: number,
  /** The day the job is done, once it is picked. */
  date?: string,
): { deal: PromoDeal; amount: number } | null {
  let best: { deal: PromoDeal; amount: number } | null = null;
  for (const deal of deals) {
    const amount = promoAmount(deal.off, offerId, price, date);
    if (amount > 0 && (!best || amount > best.amount)) best = { deal, amount };
  }
  return best;
}

const offerName = (id?: string) =>
  id ? offers.find((o) => o.id === id)?.name.toLowerCase() : undefined;

/** "$25 off every job" or "10% off gutter cleaning". */
export function promoOffText(off: PromoOff): string {
  const amount =
    off.kind === "dollars" ? dollars(off.amount) : `${off.amount}%`;
  return `${amount} off ${offerName(off.offer) ?? "every job"}`;
}

/** "December 31" (the same words as promoDay in promos.ts, which is server-only). */
const dayName = (date: string) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

/** The line under a promotion card when online booking is on. */
export function promoBookNote(off: PromoOff): string {
  const name = offerName(off.offer);
  const when = off.doneBy ? `, for a day by ${dayName(off.doneBy)}` : "";
  return name
    ? `Taken off the price of ${name} when you book online${when}.`
    : `Taken off your price when you book online${when}.`;
}

/** The line in a price summary, receipt or email. */
export const promoSavingLabel = (
  headline?: string,
  /** A translated booking form's words; the headline stays as written. */
  w?: { savings: { promo: string; promoPlain: string } },
) =>
  w
    ? headline
      ? w.savings.promo.replace("{headline}", headline)
      : w.savings.promoPlain
    : headline
      ? `Promotion: ${headline}`
      : "Promotion";
