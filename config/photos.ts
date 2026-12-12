/**
 * Real job photos and video. Anything left empty here hides itself: the
 * live (production) site shows nothing in its place, and preview/local
 * builds show clearly marked placeholder slots instead.
 *
 * To add more: put the file in /public/photos (JPEG or PNG; Next.js serves
 * photos as AVIF/WebP automatically) or /public/videos (H.264 MP4 with the
 * sound removed). Only use photos and video you took or have rights to.
 * Avoid showing faces, house numbers, street signs or license plates, and
 * remove location data before adding a file.
 */

export type Photo = {
  /** Path under /public, e.g. "/photos/fremont-before.jpg". */
  src: string;
  width: number;
  height: number;
  /** Describe what the photo shows, e.g. "Leaves packed in a gutter on a two-story home". */
  alt: string;
};

export type BeforeAfter = {
  before: Photo;
  after: Photo;
  caption?: string;
};

export type Video = {
  /** Path under /public, e.g. "/videos/gutter-check.mp4" (no sound). */
  src: string;
  width: number;
  height: number;
  /** A still from the video, shown until it plays. */
  poster: string;
  /** What the video shows, for anyone who cannot see it. Shown under it. */
  description: string;
};

/** Shown on the gutter cleaning page. */
export const beforeAfter: BeforeAfter | null = null;

/** A short job video shown on the gutter cleaning page, beside the photos. */
export const jobVideo: Video | null = {
  src: "/videos/gutter-check-roof-edge.mp4",
  width: 540,
  height: 960,
  poster: "/photos/gutter-check-roof-edge-poster.jpg",
  description:
    "Video, 16 seconds, no sound: stepping off the ladder onto the roof and walking along the roof edge to check the gutter.",
};

/** Job photos shown on the gutter cleaning page (up to 4). */
export const jobPhotos: Photo[] = [
  {
    src: "/photos/gutter-cleaning-front-gutter.jpg",
    width: 1409,
    height: 1057,
    alt: "A cleared gutter along the front of a home, seen from the roof, above a lemon tree and a walkway",
  },
  {
    src: "/photos/gutter-cleaning-ladder.jpg",
    width: 1359,
    height: 1019,
    alt: "A ladder set against the gutter, seen from the roof during a gutter cleaning",
  },
  {
    src: "/photos/gutter-cleaning-lemon-tree.jpg",
    width: 1400,
    height: 1050,
    alt: "Looking along an emptied gutter from the roof, above a lemon tree",
  },
  {
    src: "/photos/gutter-cleaning-back-gutter.jpg",
    width: 1600,
    height: 1200,
    alt: "The back gutter of a home during a gutter cleaning, with the ladder at the roof edge",
  },
];

/**
 * One photo per service card (home and services pages), by service slug.
 * Until a service has one, its card shows only its icon. Photos load lazily
 * and are resized by Next.js, so a 1600px-wide JPEG is fine.
 */
export const servicePhotos: Partial<Record<string, Photo>> = {
  "gutter-cleaning": {
    src: "/photos/gutter-cleaning-front-gutter.jpg",
    width: 1409,
    height: 1057,
    alt: "A cleared gutter along the front of a home, seen from the roof",
  },
  "roof-edge-debris-removal": {
    src: "/photos/roof-edge-vent.jpg",
    width: 1600,
    height: 1200,
    alt: "The lower roof edge and a roof vent above the gutter, clear of leaves",
  },
};
