/**
 * When each kind of page last had a real content change. Used for the
 * sitemap's lastmod, so search engines see honest dates.
 * Update the matching date when you edit that content.
 */
export const contentDates = {
  home: "2026-12-09",
  services: "2026-12-08",
  areas: "2026-12-04",
  pricing: "2026-12-09",
  faq: "2026-12-09",
  about: "2026-12-03",
  contact: "2026-12-04",
  quote: "2026-12-04",
  book: "2026-12-04",
  guides: "2026-12-04",
  privacy: "2026-12-09",
  terms: "2026-12-09",
  cookies: "2026-12-04",
  accessibility: "2026-12-03",
  audiences: "2026-12-04",
  plans: "2026-12-05",
  giftCertificates: "2026-12-05",
  membership: "2026-12-05",
  /** The pages in /es, /zh, /tl, /vi, /hi, /pa, /ar, /fr, /ru, /uk and /ko. */
  translations: "2026-12-09",
} as const;
