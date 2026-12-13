import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  beforeAfter,
  galleryPhotos,
  jobPhotos,
  jobVideos,
  servicePhotos,
  type Photo,
} from "@config/photos";
import { enabledServices } from "@config/services";
import { allCities } from "@/lib/areas";

const publicDir = join(__dirname, "..", "public");

/** Width and height from a JPEG's frame header, or null if not a JPEG. */
function jpegSize(file: string): { width: number; height: number } | null {
  const b = readFileSync(file);
  if (b[0] !== 0xff || b[1] !== 0xd8) return null;
  let i = 2;
  while (i + 9 < b.length) {
    if (b[i] !== 0xff) return null;
    const marker = b[i + 1];
    const length = b.readUInt16BE(i + 2);
    // Start-of-frame markers (C0-CF, except C4, C8 and CC) hold the size.
    if (
      marker >= 0xc0 &&
      marker <= 0xcf &&
      marker !== 0xc4 &&
      marker !== 0xc8 &&
      marker !== 0xcc
    ) {
      return { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) };
    }
    i += 2 + length;
  }
  return null;
}

const photos: [string, Photo][] = [
  ...jobPhotos.map((p, i): [string, Photo] => [`jobPhotos[${i}]`, p]),
  ...galleryPhotos.map((p, i): [string, Photo] => [`galleryPhotos[${i}]`, p]),
  ...Object.entries(servicePhotos).flatMap(([slug, p]): [string, Photo][] =>
    p ? [[`servicePhotos.${slug}`, p]] : [],
  ),
  ...(beforeAfter
    ? ([
        ["beforeAfter.before", beforeAfter.before],
        ["beforeAfter.after", beforeAfter.after],
      ] as [string, Photo][])
    : []),
];

describe("job photos and video", () => {
  it.each(photos)("%s exists, is described and has its real size", (_, p) => {
    const file = join(publicDir, p.src);
    expect(existsSync(file)).toBe(true);
    expect(p.alt.trim().length).toBeGreaterThan(20);
    const size = jpegSize(file);
    if (size) expect(size).toEqual({ width: p.width, height: p.height });
  });

  it("only names photos for services that exist", () => {
    const slugs = new Set(enabledServices.map((s) => s.slug));
    for (const slug of Object.keys(servicePhotos))
      expect(slugs).toContain(slug);
  });

  it("names only cities we serve", () => {
    const cities = new Set(allCities().map((c) => c.slug));
    for (const item of [...galleryPhotos, ...jobPhotos, ...jobVideos])
      if (item.city) expect(cities).toContain(item.city);
  });

  it("keeps the gutter page gallery to four photos", () => {
    expect(jobPhotos.length).toBeLessThanOrEqual(4);
  });

  it.each(jobVideos.map((v) => [v.src, v] as const))(
    "%s has its file, a poster and a description",
    (_, v) => {
      expect(existsSync(join(publicDir, v.src))).toBe(true);
      expect(v.src).toMatch(/\.mp4$/);
      expect(existsSync(join(publicDir, v.poster))).toBe(true);
      expect(v.description.trim().length).toBeGreaterThan(20);
    },
  );

  it("never lists the same gallery photo twice", () => {
    const srcs = galleryPhotos.map((p) => p.src);
    expect(new Set(srcs).size).toBe(srcs.length);
  });
});
