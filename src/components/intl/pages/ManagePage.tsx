import { notFound } from "next/navigation";
import { EnglishOnly } from "@/components/intl/EnglishOnly";
import { PageIntro } from "@/components/layout/PageIntro";
import { ManageBooking } from "@/components/tools/ManageBooking";
import type { Translation } from "@/content/i18n";
import { bookingEnvPresent, bookingMode } from "@/lib/bookingStatus";
import { pathFor } from "@/lib/i18n";

/**
 * A customer's own booking in the page's language: see it, cancel it or
 * leave a repeat plan. The link comes in the confirmation email of a
 * booking made on the translated form. Never in search results.
 */
export function ManagePage({ t }: { t: Translation }) {
  const mode = bookingMode();
  // Kept while the database is connected, so old cancel links still work
  // if online booking is turned off.
  if (mode === "off" && !bookingEnvPresent()) notFound();
  const copy = t.pages.bookManage;
  const sample = t.bookingOffers["gutter-cleaning"];
  return (
    <>
      <PageIntro
        heading={copy.heading}
        answer={copy.answer}
        eyebrow={t.eyebrow}
        note={<EnglishOnly t={t} />}
      />
      <div className="bg-off-white">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
          <ManageBooking
            demo={mode === "demo"}
            lang={t.lang}
            words={t.bookingForm}
            bookPath={pathFor(t.lang, "book")}
            quotePath={pathFor(t.lang, "quote")}
            sample={{
              job: t.offers["gutter-cleaning"]?.name ?? "",
              plan: sample?.plans?.["twice-a-year"] ?? "",
            }}
          />
        </div>
      </div>
    </>
  );
}
