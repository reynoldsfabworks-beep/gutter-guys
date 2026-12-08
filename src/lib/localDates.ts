/**
 * Dates in the translated pages' languages. Most come from the browser's
 * own words (Intl), but Chrome ships without Punjabi month and day names
 * and would print "M12 9, Wed", so Punjabi dates are spelled out here, in
 * the same words Safari and the server use. Same text on the server and in
 * the browser, so the page does not change after it loads.
 */

const PA_DAYS = [
  "ਐਤਵਾਰ",
  "ਸੋਮਵਾਰ",
  "ਮੰਗਲਵਾਰ",
  "ਬੁੱਧਵਾਰ",
  "ਵੀਰਵਾਰ",
  "ਸ਼ੁੱਕਰਵਾਰ",
  "ਸ਼ਨੀਵਾਰ",
];
const PA_MONTHS = [
  "ਜਨਵਰੀ",
  "ਫ਼ਰਵਰੀ",
  "ਮਾਰਚ",
  "ਅਪ੍ਰੈਲ",
  "ਮਈ",
  "ਜੂਨ",
  "ਜੁਲਾਈ",
  "ਅਗਸਤ",
  "ਸਤੰਬਰ",
  "ਅਕਤੂਬਰ",
  "ਨਵੰਬਰ",
  "ਦਸੰਬਰ",
];

const isPunjabi = (locale: string) => /^pa(-|$)/.test(locale);
const noon = (date: string) => new Date(`${date}T12:00:00Z`);

/** "Thursday, December 10" for a YYYY-MM-DD date. */
export function localDay(date: string, locale: string): string {
  const d = noon(date);
  if (isPunjabi(locale))
    return `${PA_DAYS[d.getUTCDay()]}, ${d.getUTCDate()} ${PA_MONTHS[d.getUTCMonth()]}`;
  return d.toLocaleDateString(locale, {
    weekday: "long",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** "December 2027" for a YYYY-MM-DD date. */
export function localMonth(date: string, locale: string): string {
  const d = noon(date);
  if (isPunjabi(locale))
    return `${PA_MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  return d.toLocaleDateString(locale, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** "November 1" for a YYYY-MM-DD date. */
export function localMonthDay(date: string, locale: string): string {
  const d = noon(date);
  if (isPunjabi(locale))
    return `${d.getUTCDate()} ${PA_MONTHS[d.getUTCMonth()]}`;
  return d.toLocaleDateString(locale, {
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
