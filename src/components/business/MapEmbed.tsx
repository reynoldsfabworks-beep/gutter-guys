"use client";

import { useState } from "react";
import { MapIcon } from "@/components/ui/icons";

/**
 * A Google map that loads only when someone asks for it. Until then nothing
 * is fetched from Google, so the page stays fast and sets no cookies (the
 * cookie policy says so). Without JavaScript the link still opens the map.
 */
export function MapEmbed({
  src,
  place,
  title,
  link,
}: {
  /** The embed address (nap.ts mapSrc). */
  src: string;
  /** "Newark, CA", shown on the button. */
  place: string;
  /** Names the map for screen readers. */
  title: string;
  /** Where "Open in Google Maps" goes: the Google Business Profile. */
  link?: string;
}) {
  const [shown, setShown] = useState(false);
  return (
    <div className="overflow-hidden rounded-card bg-white ring-1 ring-line">
      <div className="relative aspect-[4/3] w-full bg-off-white sm:aspect-[16/10]">
        {shown ? (
          <iframe
            src={src}
            title={title}
            className="absolute inset-0 size-full border-0"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center p-6 text-center">
            <div className="grid justify-items-center gap-3">
              <span className="grid size-14 place-items-center rounded-full bg-sky text-navy">
                <MapIcon className="size-7" />
              </span>
              <p className="font-display text-2xl text-navy">{place}</p>
              <button
                type="button"
                onClick={() => setShown(true)}
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-navy px-5 font-semibold text-white hover:bg-navy-soft"
              >
                Show the map
              </button>
              <p className="max-w-xs text-sm text-muted">
                Loads Google Maps, which may set its own cookies.
              </p>
            </div>
          </div>
        )}
      </div>
      {link ? (
        <p className="border-t border-line px-4 py-3">
          <a
            href={link}
            target="_blank"
            rel="noopener"
            className="font-semibold underline"
          >
            Open in Google Maps
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      ) : null}
    </div>
  );
}
