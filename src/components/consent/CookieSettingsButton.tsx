"use client";

import { openConsentSettings } from "@/lib/consent";

/** Reopens the analytics choice panel. */
export function CookieSettingsButton({
  className = "",
  label = "Cookie settings",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <button type="button" onClick={openConsentSettings} className={className}>
      {label}
    </button>
  );
}
