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
  /** Slug of the city in config/areas.ts where it was taken, e.g. "dublin". */
  city?: string;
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
  /** Slug of the city in config/areas.ts where it was filmed. */
  city?: string;
};

/** Shown on the gutter cleaning page. */
export const beforeAfter: BeforeAfter | null = null;

/**
 * Short job videos. The first one also shows on the gutter cleaning page,
 * beside the photos; all of them show on the job photos page.
 */
export const jobVideos: Video[] = [
  {
    src: "/videos/gutter-check-roof-edge.mp4",
    width: 540,
    height: 960,
    poster: "/photos/gutter-check-roof-edge-poster.jpg",
    description:
      "Video, 16 seconds, no sound: stepping off the ladder onto the roof and walking along the roof edge to check the gutter.",
    city: "dublin",
  },
  {
    src: "/videos/gutter-check-back-roof.mp4",
    width: 540,
    height: 960,
    poster: "/photos/gutter-check-back-roof-poster.jpg",
    description:
      "Video, 27 seconds, no sound: walking along the back roof edge to check the gutter, above the patio and the hose below.",
    city: "dublin",
  },
];

/**
 * Every job photo, shown on the job photos page (/job-photos), in this
 * order. Portrait, 1200 by 1600. House numbers, street signs and license
 * plates are blurred. All taken in Dublin, CA (Jacob, Dec 13, 2026).
 */
const portrait = (name: string, alt: string, city = "dublin"): Photo => ({
  src: `/photos/${name}.jpg`,
  width: 1200,
  height: 1600,
  alt,
  city,
});

export const galleryPhotos: Photo[] = [
  portrait(
    "job-roof-blower-garage",
    "A worker on the roof with a leaf blower above a two-car garage, with ladders against the house",
  ),
  portrait(
    "job-roof-blower-chimney",
    "A worker clearing the roof with a leaf blower beside the chimney",
  ),
  portrait(
    "job-blower-patio",
    "Looking down the roof edge at a worker clearing the backyard patio with a leaf blower",
  ),
  portrait(
    "job-roof-edge-boots",
    "Boots on the roof beside the back gutter, with a worker using a leaf blower on the patio below",
  ),
  portrait(
    "job-back-gutter",
    "The back gutter running along the roof edge, above the patio and lawn",
  ),
  portrait(
    "job-back-roof-ladder",
    "The back roof and gutter with the ladder at the edge, looking over the backyard",
  ),
  portrait(
    "job-roof-vent",
    "A roof vent and the gutter along the back of a home, above a gravel yard",
  ),
  portrait(
    "job-patio-rinse",
    "A wet backyard patio with dark streaks of debris and a garden hose, partway through being rinsed",
  ),
  portrait(
    "job-patio-wet",
    "A long backyard patio, wet from the hose, beside the house and lawn",
  ),
  portrait(
    "job-ladder-front",
    "A ladder against the front gutter, seen from the roof",
  ),
  portrait(
    "job-ladder-hedge",
    "The top of a ladder at the gutter beside a tall hedge, seen from the roof",
  ),
  portrait(
    "job-front-roof",
    "The front roof and gutter with the ladder at the corner, above the sidewalk",
  ),
  portrait(
    "job-front-roof-chimney",
    "Looking along the front roof past the chimney to the ladder at the gutter",
  ),
  portrait(
    "job-front-gutter",
    "A cleared gutter along the front of a home, above a lemon tree and a walkway",
  ),
  portrait(
    "job-side-gutter",
    "Looking down along the side gutter, above a lemon tree, toward a driveway",
  ),
  portrait("job-frosty-roof", "Frost on the roof shingles in the morning sun"),
  portrait(
    "job-house-garage",
    "A one-story home seen from the street, with the photographer's shadow on the driveway",
  ),
  portrait(
    "job-house-door",
    "The front of a one-story home with a shrub beside the front door",
  ),
];

/** Job photos shown on the gutter cleaning page (up to 4). */
export const jobPhotos: Photo[] = [
  {
    src: "/photos/gutter-cleaning-front-gutter.jpg",
    width: 1409,
    height: 1057,
    alt: "A cleared gutter along the front of a home, seen from the roof, above a lemon tree and a walkway",
    city: "dublin",
  },
  {
    src: "/photos/gutter-cleaning-ladder.jpg",
    width: 1359,
    height: 1019,
    alt: "A ladder set against the gutter, seen from the roof during a gutter cleaning",
    city: "dublin",
  },
  {
    src: "/photos/gutter-cleaning-lemon-tree.jpg",
    width: 1400,
    height: 1050,
    alt: "Looking along an emptied gutter from the roof, above a lemon tree",
    city: "dublin",
  },
  {
    src: "/photos/gutter-cleaning-back-gutter.jpg",
    width: 1600,
    height: 1200,
    alt: "The back gutter of a home during a gutter cleaning, with the ladder at the roof edge",
    city: "dublin",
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
