import type { ReactNode } from "react";

/**
 * Text that phone and browser translators must leave as it is: the business
 * name, phone numbers, the email address and prices. Without this, Google
 * Translate turns "Gutter Guys" into words like "Chicos de la canaleta".
 */
export function Keep({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span translate="no" className={className}>
      {children}
    </span>
  );
}
