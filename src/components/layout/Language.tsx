import { Suspense } from "react";
import { langs, type Lang } from "@config/languages";
import { LanguageHomeLink, LanguageLink } from "./LanguageLink";

/** A link to another language, safe to use in a prerendered layout. */
export function Language({
  to,
  className,
}: {
  to: Lang | "en";
  className?: string;
}) {
  return (
    <Suspense fallback={<LanguageHomeLink to={to} className={className} />}>
      <LanguageLink to={to} className={className} />
    </Suspense>
  );
}

/** Every language except `current`, English first when on a translated page. */
export const otherLanguages = (current: Lang | "en"): (Lang | "en")[] =>
  (["en", ...langs] as const).filter((l) => l !== current);

/**
 * The other languages as list items, for a <ul> in a menu or footer.
 */
export function LanguageItems({
  current,
  className,
  itemClassName,
}: {
  current: Lang | "en";
  className?: string;
  itemClassName?: string;
}) {
  return (
    <>
      {otherLanguages(current).map((l) => (
        <li key={l} className={itemClassName}>
          <Language to={l} className={className} />
        </li>
      ))}
    </>
  );
}

/** The other languages in a line, split by dots, for the bar above the header. */
export function LanguageLine({
  current,
  className,
}: {
  current: Lang | "en";
  className?: string;
}) {
  return (
    <>
      {otherLanguages(current).map((l, i) => (
        <span key={l}>
          {i > 0 ? <span aria-hidden="true"> · </span> : null}
          <Language to={l} className={className} />
        </span>
      ))}
    </>
  );
}
