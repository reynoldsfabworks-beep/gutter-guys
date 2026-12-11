import { tripFees } from "@config/offers";
import { formatList, formatMoney } from "./format";
import { zipZone } from "./zipZones";

export type ZipFeeGroup = { fee: number; zips: string[] };

/**
 * A city's home ZIP codes grouped by trip fee, lowest fee first. ZIP codes
 * outside the four travel zones are left out (the booking form quotes those
 * by hand).
 */
export function zipFeeGroups(zips: string[]): ZipFeeGroup[] {
  const byFee = new Map<number, string[]>();
  for (const zip of zips) {
    const zone = zipZone(zip);
    if (!zone) continue;
    const fee = tripFees[zone];
    byFee.set(fee, [...(byFee.get(fee) ?? []), zip]);
  }
  return [...byFee]
    .sort(([a], [b]) => a - b)
    .map(([fee, list]) => ({ fee, zips: list }));
}

/** "ZIP code 94560" or "ZIP codes 94536, 94538 and 94555". */
export function zipWords(zips: string[]): string {
  return `${zips.length === 1 ? "ZIP code" : "ZIP codes"} ${formatList(zips)}`;
}

/** "No trip fee" or "$35 trip fee per visit", for a list row. */
export function feeLabel(fee: number): string {
  return fee === 0 ? "No trip fee" : `${formatMoney(fee)} trip fee per visit`;
}

/**
 * The sentence for a city whose ZIP codes all have the same fee, or null
 * when they differ (the page then lists each fee on its own line).
 */
export function zipFeeSentence(
  zips: string[],
  showFees: boolean,
): string | null {
  const groups = zipFeeGroups(zips);
  if (!showFees) return `We come to homes in ${zipWords(zips)}.`;
  if (groups.length !== 1) return null;
  const { fee } = groups[0];
  return fee === 0
    ? `We come to homes in ${zipWords(zips)}, with no trip fee.`
    : `We come to homes in ${zipWords(zips)}. Each visit there has a ${formatMoney(fee)} trip fee, added once to the price.`;
}
