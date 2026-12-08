import { Suspense } from "react";
import { LanguageHomeLink, LanguageLink } from "./LanguageLink";

/** The other-language link, safe to use in a prerendered layout. */
export function Language({
  to,
  className,
}: {
  to: "en" | "es";
  className?: string;
}) {
  return (
    <Suspense fallback={<LanguageHomeLink to={to} className={className} />}>
      <LanguageLink to={to} className={className} />
    </Suspense>
  );
}
