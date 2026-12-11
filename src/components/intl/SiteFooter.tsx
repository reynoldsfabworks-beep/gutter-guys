import Link from "next/link";
import { cacheLife } from "next/cache";
import { business } from "@config/business";
import { BrandMark } from "@/components/brand/BrandMark";
import { Wordmark } from "@/components/brand/Logo";
import { CookieSettingsButton } from "@/components/consent/CookieSettingsButton";
import { LanguageItems } from "@/components/layout/Language";
import { CallLink } from "@/components/ui/CallLink";
import { Keep } from "@/components/ui/Keep";
import { fill, type Translation } from "@/content/i18n";
import { ctaIntl } from "@/lib/ctaIntl";
import { isAlwaysOpen } from "@/lib/hours";
import { pathFor } from "@/lib/i18n";
import { bayAreaYear } from "@/lib/season";
import { navFor } from "./nav";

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

/** "Based in Newark, CA. We work across the Bay Area ...", in the page's language. */
export function basedLine(t: Translation): string {
  const radius = business.travelRadius
    ? business.local[t.lang].travelRadius
    : undefined;
  return fill(radius ? t.footer.based : t.footer.basedNoRadius, {
    city: business.baseCity,
    state: business.state,
    radius: radius ?? "",
  });
}

/** The footer on the translated pages. */
export async function SiteFooter({ t }: { t: Translation }) {
  const year = await currentYear();
  const cta = ctaIntl(t);
  const profiles = (
    Object.keys(business.profiles) as (keyof typeof business.profiles)[]
  ).filter((k) => business.profiles[k].trim() !== "");
  const localLinks = [
    { href: pathFor(t.lang, "home"), label: t.ui.breadcrumbHome },
    ...navFor(t),
    ...(["about", "faq", "areas"] as const).map((page) => ({
      href: pathFor(t.lang, page),
      label: t.pages[page].title,
    })),
  ];

  return (
    <footer className="surface-dark bg-navy-deep text-white">
      <div
        className="gutter-bar mx-auto -translate-y-1/2 max-w-6xl"
        aria-hidden="true"
      />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-8 pb-12 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <BrandMark className="h-12 w-12 shrink-0" />
            <Wordmark
              tone="dark"
              taglineText={t.ui.tagline}
              className="text-lg"
            />
          </div>
          <address className="mt-6 grid gap-1 not-italic">
            <strong className="text-white">
              <Keep>{business.name}</Keep>
            </strong>
            <span className="text-steel-light">{basedLine(t)}</span>
            <CallLink
              location={`${t.lang}-footer`}
              className="mt-2 font-display text-2xl text-sky no-underline hover:underline"
            >
              <Keep>{business.phone.display}</Keep>
            </CallLink>
            {business.phone.texts ? (
              <a href={`sms:${business.phone.e164}`} className={linkClass}>
                {t.footer.textAt} <Keep>{business.phone.display}</Keep>
              </a>
            ) : null}
            {business.email ? (
              <a href={`mailto:${business.email}`} className={linkClass}>
                <Keep>{business.email}</Keep>
              </a>
            ) : null}
            {isAlwaysOpen(business.hours) ? (
              <span className="text-steel-light">{t.ui.openAlways}</span>
            ) : null}
          </address>
          <p className="mt-4 font-semibold text-white">
            {t.ui.englishOnly.full}
          </p>
          {profiles.length > 0 ? (
            <ul
              className="mt-5 flex flex-wrap gap-x-4 gap-y-2"
              aria-label={t.footer.findUs}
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
                    <span className="sr-only"> {t.ui.newTab}</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <nav aria-label={t.footer.pages}>
          <h2 className="text-base tracking-wide text-white">
            {t.footer.pages}
          </h2>
          <ul className="mt-3 grid gap-2">
            {localLinks.map((l) => (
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
                {cta.english ? ` ${t.ui.inEnglish}` : ""}
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label={t.footer.english}>
          <h2 className="text-base tracking-wide text-white">
            {t.footer.english}
          </h2>
          <ul className="mt-3 grid gap-2">
            {t.footer.englishLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} hrefLang="en" className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t.ui.otherLanguages}>
          <h2 className="text-base tracking-wide text-white">
            {t.ui.otherLanguages}
          </h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 lg:grid-cols-1">
            <LanguageItems current={t.lang} className={linkClass} />
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 text-sm text-steel-light sm:px-6 md:flex-row md:items-center md:justify-between">
          <div className="grid gap-2">
            <p>
              © {year} <Keep>{business.legalName ?? business.name}</Keep>.{" "}
              {t.footer.rights}
            </p>
            <p>{t.ui.translationNote}</p>
          </div>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li>
              <CookieSettingsButton
                label={t.footer.cookieSettings}
                className="text-steel-light underline-offset-4 hover:text-white hover:underline"
              />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
