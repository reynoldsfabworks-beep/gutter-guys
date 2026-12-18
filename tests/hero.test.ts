import { describe, expect, it } from "vitest";
import { fromPrice, getOffer } from "@/lib/jobPrice";
import { startingPriceFor } from "@/lib/startingPrice";
import { heroChoices, heroPrices } from "@/lib/heroChoices";
import {
  homeNoteFor,
  homeNotes,
  homeSeasonFor,
  homeSeasons,
  inWindow,
  jobChipLabels,
} from "@/content/seasonal";
import { bayAreaDay } from "@/lib/season";
import { enabledServices } from "@config/services";

describe("home page job picker", () => {
  it.each(homeSeasons.map((s) => [s.id, s] as const))(
    "%s: the season's job first, three jobs, then Something else",
    (_, season) => {
      const choices = heroChoices(season);
      expect(choices).toHaveLength(4);
      expect(choices[0].offer).toBe(season.offer);
      expect(choices.at(-1)).toEqual({ label: "Something else", service: "" });
      for (const c of choices.slice(0, -1)) {
        const offer = getOffer(c.offer ?? "");
        expect(offer, c.label).toBeDefined();
        expect(offer?.service).toBe(c.service);
        expect(c.label).toBe(jobChipLabels[c.service]);
      }
      expect(new Set(choices.map((c) => c.label)).size).toBe(4);
    },
  );

  it("winter leads with gutters and windows", () => {
    const winter = homeSeasons.find((s) => s.id === "rainy")!;
    expect(heroChoices(winter).map((c) => c.label)).toEqual([
      "Gutters",
      "Windows",
      "Dryer vent",
      "Something else",
    ]);
  });

  it("November and December lead with gutters and holiday lights", () => {
    const holidays = homeSeasons.find((s) => s.id === "holidays")!;
    expect(holidays.days).toEqual({ from: "11-01", to: "12-23" });
    expect(heroChoices(holidays).map((c) => c.label)).toEqual([
      "Gutters",
      "Holiday lights",
      "Windows",
      "Something else",
    ]);
    expect(heroPrices(heroChoices(holidays))).toMatch(
      /^Gutter cleaning from \$\d+ and holiday light installation from \$\d+\.$/,
    );
  });

  it("holiday lights start at the hanging price, not the takedown", () => {
    expect(startingPriceFor("holiday-light-installation")).toBe(
      fromPrice(getOffer("holiday-light-hanging")!),
    );
  });

  it("the intro names two starting prices", () => {
    const winter = homeSeasons.find((s) => s.id === "rainy")!;
    expect(heroPrices(heroChoices(winter))).toMatch(
      /^Gutter cleaning from \$\d+ and window cleaning from \$\d+\.$/,
    );
  });
});

describe("seasonal home notes", () => {
  it("holiday lights show from November to January only", () => {
    expect(homeNoteFor("2026-11-01")?.offer).toBe("holiday-light-hanging");
    expect(homeNoteFor("2026-12-23")?.offer).toBe("holiday-light-hanging");
    expect(homeNoteFor("2026-12-24")?.offer).toBe("holiday-light-takedown");
    expect(homeNoteFor("2027-01-31")?.offer).toBe("holiday-light-takedown");
    for (const d of ["2027-02-01", "2027-03-15", "2027-06-01", "2027-10-31"])
      expect(homeNoteFor(d), d).toBeUndefined();
  });

  it("each note shows only while its offer can still be booked", () => {
    for (const n of homeNotes) {
      const season = n.offer ? getOffer(n.offer)?.season : undefined;
      if (!season) continue;
      // Ends the day booking ends; may start a day or two early, since
      // the booking calendar only shows days ahead.
      expect(n.days.to, n.offer).toBe(season.to);
      expect(inWindow(season.from, n.days), n.offer).toBe(true);
    }
  });

  it("no two notes show on the same day", () => {
    for (let d = 0; d < 366; d++) {
      const day = new Date(Date.UTC(2028, 0, 1 + d)).toISOString().slice(0, 10);
      expect(
        homeNotes.filter((n) => inWindow(day, n.days)).length,
        day,
      ).toBeLessThanOrEqual(1);
    }
  });

  it("each note's offer can be booked", () => {
    for (const n of homeNotes)
      if (n.offer) expect(getOffer(n.offer)).toBeDefined();
  });

  it("each note is about a service that is offered", () => {
    const slugs = enabledServices.map((s) => s.slug);
    for (const n of homeNotes) expect(slugs).toContain(n.service);
  });
});

describe("home page season by day", () => {
  it("every day of a leap year has exactly one season", () => {
    for (let d = 0; d < 366; d++) {
      const day = new Date(Date.UTC(2028, 0, 1 + d)).toISOString().slice(0, 10);
      expect(homeSeasons.filter((s) => inWindow(day, s.days)).length, day).toBe(
        1,
      );
    }
  });

  it("holiday lights lead until hanging ends, then winter gutters", () => {
    const hanging = getOffer("holiday-light-hanging")!;
    expect(homeSeasonFor("2026-11-01").id).toBe("holidays");
    expect(homeSeasonFor(`2026-${hanging.season!.to}`).id).toBe("holidays");
    expect(homeSeasonFor("2026-12-24").id).toBe("rainy");
    expect(homeSeasonFor("2026-12-31").id).toBe("rainy");
    expect(homeSeasonFor("2027-01-01").id).toBe("rainy");
    expect(homeSeasonFor("2027-03-01").id).toBe("spring");
  });

  it("reads today's date in the Bay Area, not in UTC", () => {
    // 11:30 pm Dec 23 in California is already Dec 24 in UTC.
    expect(bayAreaDay(new Date("2026-12-24T07:30:00Z"))).toBe("2026-12-23");
    expect(bayAreaDay(new Date("2026-12-24T08:30:00Z"))).toBe("2026-12-24");
    expect(bayAreaDay(new Date("2027-01-01T08:00:00Z"))).toBe("2027-01-01");
  });
});
