import { farTripMiles, tripFees } from "@config/offers";
import { isFarZip } from "./farZips";
import { zipZone, zoneMiles } from "./zipZones";

/** Whether and how Gutter Guys comes to a ZIP code, for the ZIP checker. */
export type ZipReach =
  | { kind: "zone"; zone: 1 | 2 | 3 | 4; fee: number; miles: number }
  | { kind: "far"; miles: number }
  | { kind: "unknown" };

export function zipReach(zip: string): ZipReach {
  const zone = zipZone(zip);
  if (zone)
    return {
      kind: "zone",
      zone,
      fee: tripFees[zone],
      miles: zoneMiles[zone - 1],
    };
  if (farTripMiles && isFarZip(zip))
    return { kind: "far", miles: farTripMiles };
  return { kind: "unknown" };
}
