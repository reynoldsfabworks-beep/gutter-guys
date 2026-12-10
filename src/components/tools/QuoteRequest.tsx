import { business } from "@config/business";
import type { Translation } from "@/content/i18n";
import { quoteFormLive } from "@/lib/email";
import { Actions } from "@/components/intl/Buttons";
import { CallButton, TextButton } from "@/components/ui/buttons";
import { Keep } from "@/components/ui/Keep";
import { QuoteForm } from "./QuoteForm";

const box = "rounded-card bg-white p-6 ring-1 ring-line sm:p-8";

/**
 * The photo quote form, or, while quote email is not set up, a box that
 * asks people to text or call instead. Without email the form can only
 * fail, so nobody types out a request that never arrives. Server only:
 * it reads the email settings at build time.
 */
export function QuoteRequest({
  source = "quote-page",
  defaultService,
  t,
  compact,
  heading,
}: {
  source?: string;
  defaultService?: string;
  /** A translated page's words; English without it. */
  t?: Translation;
  /** The short form, for the home page hero (see QuoteForm). */
  compact?: boolean;
  /** A heading for the form; the text-us box has its own. */
  heading?: string;
}) {
  if (quoteFormLive())
    return (
      <QuoteForm
        source={source}
        defaultService={defaultService}
        words={t?.quoteForm}
        compact={compact}
        heading={heading}
      />
    );
  const id = `${source}-reach-us`;
  return t ? (
    <TranslatedBox t={t} id={id} source={source} />
  ) : (
    <EnglishBox id={id} location={`${source}-fallback`} />
  );
}

function EnglishBox({ id, location }: { id: string; location: string }) {
  const phone = (
    <a href={`tel:${business.phone.e164}`} className="font-semibold underline">
      <Keep className="whitespace-nowrap">{business.phone.display}</Keep>
    </a>
  );
  return (
    <section aria-labelledby={id} className={box}>
      <h2 id={id} className="text-2xl">
        {business.phone.texts ? "Text us your photos" : "Call us for a price"}
      </h2>
      <p className="mt-3">
        {business.phone.texts ? (
          <>
            Text a few photos of the job and your city or ZIP code to {phone},
            and we will reply with a price. Or call and we will take your
            details over the phone.
          </>
        ) : (
          <>Call {phone} and we will take your details over the phone.</>
        )}
      </p>
      {business.email ? (
        <p className="mt-3">
          You can also email photos to{" "}
          <a href={`mailto:${business.email}`} className="underline">
            <Keep>{business.email}</Keep>
          </a>
          .
        </p>
      ) : null}
      <div className="mt-6 flex flex-wrap gap-3">
        <TextButton location={`${location}-text`} />
        <CallButton location={location} outline="light" />
      </div>
    </section>
  );
}

function TranslatedBox({
  t,
  id,
  source,
}: {
  t: Translation;
  id: string;
  source: string;
}) {
  const w = t.quoteForm;
  // Actions adds the language to the front itself.
  const prefix = `${t.lang}-`;
  const where = source.startsWith(prefix)
    ? source.slice(prefix.length)
    : source;
  return (
    <section aria-labelledby={id} className={box}>
      <h2 id={id} className="text-2xl">
        {business.phone.texts ? (
          t.ui.textPhotos
        ) : (
          <>
            {t.ui.callUs}{" "}
            <Keep className="whitespace-nowrap">{business.phone.display}</Keep>
          </>
        )}
      </h2>
      <p className="mt-3 font-semibold">{t.server.unavailable}</p>
      <p className="mt-1">
        {w.failBefore}{" "}
        <a
          href={`tel:${business.phone.e164}`}
          className="font-semibold underline"
        >
          <Keep className="whitespace-nowrap">{business.phone.display}</Keep>
        </a>{" "}
        {w.failAfter}
      </p>
      {business.phone.texts ? (
        <p className="mt-3">{t.ui.textBodyNote}</p>
      ) : null}
      {business.email ? (
        <p className="mt-3">
          <span className="block font-semibold">{t.contact.email}</span>
          <a href={`mailto:${business.email}`} className="underline">
            <Keep>{business.email}</Keep>
          </a>
        </p>
      ) : null}
      <div className="mt-6 flex flex-wrap gap-3">
        <Actions
          t={t}
          location={`${where}-fallback`}
          tone="light"
          book={false}
        />
      </div>
    </section>
  );
}
