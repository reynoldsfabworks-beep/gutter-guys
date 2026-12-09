import Link from "next/link";
import { business } from "@config/business";
import { Actions } from "@/components/intl/Buttons";
import { EnglishOnly } from "@/components/intl/EnglishOnly";
import { PageIntro } from "@/components/layout/PageIntro";
import { QuoteForm } from "@/components/tools/QuoteForm";
import { CallLink } from "@/components/ui/CallLink";
import { Fill } from "@/components/ui/Fill";
import { Keep } from "@/components/ui/Keep";
import { CameraIcon, CheckIcon, PhoneIcon } from "@/components/ui/icons";
import type { Translation } from "@/content/i18n";
import { jobsOnline } from "@/lib/cta";
import { bookLink } from "@/lib/ctaIntl";
import { pathFor } from "@/lib/i18n";

/** The photo quote form in the page's language. Replies come in English. */
export function QuotePage({ t }: { t: Translation }) {
  const copy = t.pages.quote;
  const w = t.quotePage;
  const online = jobsOnline();
  const book = bookLink(t);
  return (
    <>
      <PageIntro
        heading={copy.heading}
        answer={copy.answer}
        eyebrow={t.eyebrow}
        trail={[{ name: copy.title, path: pathFor(t.lang, "quote") }]}
        home={{ name: t.ui.breadcrumbHome, path: pathFor(t.lang, "home") }}
        note={<EnglishOnly t={t} />}
      >
        <Actions t={t} location="quote-intro" book={false} />
      </PageIntro>
      <div className="bg-off-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.6fr_1fr]">
          <QuoteForm source={`${t.lang}-quote-page`} words={t.quoteForm} />
          <aside aria-labelledby="tips" className="grid content-start gap-6">
            {online ? (
              <div className="rounded-card bg-white p-6 ring-1 ring-line">
                <h2 className="text-xl">{w.fasterHeading}</h2>
                <p className="mt-3">
                  {w.fasterBody}{" "}
                  <Link
                    href={book.href}
                    hrefLang={book.english ? "en" : undefined}
                    className="font-semibold underline"
                  >
                    {w.fasterLink}
                  </Link>
                  {book.english ? ` ${t.ui.inEnglish}` : null}
                </p>
              </div>
            ) : null}
            <div className="rounded-card bg-white p-6 ring-1 ring-line">
              <h2 id="tips" className="text-xl">
                {w.tipsHeading}
              </h2>
              <ul className="mt-4 grid gap-3">
                {w.tips.map((tip, i) => (
                  <li key={tip} className="flex gap-3">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-sky">
                      {i === 1 ? (
                        <CameraIcon className="size-4" />
                      ) : (
                        <CheckIcon className="size-4" />
                      )}
                    </span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
            <div className="surface-dark rounded-card bg-navy p-6 text-white">
              <p className="flex items-center gap-2 font-display text-xl">
                <PhoneIcon className="size-5" /> {w.talkHeading}
              </p>
              <p className="mt-2 text-steel-light">
                <Fill
                  text={business.phone.texts ? w.talkBody : w.talkBodyNoText}
                  name={<Keep>{business.name}</Keep>}
                />
              </p>
              <div className="mt-4">
                <CallLink
                  location={`${t.lang}-quote-aside`}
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
