import { business } from "@config/business";

/**
 * Name, place and phone (NAP), written one way. Titles, the home page, the
 * map block and the footer read these, and the header, contact page and
 * structured data read the same config/business.ts values, so they match
 * character for character. They must also match the Google, Yelp and
 * Facebook listings word for word (docs/LOCAL_SEO.md); the build checks the
 * site's own pages (scripts/check-html.mjs).
 */

/** "Newark, CA": the base city and state, as in titles and the map block. */
export const basePlace = `${business.baseCity}, ${business.state}`;

/** "Bay Area", from the region in config. */
export const areaName = business.region.replace(/^San Francisco /, "");

/** "gutter cleaning service": the primary Google category, as in a sentence. */
export const category = business.categories.primary.toLowerCase();

/**
 * "Based in Newark, CA. Serving the San Francisco Bay Area and cities within
 * about a 2½-hour drive of Newark." The one service-area line, used in the
 * footer, on the contact page and in the map block.
 */
export const serviceAreaLine = `Based in ${basePlace}. Serving the ${business.region}${
  business.travelRadius
    ? ` and cities within ${business.travelRadius}`
    : " and nearby counties"
}.`;

/** Where the map block points: the owner's embed, or the base city. */
export function mapSrc(): string {
  const own = business.mapEmbedUrl.trim();
  if (/^https:\/\/www\.google\.com\/maps\/embed\?/.test(own)) return own;
  return `https://www.google.com/maps?q=${encodeURIComponent(basePlace)}&z=10&output=embed`;
}

const small = new Set(["and", "or", "of", "the", "in", "for", "to", "a"]);

/** "Gutter cleaning service" to "Gutter Cleaning Service", for titles. */
export function titleCase(text: string): string {
  return text
    .split(" ")
    .map((w, i) =>
      i > 0 && small.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1),
    )
    .join(" ");
}

/** "Gutter Cleaning Service": the primary Google category, title-cased. */
export const categoryTitle = titleCase(business.categories.primary);

/** Most characters of a title Google shows before cutting it off. */
export const TITLE_MAX = 60;

/**
 * A service page title that leads with the service and the base city:
 * "Window Cleaning in Newark, CA & the Bay Area". Takes the service's own
 * title ("Window Cleaning in the Bay Area"), tries the longest version that
 * fits in search results, with the starting price when there is room, and
 * falls back to the shortest.
 */
export function localServiceTitle(
  title: string,
  price: number | null,
  suffix: string,
): string {
  const service = title.replace(/ in the Bay Area$/, "");
  const from =
    price === null ? null : `, From $${price.toLocaleString("en-US")}`;
  const wide = `${service} in ${basePlace} & the ${areaName}`;
  const near = `${service} in ${basePlace}`;
  const options = [
    ...(from ? [wide + from] : []),
    wide,
    ...(from ? [near + from] : []),
    near,
  ];
  return (
    options.find((t) => t.length + suffix.length <= TITLE_MAX) ??
    options[options.length - 1]
  );
}

/**
 * A service page heading with the city: "Gutter cleaning in Newark and the
 * Bay Area", from "Gutter cleaning in the Bay Area" or "Gutter repair".
 */
export function localHeading(heading: string): string {
  const service = heading.replace(/ in the Bay Area$/, "");
  return `${service} in ${business.baseCity} and the ${areaName}`;
}
