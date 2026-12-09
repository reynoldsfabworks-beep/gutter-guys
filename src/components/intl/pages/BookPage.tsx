import Link from "next/link";
import { business } from "@config/business";
import { homeZones, tripFees } from "@config/offers";
import { Actions } from "@/components/intl/Buttons";
import { EnglishOnly } from "@/components/intl/EnglishOnly";
import { PageIntro } from "@/components/layout/PageIntro";
import { JobBookingForm } from "@/components/tools/JobBookingForm";
import { QuoteForm } from "@/components/tools/QuoteForm";
import { CallLink } from "@/components/ui/CallLink";
import { Fill } from "@/components/ui/Fill";
import { Keep } from "@/components/ui/Keep";
import { CheckIcon, PhoneIcon } from "@/components/ui/icons";
import { fill, type Translation } from "@/content/i18n";
import { bookingMode } from "@/lib/bookingStatus";
import { pathFor } from "@/lib/i18n";
import { dollars } from "@/lib/jobPrice";
import { localOffers } from "@/lib/localOffers";
import { promoDeals } from "@/lib/promoDiscount";
import { publicPromos } from "@/lib/publicPromos";
import { zoneMiles } from "@/lib/zipZones";

const windowHours = (business.booking?.arrivalWindowMinutes ?? 120) / 60;
const nearMiles = zoneMiles[Math.max(...homeZones) - 1];

/** The words for a translated booking page, as its <title> and intro. */
export function bookCopy(t: Translation) {
  // With booking off, the page is the photo quote form, like the English one.
  return bookingMode() === "off" ? t.pages.quote : t.pages.book;
}

/**
 * The online booking form in the page's language, with the booking terms
 * translated beside it. Jacob said the lawyer approved this on Dec 8, 2026
 * (docs/LEGAL_REVIEW.md, section 20). Calls, texts and visits stay in
 * English, and the English terms are the ones that control.
 */
export async function BookPage({ t }: { t: Translation }) {
  const mode = bookingMode();
  const online = mode !== "off";
  const copy = bookCopy(t);
  const w = t.bookPage;
  const deals = online ? promoDeals(await publicPromos()) : [];
  const fees = ([2, 3, 4] as const)
    .filter((z) => tripFees[z] > 0)
    .map((z) =>
      fill(w.tripFee, {
        fee: dollars(tripFees[z]),
        miles: String(zoneMiles[z - 1]),
      }),
    );
  const points = [
    ...w.points.map((p) => fill(p, { hours: String(windowHours) })),
    ...(fees.length > 0
      ? [
          fill(w.tripPoint, {
            near: String(nearMiles),
            city: business.baseCity,
            fees: fees.join(t.lang === "zh" ? "、" : ", "),
          }),
        ]
      : []),
  ];
  const verbing = business.phone.texts
    ? w.termsVerbing.callOrText
    : w.termsVerbing.call;
  const terms = w.terms.map((s) =>
    fill(s, {
      miles: String(zoneMiles[0]),
      city: business.baseCity,
      hours: String(windowHours),
      free: business.freeQuotes ? w.termsFree : "",
      verbing,
    }),
  );
  const promise = business.local[t.lang]?.guarantee;
  return (
    <>
      <PageIntro
        heading={copy.heading}
        answer={copy.answer}
        eyebrow={t.eyebrow}
        trail={[
          {
            name: online ? w.trail : copy.title,
            path: pathFor(t.lang, "book"),
          },
        ]}
        home={{ name: t.ui.breadcrumbHome, path: pathFor(t.lang, "home") }}
        note={<EnglishOnly t={t} />}
      >
        <Actions t={t} location="book-intro" book={false} />
      </PageIntro>
      <div className="bg-off-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.6fr_1fr]">
          {online ? (
            <JobBookingForm
              demo={mode === "demo"}
              deals={deals}
              lang={t.lang}
              words={{
                ...t.bookingForm,
                quoteMessages: t.quoteForm.messages,
              }}
              offerList={localOffers(t)}
              links={{
                quote: pathFor(t.lang, "quote"),
                terms: "#booking-terms",
                privacy: "/privacy",
                book: pathFor(t.lang, "book"),
                manage: pathFor(t.lang, "bookManage"),
                english: ["privacy"],
              }}
              promise={promise}
            />
          ) : (
            <QuoteForm source={`${t.lang}-book-page`} words={t.quoteForm} />
          )}
          <aside
            aria-labelledby={online ? "book-how" : undefined}
            aria-label={online ? undefined : t.quotePage.talkHeading}
            className="grid content-start gap-6"
          >
            {online ? (
              <>
                <div className="rounded-card bg-white p-6 ring-1 ring-line">
                  <h2 id="book-how" className="text-xl">
                    {w.howHeading}
                  </h2>
                  <ul className="mt-4 grid gap-3">
                    {points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-sky">
                          <CheckIcon className="size-4" />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <section
                  id="booking-terms"
                  aria-labelledby="booking-terms-heading"
                  className="scroll-mt-24 rounded-card bg-white p-6 ring-1 ring-line"
                >
                  <h2 id="booking-terms-heading" className="text-xl">
                    {w.termsHeading}
                  </h2>
                  <p className="mt-3 text-steel">{w.termsIntro}</p>
                  <ul className="mt-4 grid list-disc gap-2 ps-5">
                    {terms.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                  <p className="mt-4">
                    <Link
                      href="/terms#booking"
                      hrefLang="en"
                      className="font-semibold underline"
                    >
                      {w.termsFull}
                    </Link>
                  </p>
                </section>
              </>
            ) : null}
            <div className="surface-dark rounded-card bg-navy p-6 text-white">
              <p className="flex items-center gap-2 font-display text-xl">
                <PhoneIcon className="size-5" />{" "}
                {online ? w.notListedHeading : t.quotePage.talkHeading}
              </p>
              <p className="mt-2 text-steel-light">
                {online ? (
                  <Fill
                    text={
                      business.phone.texts ? w.notListed : w.notListedNoText
                    }
                    link={
                      <Link
                        href={pathFor(t.lang, "quote")}
                        className="text-white underline"
                      >
                        {w.notListedLink}
                      </Link>
                    }
                    phone={<Keep>{business.phone.display}</Keep>}
                  />
                ) : (
                  <Fill
                    text={
                      business.phone.texts
                        ? t.quotePage.talkBody
                        : t.quotePage.talkBodyNoText
                    }
                    name={<Keep>{business.name}</Keep>}
                  />
                )}
              </p>
              <div className="mt-4">
                <CallLink
                  location={`${t.lang}-book-aside`}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-sky px-5 py-3 font-semibold text-navy no-underline hover:bg-sky-deep"
                >
                  <PhoneIcon className="size-5" />
                  <span>
                    {t.ui.callUs}{" "}
                    <Keep className="whitespace-nowrap">
                      {business.phone.display}
                    </Keep>
                  </span>
                </CallLink>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
