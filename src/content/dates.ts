/**
 * When each kind of page last had a real content change. Used for the
 * sitemap's lastmod, so search engines see honest dates.
 * Update the matching date when you edit that content. The legal pages
 * use the `updated` date in src/content/legal.ts, which they also show.
 */
export const contentDates = {
  home: "2026-12-12",
  services: "2026-12-12",
  areas: "2026-12-11",
  pricing: "2026-12-11",
  faq: "2026-12-11",
  about: "2026-12-10",
  jobPhotos: "2026-12-12",
  contact: "2026-12-11",
  quote: "2026-12-11",
  book: "2026-12-10",
  guides: "2026-12-04",
  audiences: "2026-12-08",
  plans: "2026-12-05",
  giftCertificates: "2026-12-05",
  membership: "2026-12-05",
  /** The pages in /es, /zh, /tl, /vi, /hi, /pa, /ar, /fr, /ru, /uk and /ko. */
  translations: "2026-12-11",
} as const;
