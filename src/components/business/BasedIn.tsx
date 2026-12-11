import Link from "next/link";
import type { ReactNode } from "react";
import { business } from "@config/business";
import { counties } from "@config/areas";
import { CallLink } from "@/components/ui/CallLink";
import { Keep } from "@/components/ui/Keep";
import { countyPath } from "@/lib/areas";
import { formatHours } from "@/lib/hours";
import { basePlace, mapSrc, serviceAreaLine } from "@/lib/nap";
import { GoogleLinks } from "./GoogleLinks";
import { MapEmbed } from "./MapEmbed";
import { ZipCheck } from "./ZipCheck";

/**
 * "Based in Newark, CA, serving the whole Bay Area": the counties, the
 * Google profile and review links, and the map block (name, service-area
 * line, phone and hours, then a map that loads on request). Used on the home and contact pages, so the wording matches.
 */
export function BasedIn({ children }: { children?: ReactNode }) {
  const core = counties.filter((c) => c.tier === "core");
  const profile = business.profiles.googleBusinessProfile.trim();
  return (
    <div className="grid gap-10 md:grid-cols-2 md:items-start">
      <div>
        {children}
        <p className="mt-4 first:mt-0">
          We come to you. There is no office or shop to visit. Counties we
          cover:
        </p>
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
          {core.map((c) => (
            <li key={c.slug}>
              <Link href={countyPath(c)} className="underline">
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4">
          <Link href="/service-areas" className="font-semibold underline">
            All cities we serve
          </Link>
        </p>
        <div className="mt-6">
          <ZipCheck feesPublished={Boolean(business.pricing.published)} />
        </div>
        <h3 className="mt-8 text-2xl">Had us out already?</h3>
        <p className="mt-2">
          A Google review helps your neighbors find a local crew. It takes a
          minute.
        </p>
        <GoogleLinks className="mt-4" />
      </div>
      <div className="grid gap-4">
        {/* Name, area, phone and hours: the same words as the footer. */}
        <address className="grid gap-1 rounded-card bg-white p-5 not-italic ring-1 ring-line">
          <strong className="font-display text-xl text-navy">
            {business.name}
          </strong>
          <span>{serviceAreaLine}</span>
          <CallLink
            location="map-block"
            className="mt-1 font-display text-xl text-navy underline decoration-sky decoration-4 underline-offset-4"
          >
            <Keep>{business.phone.display}</Keep>
          </CallLink>
          {business.hours?.length ? (
            <span>{formatHours(business.hours)}</span>
          ) : null}
        </address>
        <MapEmbed
          src={mapSrc()}
          place={basePlace}
          title={`Map of ${basePlace}, where ${business.name} is based`}
          link={profile || undefined}
        />
      </div>
    </div>
  );
}
