import { cacheLife } from "next/cache";
import { festiveTheme } from "@config/promos";
import { promoToday } from "./promos";

/** True on the days the holiday look shows (config/promos.ts), "2026-12-24". */
export function festiveOn(
  today: string,
  theme: { starts: string; ends: string } | null = festiveTheme,
): boolean {
  return !!theme && theme.starts <= today && today <= theme.ends;
}

/**
 * Whether the holiday look shows today. Read inside a cached function, so
 * pages stay static; it is checked again every hour, so the look comes and
 * goes within an hour of midnight, like the promotions.
 */
export async function festiveNow(): Promise<boolean> {
  "use cache";
  cacheLife("hours");
  return festiveOn(promoToday());
}
