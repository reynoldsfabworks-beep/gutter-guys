import { galleryPhotos, jobVideos, type Photo } from "@config/photos";
import { allCities, type CityWithCounty } from "./areas";

/** The city all of these were taken in, when they share one we serve. */
export function sharedCity(
  items: { city?: string }[],
): CityWithCounty | undefined {
  const slugs = new Set(items.map((i) => i.city));
  if (items.length === 0 || slugs.size !== 1) return undefined;
  const [slug] = [...slugs];
  return slug ? allCities().find((c) => c.slug === slug) : undefined;
}

/** Job photos and videos taken in one city, for that city's page. */
export function mediaFrom(citySlug: string) {
  return {
    photos: galleryPhotos.filter((p) => p.city === citySlug),
    videos: jobVideos.filter((v) => v.city === citySlug),
  };
}

/** Up to `count` photos spread evenly through the list, for variety. */
export function spread(photos: Photo[], count: number): Photo[] {
  if (photos.length <= count) return photos;
  return Array.from(
    { length: count },
    (_, i) => photos[Math.floor((i * photos.length) / count)],
  );
}
