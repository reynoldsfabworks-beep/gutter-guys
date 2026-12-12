import Image from "next/image";
import Link from "next/link";
import { servicePhotos } from "@config/photos";
import {
  enabledServices,
  handyman,
  type ServiceConfig,
} from "@config/services";
import { dollars } from "@/lib/jobPrice";
import { startingPriceFor } from "@/lib/startingPrice";
import { ArrowIcon, ServiceIcon } from "@/components/ui/icons";
import { ctaFor, jobsOnline } from "@/lib/cta";
import { Keep } from "@/components/ui/Keep";

/**
 * One card per enabled service, plus a handyman card when asked for. `only`
 * picks and orders the services; `group` keeps one group or several; `wide`
 * fits four cards in a row on large screens.
 */
export function ServicesGrid({
  exclude,
  only,
  group,
  withHandyman = false,
  wide = false,
}: {
  exclude?: string;
  only?: string[];
  group?: ServiceConfig["group"] | ServiceConfig["group"][];
  withHandyman?: boolean;
  wide?: boolean;
}) {
  const groups =
    group === undefined ? null : Array.isArray(group) ? group : [group];
  const picked = only
    ? only
        .map((slug) => enabledServices.find((s) => s.slug === slug))
        .filter((s) => s !== undefined)
    : enabledServices;
  const services = [
    ...picked
      .filter(
        (s) => s.slug !== exclude && (!groups || groups.includes(s.group)),
      )
      .map((s) => ({ ...s, href: `/services/${s.slug}` })),
    ...(withHandyman && handyman.enabled
      ? [{ ...handyman, href: `/services#${handyman.slug}` }]
      : []),
  ];
  // Card photos show only once every card here has one: a row with one
  // photo card and three without leaves big gaps in the shorter cards.
  const withPhotos = services.every((s) => servicePhotos[s.slug]);
  return (
    <ul
      className={`grid gap-4 sm:grid-cols-2 ${wide ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}
    >
      {services.map((s) => {
        const from = startingPriceFor(s.slug);
        const cta = ctaFor(s.slug);
        const priced = jobsOnline() && cta.href.startsWith("/book");
        const photo = withPhotos ? servicePhotos[s.slug] : undefined;
        return (
          <li
            key={s.slug}
            className="relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-white p-5 text-navy shadow-sm transition-shadow hover:shadow-md sm:p-6"
          >
            {photo ? (
              <Image
                src={photo.src}
                width={photo.width}
                height={photo.height}
                alt={photo.alt}
                sizes={`(min-width: 1024px) ${wide ? "270px" : "360px"}, (min-width: 640px) 50vw, 100vw`}
                className="-mx-5 -mt-5 mb-5 aspect-[4/3] w-[calc(100%+2.5rem)] max-w-none object-cover sm:-mx-6 sm:-mt-6 sm:w-[calc(100%+3rem)]"
              />
            ) : null}
            <div className="flex items-center gap-4 sm:block">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-sky text-navy">
                <ServiceIcon name={s.icon} className="size-7" />
              </span>
              <h3 className="font-display text-xl sm:mt-5">
                {/* The whole card opens the service page. */}
                <Link
                  href={s.href}
                  className="text-navy no-underline after:absolute after:inset-0 after:rounded-card after:content-[''] hover:underline"
                >
                  {s.name}
                </Link>
              </h3>
            </div>
            <p className="mt-2 text-steel">{s.summary}</p>
            {from !== null ? (
              <p className="mt-3 font-semibold">
                From <Keep>{dollars(from)}</Keep>
              </p>
            ) : null}
            <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-5">
              {priced ? (
                <Link
                  href={cta.href}
                  className="relative z-10 inline-flex min-h-11 items-center gap-1 rounded-lg bg-sky px-4 font-semibold text-navy no-underline hover:bg-sky-deep"
                >
                  See my price
                  <span className="sr-only"> for {s.noun}</span>
                  <ArrowIcon className="size-4" />
                </Link>
              ) : null}
              <span
                aria-hidden="true"
                className="flex items-center gap-1 font-semibold"
              >
                Learn more
                <ArrowIcon className="size-4" />
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
