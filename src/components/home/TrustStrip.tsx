import type { ReactNode } from "react";
import { business } from "@config/business";
import { counties } from "@config/areas";
import Link from "next/link";
import {
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  MapIcon,
  PhoneIcon,
  ShieldIcon,
  StarIcon,
} from "@/components/ui/icons";
import { CallLink } from "@/components/ui/CallLink";
import { formatHours } from "@/lib/hours";
import { workPromise } from "@/lib/workPromise";
import { Keep } from "@/components/ui/Keep";
import { discountHeadline } from "@/lib/seniorMilitary";

type Fact = { icon: ReactNode; text: ReactNode };

/**
 * Only real facts from config/business.ts. The Google rating, family-owned,
 * license, insurance and the year we started appear only when filled in.
 */
export function trustFacts(): Fact[] {
  const core = counties.filter((c) => c.tier === "core").length;
  const nearby = counties.length - core;
  const facts: Fact[] = [];
  // Copied by hand from the Google Business Profile: the whole profile's
  // average and count, never an average of reviews picked for this site.
  const rating = business.googleRating;
  const profile = business.profiles.googleBusinessProfile.trim();
  if (rating && rating.count > 0) {
    const text = `${rating.stars.toFixed(1)} stars on Google (${rating.count} ${rating.count === 1 ? "review" : "reviews"})`;
    facts.push({
      icon: <StarIcon className="size-5" />,
      text: profile ? (
        <a
          href={profile}
          target="_blank"
          rel="noopener"
          className="text-navy no-underline hover:underline"
        >
          {text}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : (
        text
      ),
    });
  }
  if (business.foundedYear)
    facts.push({
      icon: <CalendarIcon className="size-5" />,
      text: `Since ${business.foundedYear}`,
    });
  if (business.familyOwned)
    facts.push({
      icon: <CheckIcon className="size-5" />,
      text: "Family-owned",
    });
  // The base city has its own section on the home page, with the map.
  facts.push({
    icon: <MapIcon className="size-5" />,
    text: `${core === 9 ? "All 9" : core} Bay Area counties${nearby > 0 ? ` + ${nearby} nearby` : ""}`,
  });
  if (business.hours?.length)
    facts.push({
      icon: <ClockIcon className="size-5" />,
      text: formatHours(business.hours),
    });
  if (business.license) {
    facts.push({
      icon: <ShieldIcon className="size-5" />,
      text: `${business.license.label} #${business.license.number}`,
    });
  }
  if (business.insurance)
    facts.push({
      icon: <ShieldIcon className="size-5" />,
      text: business.insurance.short,
    });
  const promise = workPromise();
  if (promise)
    facts.push({
      icon: <ShieldIcon className="size-5" />,
      text: promise.short,
    });
  if (discountHeadline)
    facts.push({
      icon: <CheckIcon className="size-5" />,
      text: (
        <Link
          href="/pricing#discount"
          className="text-navy no-underline hover:underline"
        >
          {discountHeadline}
        </Link>
      ),
    });
  // The only star average is Google's own (above): the site shows reviews the
  // owner picks, so an average of those could overstate the rating (FTC rule).
  facts.push({
    icon: <PhoneIcon className="size-5" />,
    text: (
      <CallLink
        location="trust-strip"
        className="font-semibold text-navy no-underline hover:underline"
      >
        <Keep>{business.phone.display}</Keep>
      </CallLink>
    ),
  });
  return facts;
}

export function TrustStrip() {
  const facts = trustFacts();
  return (
    <div className="border-b border-line bg-white">
      <ul
        aria-label="Quick facts"
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-4 py-5 sm:px-6"
      >
        {facts.map((f, i) => (
          <li
            key={i}
            className="flex items-center gap-2 font-semibold text-navy"
          >
            <span className="grid size-8 place-items-center rounded-full bg-sky text-navy">
              {f.icon}
            </span>
            {f.text}
          </li>
        ))}
      </ul>
    </div>
  );
}
