import { describe, expect, it } from "vitest";
import { tripFees } from "@config/offers";
import { cityZips } from "@/content/areas/cityZips";
import { allCities } from "@/lib/areas";
import { zipFeeGroups, zipFeeSentence } from "@/lib/cityZipFees";
import { zipZone } from "@/lib/zipZones";

describe("city page ZIP codes", () => {
  it("lists at least one ZIP code for every city page", () => {
    for (const city of allCities()) {
      expect(cityZips[city.slug]?.length, city.slug).toBeGreaterThan(0);
    }
  });

  it("lists only real-looking ZIP codes inside the travel zones, each on one city", () => {
    const seen = new Map<string, string>();
    for (const [slug, zips] of Object.entries(cityZips)) {
      for (const zip of zips) {
        expect(zip, slug).toMatch(/^9\d{4}$/);
        expect(zipZone(zip), `${slug} ${zip}`).not.toBeNull();
        expect(
          seen.get(zip),
          `${zip} is on ${seen.get(zip)} and ${slug}`,
        ).toBeUndefined();
        seen.set(zip, slug);
      }
    }
  });

  it("says there is no trip fee in Newark", () => {
    expect(zipFeeSentence(["94560"], true)).toBe(
      "We come to homes in ZIP code 94560, with no trip fee.",
    );
  });

  it("splits a city whose ZIP codes have different trip fees", () => {
    const groups = zipFeeGroups(cityZips.tracy);
    expect(groups.map((g) => g.fee)).toEqual([tripFees[1], tripFees[2]]);
    expect(zipFeeSentence(cityZips.tracy, true)).toBeNull();
  });

  it("leaves fees out when prices are not published", () => {
    expect(zipFeeSentence(cityZips.tracy, false)).toBe(
      "We come to homes in ZIP codes 95304, 95376 and 95377.",
    );
  });
});
