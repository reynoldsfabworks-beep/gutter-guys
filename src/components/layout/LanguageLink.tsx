"use client";

import { usePathname } from "next/navigation";
import { languages, type Lang } from "@config/languages";
import { pathFor, switchTo } from "@/lib/i18n";

const nameOf = (to: Lang | "en") =>
  to === "en" ? "English" : languages[to].name;
const tagOf = (to: Lang | "en") =>
  to === "en" ? "en" : languages[to].htmlLang;

/**
 * A link to the same page in another language ("English", "Español", "中文"
 * and so on), or that language's home page when the page has no
 * translation. A plain link: each language has its own layout, so the
 * browser loads the page fresh either way.
 */
export function LanguageLink({
  to,
  className,
}: {
  /** The language the link opens. */
  to: Lang | "en";
  className?: string;
}) {
  const path = usePathname();
  return (
    <a
      href={switchTo(to, path)}
      hrefLang={tagOf(to)}
      lang={tagOf(to)}
      className={className}
    >
      {nameOf(to)}
    </a>
  );
}

/** For Suspense fallbacks: the other language's home page. */
export function LanguageHomeLink({
  to,
  className,
}: {
  to: Lang | "en";
  className?: string;
}) {
  return (
    <a
      href={to === "en" ? "/" : pathFor(to, "home")}
      hrefLang={tagOf(to)}
      lang={tagOf(to)}
      className={className}
    >
      {nameOf(to)}
    </a>
  );
}
