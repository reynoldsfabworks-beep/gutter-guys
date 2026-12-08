import { describe, expect, it } from "vitest";
import { localDay, localMonth, localMonthDay } from "@/lib/localDates";

// Node has every language's date words; Chrome has no Punjabi ones, so the
// site spells Punjabi dates out itself. They must match what Node says.
const node = (date: string, locale: string, o: Intl.DateTimeFormatOptions) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString(locale, {
    ...o,
    timeZone: "UTC",
  });

const days = Array.from({ length: 366 }, (_, i) =>
  new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10),
);

describe("dates in the translated pages", () => {
  it("spells out Punjabi days and months the way Node does", () => {
    for (const d of days) {
      expect(localDay(d, "pa-IN")).toBe(
        node(d, "pa", { weekday: "long", month: "long", day: "numeric" }),
      );
      expect(localMonth(d, "pa-IN")).toBe(
        node(d, "pa", { month: "long", year: "numeric" }),
      );
      expect(localMonthDay(d, "pa-IN")).toMatch(
        new RegExp(`^${Number(d.slice(8))} \\S+$`),
      );
    }
  });

  it("uses the language's own words everywhere else", () => {
    expect(localDay("2026-12-10", "en-US")).toBe("Thursday, December 10");
    expect(localDay("2026-12-10", "hi-IN")).toBe("गुरुवार, 10 दिसंबर");
    // Arabic keeps Western digits, like the prices and phone number.
    expect(localDay("2026-12-10", "ar-u-nu-latn")).toMatch(/10/);
    expect(localMonth("2027-12-01", "es-US")).toBe("diciembre de 2027");
  });
});
