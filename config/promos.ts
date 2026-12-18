import type { PublicPromo } from "@/lib/promos";

/**
 * Promotions set here in the code, for when Jacob asks for one in chat.
 * They show and take money off exactly like the ones he adds on the owner
 * page (Promotions tab), and they work even without the database. Each
 * shows from its start day to its end day, in Bay Area time, then hides
 * itself. Never offer anything for a review. See docs/LEGAL_REVIEW.md
 * ("Promotions").
 */
export const sitePromos: PublicPromo[] = [
  // Asked for by Jacob on Dec 13, 2026: "a site wide 15% off holiday sale".
  {
    id: "holiday-sale-2026",
    headline: "Holiday sale: 15% off every job",
    body: "For jobs done by December 31. Gift certificates and membership dues are not included.",
    link: "book",
    starts: "2026-12-13",
    ends: "2026-12-31",
    place: "both",
    // Jacob, Dec 14: only jobs done by Dec 31; not gift certificates or
    // membership dues; one discount per job, as with every promotion.
    off: { kind: "percent", amount: 15, doneBy: "2026-12-31" },
  },
];

/**
 * The holiday look (string lights on the header and footer, snowflakes on
 * the dark page tops and a red sale bar) shows between these days, in Bay
 * Area time, and switches itself off afterwards. Set to null to turn it off.
 */
export const festiveTheme: { starts: string; ends: string } | null = {
  starts: "2026-12-13",
  ends: "2027-01-01",
};
