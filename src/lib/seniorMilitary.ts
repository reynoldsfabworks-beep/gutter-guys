import { seniorMilitaryDiscount } from "@config/offers";

/**
 * The senior, military and first responder discount in plain English,
 * built from config/offers.ts so every page says the same numbers. Each
 * is "" while the discount is off.
 */
const d = seniorMilitaryDiscount;

/** "15% off for seniors, military and first responders". */
export const discountHeadline = d
  ? `${d.percent}% off for seniors, military and first responders`
  : "";

/** Who qualifies. */
export const discountWho = d
  ? `For seniors ${d.seniorAge} and older, active duty military (including the Guard and Reserve) and veterans, and first responders: police officers, firefighters, EMTs and paramedics.`
  : "";

/** How it works. */
export const discountHow = d
  ? `Tell us when you ask for a quote or book, and we take ${d.percent}% off a one-time job. It is one discount per job: it is not combined with other discounts or promotions, and you get whichever saves you more. Repeat plans already have their own lower prices. We may ask to see an ID at the visit.`
  : "";

/** The box on the quote and booking forms. */
export const discountBox = d
  ? `I'm a senior (${d.seniorAge} or older), active duty military or a veteran, or a first responder`
  : "";

/** The line in the owner's quote email when they ticked the box. */
export const discountEmailLine = d
  ? `says they are a senior (${d.seniorAge}+), military or veteran, or a first responder. Take ${d.percent}% off a one-time job (not with other discounts or plans). You may ask to see an ID at the visit.`
  : "";

/** Dollars off a total: the percentage, rounded, never more than the total. */
export const discountOff = (total: number): number =>
  d ? Math.min(total, Math.round((total * d.percent) / 100)) : 0;

/** The numbers for translated words (0 while the discount is off). */
export const discountNumbers = {
  percent: d?.percent ?? 0,
  age: d?.seniorAge ?? 0,
};
