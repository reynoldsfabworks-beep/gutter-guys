import { business } from "@config/business";
import { enabledServices } from "@config/services";

/** First and last day of a window, "MM-DD"; one may run past December 31. */
export type DayWindow = { from: string; to: string };

/** True when the day ("2026-12-24", or "12-24") falls in the window. */
export function inWindow(day: string, { from, to }: DayWindow): boolean {
  const md = day.slice(-5);
  return from <= to ? md >= from && md <= to : md >= from || md <= to;
}

/**
 * What the top of the home page leads with, by season. Today's date is read
 * every hour (see src/app/(site)/page.tsx), so this changes on its own.
 *
 * `featured` lists service slugs in the order the home page shows them;
 * services left out keep their usual order after these.
 */
export type HomeSeason = {
  id: string;
  /** The days it shows. Together the seasons cover every day once. */
  days: DayWindow;
  /** One line under the main heading. */
  valueProp: string;
  /** The same line while online booking is off, without "book online". */
  valuePropOff?: string;
  /** Heading on the price card in the first view. */
  cardHeading: string;
  /** Offer (from config/offers.ts) the price card starts with. */
  offer: string;
  featured: string[];
};

export const homeSeasons: HomeSeason[] = [
  {
    id: "rainy",
    // From Christmas Eve, once holiday light hanging is over.
    days: { from: "12-24", to: "02-29" },
    valueProp:
      "Overflowing gutters? See your price and book a cleaning online in about a minute.",
    valuePropOff:
      "Overflowing gutters? Tell us the job and where, and we will reply with a price.",
    cardHeading: "See your price and book",
    offer: "gutter-cleaning",
    featured: [
      "gutter-cleaning",
      "window-cleaning",
      "gutter-guard-installation",
      "dryer-vent-cleaning",
      "artificial-turf-cleaning",
      "yard-care-and-landscaping",
    ],
  },
  // Holiday lights are a main job in November and December (Jacob, Dec 8,
  // 2026), until hanging ends on December 23 (config/offers.ts).
  {
    id: "holidays",
    days: { from: "11-01", to: "12-23" },
    valueProp:
      "Gutters cleared before the storms and holiday lights hung for the season. See your price and book online in about a minute.",
    valuePropOff:
      "Gutters cleared before the storms and holiday lights hung for the season.",
    cardHeading: "See your price and book",
    offer: "gutter-cleaning",
    featured: [
      "gutter-cleaning",
      "holiday-light-installation",
      "window-cleaning",
      "gutter-guard-installation",
      "artificial-turf-cleaning",
      "dryer-vent-cleaning",
      "yard-care-and-landscaping",
    ],
  },
  {
    id: "spring",
    days: { from: "03-01", to: "05-31" },
    valueProp:
      "Spring cleanup: clear windows, a clean house and driveway, washed solar panels and empty gutters.",
    cardHeading: "See your price and book",
    offer: "window-cleaning",
    featured: [
      "window-cleaning",
      "soft-washing",
      "solar-panel-cleaning",
      "driveway-and-concrete-cleaning",
      "artificial-turf-cleaning",
      "bbq-grill-cleaning",
      "gutter-cleaning",
      "yard-care-and-landscaping",
    ],
  },
  {
    id: "summer",
    days: { from: "06-01", to: "08-31" },
    valueProp:
      "Summer jobs: solar panels, windows, dryer vents, soft washing and yard work, booked online at a set price.",
    valuePropOff:
      "Summer jobs: solar panels, windows, dryer vents, soft washing and yard work.",
    cardHeading: "See your price and book",
    offer: "solar-panel-cleaning",
    featured: [
      "solar-panel-cleaning",
      "window-cleaning",
      "artificial-turf-cleaning",
      "bbq-grill-cleaning",
      "dryer-vent-cleaning",
      "soft-washing",
      "yard-care-and-landscaping",
    ],
  },
  {
    id: "fall",
    days: { from: "09-01", to: "10-31" },
    valueProp:
      "Leaves are coming down: book your gutter cleaning before the first big rain.",
    cardHeading: "See your price and book",
    offer: "gutter-cleaning",
    featured: [
      "gutter-cleaning",
      "window-cleaning",
      "yard-care-and-landscaping",
      "gutter-guard-installation",
      "artificial-turf-cleaning",
      "dryer-vent-cleaning",
    ],
  },
];

/**
 * Short names for the job picker on the home page price card. The card shows
 * the season's job first, then the next two featured jobs that have one here.
 */
export const jobChipLabels: Record<string, string> = {
  "gutter-cleaning": "Gutters",
  "window-cleaning": "Windows",
  "gutter-guard-installation": "Gutter guards",
  "dryer-vent-cleaning": "Dryer vent",
  "soft-washing": "House washing",
  "solar-panel-cleaning": "Solar panels",
  "driveway-and-concrete-cleaning": "Driveway",
  "yard-care-and-landscaping": "Yard care",
  "holiday-light-installation": "Holiday lights",
};

/**
 * A short extra line under the home page buttons in some months, for a job
 * that is in season. It shows only while that service is turned on in
 * config/services.ts, and never names a price.
 */
export type HomeNote = {
  /** The days it shows; at most one note shows on any day. */
  days: DayWindow;
  /** The service (config/services.ts slug) this line is about. */
  service: string;
  lead: string;
  text: string;
  /** The text message the link starts. */
  textBody: string;
  /**
   * An offer in config/offers.ts to book online instead, when online
   * booking is on.
   */
  offer?: string;
};

export const homeNotes: HomeNote[] = [
  {
    // Hanging is booked November 1 to December 23 (config/offers.ts).
    days: { from: "11-01", to: "12-23" },
    service: "holiday-light-installation",
    lead: "Holiday lights",
    text: "We hang your lights along the roofline, and take them down after the holidays.",
    textBody: `Hi ${business.name}, I would like a price for holiday lights. Here is a photo of the front of my house:`,
    offer: "holiday-light-hanging",
  },
  {
    // Takedown is booked December 26 to January 31; from Christmas Eve the
    // note already offers it, since the booking calendar shows later days.
    days: { from: "12-24", to: "01-31" },
    service: "holiday-light-installation",
    lead: "Holiday lights",
    text: "We take them down and pack them up for next year.",
    textBody: `Hi ${business.name}, I would like a price to take down my holiday lights. Here is a photo of the front of my house:`,
    offer: "holiday-light-takedown",
  },
];

/** The day's note ("2026-12-24"), if any, while its service is offered. */
export const homeNoteFor = (day: string): HomeNote | undefined =>
  homeNotes.find(
    (n) =>
      inWindow(day, n.days) &&
      enabledServices.some((s) => s.slug === n.service),
  );

/** The day's season ("2026-12-24"). */
export const homeSeasonFor = (day: string): HomeSeason =>
  homeSeasons.find((s) => inWindow(day, s.days)) ?? homeSeasons[0];
