import Link from "next/link";
import { cacheLife } from "next/cache";
import { business } from "@config/business";
import { BrandMark } from "@/components/brand/BrandMark";
import { Wordmark } from "@/components/brand/Logo";
import { CookieSettingsButton } from "@/components/consent/CookieSettingsButton";
import { Language } from "@/components/layout/Language";
import { CallLink } from "@/components/ui/CallLink";
import { Keep } from "@/components/ui/Keep";
import { navEs, ui } from "@/content/es/ui";
import { ctaEs } from "@/lib/ctaEs";
import { isAlwaysOpen } from "@/lib/hours";
import { bayAreaYear } from "@/lib/season";

/** Year read inside a cached function so pages stay static and refresh daily. */
async function currentYear(): Promise<number> {
  "use cache";
  cacheLife("days");
  return bayAreaYear(new Date());
}

const profileLabels: Record<keyof typeof business.profiles, string> = {
  googleBusinessProfile: "Google Maps",
  yelp: "Yelp",
  facebook: "Facebook",
  instagram: "Instagram",
  nextdoor: "Nextdoor",
  angi: "Angi",
};

const linkClass =
  "text-steel-light no-underline hover:text-white hover:underline";

/** The footer on the Spanish pages. */
export async function SiteFooterEs() {
  const year = await currentYear();
  const cta = ctaEs();
  const profiles = (
    Object.keys(business.profiles) as (keyof typeof business.profiles)[]
  ).filter((k) => business.profiles[k].trim() !== "");
  const spanishLinks = [{ href: "/es", label: ui.breadcrumbHome }, ...navEs];

  return (
    <footer className="surface-dark bg-navy-deep text-white">
      <div
        className="gutter-bar mx-auto -translate-y-1/2 max-w-6xl"
        aria-hidden="true"
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-8 pb-12 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <BrandMark className="h-12 w-12 shrink-0" />
            <Wordmark
              tone="dark"
              taglineText={ui.tagline}
              className="text-lg"
            />
          </div>
          <address className="mt-6 grid gap-1 not-italic">
            <strong className="text-white">
              <Keep>{business.name}</Keep>
            </strong>
            <span className="text-steel-light">{ui.footer.based}</span>
            <CallLink
              location="es-footer"
              className="mt-2 font-display text-2xl text-sky no-underline hover:underline"
            >
              <Keep>{business.phone.display}</Keep>
            </CallLink>
            {business.phone.texts ? (
              <a href={`sms:${business.phone.e164}`} className={linkClass}>
                {ui.footer.textAt} <Keep>{business.phone.display}</Keep>
              </a>
            ) : null}
            {business.email ? (
              <a href={`mailto:${business.email}`} className={linkClass}>
                <Keep>{business.email}</Keep>
              </a>
            ) : null}
            {isAlwaysOpen(business.hours) ? (
              <span className="text-steel-light">{ui.footer.hours}</span>
            ) : null}
          </address>
          <p className="mt-4 font-semibold text-white">{ui.englishOnly.full}</p>
          {profiles.length > 0 ? (
            <ul
              className="mt-5 flex flex-wrap gap-x-4 gap-y-2"
              aria-label={ui.footer.findUs}
            >
              {profiles.map((k) => (
                <li key={k}>
                  <a
                    href={business.profiles[k]}
                    className={linkClass}
                    rel="me noopener"
                    target="_blank"
                  >
                    {profileLabels[k]}
                    <span className="sr-only"> {ui.newTab}</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <nav aria-label={ui.footer.pages}>
          <h2 className="text-base tracking-wide text-white">
            {ui.footer.pages}
          </h2>
          <ul className="mt-3 grid gap-2">
            {spanishLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={cta.href}
                hrefLang={cta.english ? "en" : undefined}
                className={linkClass}
              >
                {cta.label}
                {cta.english ? ` ${ui.inEnglish}` : ""}
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label={ui.footer.english}>
          <h2 className="text-base tracking-wide text-white">
            {ui.footer.english}
          </h2>
          <ul className="mt-3 grid gap-2">
            {ui.footer.englishLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} hrefLang="en" className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 text-sm text-steel-light sm:px-6 md:flex-row md:items-center md:justify-between">
          <div className="grid gap-2">
            <p>
              © {year} <Keep>{business.legalName ?? business.name}</Keep>.{" "}
              {ui.footer.rights}
            </p>
            <p>{ui.translationNote}</p>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li>
              <CookieSettingsButton
                label={ui.footer.cookieSettings}
                className="text-steel-light underline-offset-4 hover:text-white hover:underline"
              />
            </li>
            <li>
              <Language to="en" className={linkClass} />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
