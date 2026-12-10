/**
 * Real job photos. Until these are filled in, the live (production) site
 * shows no photos at all, and preview/local builds show clearly marked
 * placeholder slots instead.
 *
 * TODO(owner): add your own photos to /public/photos (JPEG or PNG, at least
 * 1600px wide; Next.js serves them as AVIF/WebP automatically). Only use
 * photos you took or have rights to. Avoid showing faces or house numbers.
 */

export type Photo = {
  /** Path under /public, e.g. "/photos/fremont-before.jpg". */
  src: string;
  width: number;
  height: number;
  /** Describe what the photo shows, e.g. "Leaves packed in a gutter on a two-story home in Fremont". */
  alt: string;
};

export type BeforeAfter = {
  before: Photo;
  after: Photo;
  caption?: string;
};

/** Shown on the gutter cleaning page. */
export const beforeAfter: BeforeAfter | null = null;

/** Job photos shown on the gutter cleaning page (up to 3). */
export const jobPhotos: Photo[] = [];

/**
 * One photo per service card (home and services pages), by service slug, for
 * example:
 *
 *   "gutter-cleaning": {
 *     src: "/photos/gutter-cleaning-fremont.jpg",
 *     width: 1600,
 *     height: 1200,
 *     alt: "Gutter Guys clearing packed leaves from a two-story gutter in Fremont",
 *   },
 *
 * Until a service has one, its card shows only its icon. Photos load lazily
 * and are resized by Next.js, so a 1600px-wide JPEG is fine.
 *
 * TODO(owner): add a real photo of your own work for each main service.
 */
export const servicePhotos: Partial<Record<string, Photo>> = {};
