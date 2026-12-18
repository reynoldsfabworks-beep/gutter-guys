/** Current month (1-12) in the Bay Area's time zone. */
export function bayAreaMonth(date: Date): number {
  return Number(
    new Intl.DateTimeFormat("en-US", {
      month: "numeric",
      timeZone: "America/Los_Angeles",
    }).format(date),
  );
}

export function bayAreaYear(date: Date): number {
  return Number(
    new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      timeZone: "America/Los_Angeles",
    }).format(date),
  );
}

/** Today's date ("2026-12-24") in the Bay Area's time zone. */
export function bayAreaDay(date: Date): string {
  const part = (type: string) =>
    parts.find((p) => p.type === type)?.value ?? "";
  const parts = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    timeZone: "America/Los_Angeles",
  }).formatToParts(date);
  return `${part("year")}-${part("month")}-${part("day")}`;
}
