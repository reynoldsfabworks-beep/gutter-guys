import Link from "next/link";
import { FaqList } from "@/components/content/FaqList";
import { Actions } from "@/components/intl/Buttons";
import { EnglishOnly } from "@/components/intl/EnglishOnly";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageIntro } from "@/components/layout/PageIntro";
import { Section } from "@/components/layout/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import { getFaqs, type FaqItem } from "@/content/faq";
import { translatedFaqIds, type Translation } from "@/content/i18n";
import { englishPages, pathFor } from "@/lib/i18n";
import { faqSchema } from "@/lib/schema";

/**
 * The questions in a language, as far as the English FAQ asks them
 * (a question about a service that is off is left out there and here).
 */
export function translatedFaqs(t: Translation): FaqItem[] {
  const english = new Set(getFaqs().map((f) => f.id));
  return translatedFaqIds
    .filter((id) => english.has(id))
    .map((id) => ({
      id,
      question: t.faq.items[id].question,
      answer: [t.faq.items[id].answer],
    }));
}

/** A translated FAQ page; prices and booking questions point to the price page. */
export function FaqPage({ t }: { t: Translation }) {
  const copy = t.pages.faq;
  const w = t.faq;
  const faqs = translatedFaqs(t);
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <PageIntro
        heading={copy.heading}
        answer={copy.answer}
        eyebrow={t.eyebrow}
        trail={[{ name: copy.title, path: pathFor(t.lang, "faq") }]}
        home={{ name: t.ui.breadcrumbHome, path: pathFor(t.lang, "home") }}
        note={<EnglishOnly t={t} />}
      >
        <Actions t={t} location="faq-intro" />
      </PageIntro>
      <section aria-label={copy.title} className="bg-off-white">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
          <FaqList items={faqs} headingLevel={2} />
        </div>
      </section>
      <Section id="more" heading={w.moreHeading}>
        <p className="max-w-3xl text-lg">{w.moreBody}</p>
        <ul className="mt-4 grid gap-2 text-lg">
          <li>
            <Link
              href={pathFor(t.lang, "pricing")}
              className="font-semibold underline"
            >
              {w.pricesLink}
            </Link>
          </li>
          <li>
            <Link
              href={englishPages.faq}
              hrefLang="en"
              className="font-semibold underline"
            >
              {w.englishLink} {t.ui.inEnglish}
            </Link>
          </li>
        </ul>
      </Section>
      <CtaBand
        location={`${t.lang}-faq-cta`}
        heading={t.home.ctaHeading}
        body={t.home.ctaBody}
        actions={<Actions t={t} location="faq-cta" />}
      />
    </>
  );
}
