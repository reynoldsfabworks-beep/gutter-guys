import Link from "next/link";
import { business } from "@config/business";
import { Logo } from "@/components/brand/Logo";
import { Language } from "@/components/layout/Language";
import { MobileNav } from "@/components/layout/MobileNav";
import { CallLink } from "@/components/ui/CallLink";
import { Keep } from "@/components/ui/Keep";
import { PhoneIcon } from "@/components/ui/icons";
import { navEs, ui } from "@/content/es/ui";
import { ctaEs } from "@/lib/ctaEs";
import { isAlwaysOpen } from "@/lib/hours";

/** The header on the Spanish pages. */
export function SiteHeaderEs() {
  const cta = ctaEs();
  return (
    <header className="surface-dark relative z-30 bg-navy text-white">
      <InfoBarEs />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:gap-4 sm:px-6">
        <Logo
          tone="dark"
          href="/es"
          label={ui.homeLabel}
          taglineText={ui.tagline}
        />

        <nav aria-label={ui.mainNavLabel} className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {navEs.map((item) => (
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
            location="es-header"
            className="hidden min-h-11 items-center gap-2 rounded-lg bg-sky px-4 font-semibold text-navy no-underline hover:bg-sky-deep sm:inline-flex"
          >
            <PhoneIcon className="size-4" />
            <span className="font-display tracking-wide whitespace-nowrap">
              <Keep>{business.phone.display}</Keep>
            </span>
          </CallLink>
          <MobileNav
            nav={navEs}
            cta={{
              href: cta.href,
              label: cta.english ? `${cta.label} ${ui.inEnglish}` : cta.label,
            }}
            menuLabel={ui.menu}
            navLabel={ui.mainNavLabel}
            extra={
              <Language
                to="en"
                className="block rounded-md px-3 py-3 text-lg font-semibold text-white no-underline hover:bg-navy-soft hover:text-sky"
              />
            }
          />
        </div>
      </div>
    </header>
  );
}

/** The thin bar above the header: open hours, English only, the English link. */
function InfoBarEs() {
  const open = isAlwaysOpen(business.hours);
  return (
    <div className="border-b border-white/10 bg-navy-deep text-sm">
      <p className="mx-auto max-w-6xl px-4 py-2 text-center text-steel-light sm:px-6">
        <strong className="font-semibold text-white">
          {ui.englishOnly.short}
        </strong>
        {open ? (
          <span className="hidden sm:inline">
            <span aria-hidden="true"> · </span>
            {ui.infoBar.always}
          </span>
        ) : null}
        {business.insurance && business.es.insurance ? (
          <span className="hidden lg:inline">
            <span aria-hidden="true"> · </span>
            {business.es.insurance.short}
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
