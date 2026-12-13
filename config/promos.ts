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
    body: "Book by December 31 to get it.",
    link: "book",
    starts: "2026-12-13",
    ends: "2026-12-31",
    place: "both",
    off: { kind: "percent", amount: 15 },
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
