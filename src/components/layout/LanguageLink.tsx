"use client";

import { usePathname } from "next/navigation";
import { toEnglish, toSpanish } from "@/lib/i18n";

/**
 * "Español" on the English pages and "English" on the Spanish ones. Opens
 * the same page in the other language when there is one, else its home
 * page. A plain link: the two languages have their own layouts, so the
 * browser loads the page fresh either way.
 */
export function LanguageLink({
  to,
  className,
}: {
  /** The language the link opens. */
  to: "en" | "es";
  className?: string;
}) {
  const path = usePathname();
  const href = to === "es" ? toSpanish(path) : toEnglish(path);
  return (
    <a
      href={href}
      hrefLang={to === "es" ? "es" : "en"}
      lang={to === "es" ? "es" : "en"}
      className={className}
    >
      {to === "es" ? "Español" : "English"}
    </a>
  );
}

/** For Suspense fallbacks: the other language's home page. */
export function LanguageHomeLink({
  to,
  className,
}: {
  to: "en" | "es";
  className?: string;
}) {
  return (
    <a
      href={to === "es" ? "/es" : "/"}
      hrefLang={to === "es" ? "es" : "en"}
      lang={to === "es" ? "es" : "en"}
      className={className}
    >
      {to === "es" ? "Español" : "English"}
    </a>
  );
}
