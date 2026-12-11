import { describe, expect, it } from "vitest";
import { business } from "@config/business";
import { farTripMiles, tripFees } from "@config/offers";
import { farZipCount, isFarZip } from "@/lib/farZips";
import { zipReach } from "@/lib/zipReach";
import { zipZone } from "@/lib/zipZones";

describe("ZIP checker", () => {
  it("finds Newark in zone 1 with no trip fee", () => {
    expect(zipReach("94560")).toEqual({
      kind: "zone",
      zone: 1,
      fee: tripFees[1],
      miles: 35,
    });
    expect(tripFees[1]).toBe(0);
  });

  it("gives the zone trip fee inside 125 miles", () => {
    const reach = zipReach("95603"); // Auburn
    expect(reach.kind).toBe("zone");
    if (reach.kind === "zone") expect(reach.fee).toBe(tripFees[reach.zone]);
  });

  it("treats Jacob's far ZIP codes as travel with a quoted trip fee", () => {
    expect(farTripMiles).toBe(350);
    for (const zip of ["90001", "93101", "89501", "96001", "97501"])
      expect(zipReach(zip)).toEqual({ kind: "far", miles: 350 });
  });

  it("does not know ZIP codes outside the area", () => {
    expect(zipReach("10001").kind).toBe("unknown");
    expect(zipReach("98101").kind).toBe("unknown");
  });

  it("keeps the far list apart from the trip-fee zones", () => {
    expect(farZipCount).toBe(847);
    // A zone ZIP is never also on the far list.
    for (const zip of ["94560", "94536", "95603", "95814"]) {
      expect(zipZone(zip)).not.toBeNull();
      expect(isFarZip(zip)).toBe(false);
    }
  });

  it("states the same distance as the travel radius", () => {
    expect(business.travelRadius).toContain(String(farTripMiles));
  });
});
