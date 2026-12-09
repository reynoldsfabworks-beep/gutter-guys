import Link from "next/link";
import { business } from "@config/business";
import { Logo } from "@/components/brand/Logo";
import { Language, LanguageItems } from "@/components/layout/Language";
import { MobileNav } from "@/components/layout/MobileNav";
import { CallLink } from "@/components/ui/CallLink";
import { Keep } from "@/components/ui/Keep";
import { PhoneIcon } from "@/components/ui/icons";
import type { Translation } from "@/content/i18n";
import { comma } from "@/components/intl/meta";
import { ctaIntl } from "@/lib/ctaIntl";
import { isAlwaysOpen } from "@/lib/hours";
import { pathFor } from "@/lib/i18n";
import { navFor } from "./nav";

/** The header on the translated pages. */
export function SiteHeader({ t }: { t: Translation }) {
  const cta = ctaIntl(t);
  const nav = navFor(t);
  return (
    <header className="surface-dark relative z-30 bg-navy text-white">
      <InfoBar t={t} />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6">
        <Logo
          tone="dark"
          href={pathFor(t.lang, "home")}
          label={t.ui.homeLabel}
          comma={comma(t)}
          taglineText={t.ui.tagline}
        />

        <nav aria-label={t.ui.mainNavLabel} className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="rounded-md px-3 py-2 font-semibold whitespace-nowrap text-white no-underline hover:bg-navy-soft hover:text-sky"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <CallLink
            location={`${t.lang}-header`}
            className="hidden min-h-11 items-center gap-2 rounded-lg bg-sky px-4 font-semibold text-navy no-underline hover:bg-sky-deep sm:inline-flex"
          >
            <PhoneIcon className="size-4" />
            <span className="font-display tracking-wide whitespace-nowrap">
              <Keep>{business.phone.display}</Keep>
            </span>
          </CallLink>
          <MobileNav
            nav={nav}
            cta={{
              href: cta.href,
              label: cta.english ? `${cta.label} ${t.ui.inEnglish}` : cta.label,
            }}
            menuLabel={t.ui.menu}
            navLabel={t.ui.mainNavLabel}
            extra={
              <ul
                aria-label={t.ui.otherLanguages}
                className="grid grid-cols-2 gap-1 border-t border-white/10 pt-2"
              >
                <LanguageItems
                  current={t.lang}
                  className="block rounded-md px-3 py-3 text-lg font-semibold text-white no-underline hover:bg-navy-soft hover:text-sky"
                />
              </ul>
            }
          />
        </div>
      </div>
    </header>
  );
}

/** The thin bar above the header: English only, open hours, the English link. */
function InfoBar({ t }: { t: Translation }) {
  const open = isAlwaysOpen(business.hours);
  const insurance = business.insurance
    ? business.local[t.lang].insurance
    : undefined;
  return (
    <div className="border-b border-white/10 bg-navy-deep text-sm">
      <p className="mx-auto max-w-6xl px-4 py-2 text-center text-steel-light sm:px-6">
        <strong className="font-semibold text-white">
          {t.ui.englishOnly.short}
        </strong>
        {open ? (
          <span className="hidden sm:inline">
            <span aria-hidden="true"> · </span>
            {t.ui.openAlways}
          </span>
        ) : null}
        {insurance ? (
          <span className="hidden lg:inline">
            <span aria-hidden="true"> · </span>
            {insurance.short}
          </span>
        ) : null}
        <span aria-hidden="true"> · </span>
        <Language
          to="en"
          className="font-semibold text-white underline underline-offset-4 hover:text-sky"
        />
      </p>
    </div>
  );
}
