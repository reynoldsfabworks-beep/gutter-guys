import { festiveNow } from "@/lib/festive";

/**
 * An empty marker that turns on the holiday look in globals.css (lights on
 * the header and footer, snowflakes on the page tops). Each layout puts it
 * before the header; it renders nothing outside the season.
 */
export async function FestiveMark() {
  return (await festiveNow()) ? (
    <span className="festive-on" hidden data-festive="" />
  ) : null;
}
