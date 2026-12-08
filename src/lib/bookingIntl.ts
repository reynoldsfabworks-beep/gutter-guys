import type { Lang } from "@config/languages";
import { getOffer } from "./jobPrice";
import { localOffers } from "./localOffers";
import { translations } from "@/content/translations";
import { pathFor } from "./i18n";

/**
 * A translated booking page's words, for the server: the customer's
 * confirmation email, the open times and the cancel page. Owner emails stay
 * in English.
 */
export function bookingLang(lang: Lang) {
  const t = translations[lang];
  const offers = localOffers(t);
  const offer = (id: string) => offers.find((o) => o.id === id);
  return {
    lang,
    t,
    w: t.bookingForm,
    /** For dates and times: Arabic keeps Western digits ("ar-u-nu-latn"). */
    locale: t.bookingForm.locale,
    offers,
    /** The job's name in the language, or the English one. */
    jobName: (offerId: string, english: string) =>
      offer(offerId)?.name ?? english,
    /** A repeat plan's name in the language, found by its English name. */
    planLabel: (offerId: string, english: string) => {
      const id = getOffer(offerId)?.plans?.find((p) => p.label === english)?.id;
      return offer(offerId)?.plans?.find((p) => p.id === id)?.label ?? english;
    },
    /** A service's name in the language, by slug. */
    serviceName: (slug: string, english: string) =>
      t.services[slug]?.name ?? english,
    bookPath: pathFor(lang, "book"),
    managePath: pathFor(lang, "bookManage"),
  };
}

export type BookingLang = ReturnType<typeof bookingLang>;
