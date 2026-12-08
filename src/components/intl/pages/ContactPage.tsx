import { business } from "@config/business";
import { FindUsOnline } from "@/components/business/FindUsOnline";
import { Actions, BookButton } from "@/components/intl/Buttons";
import { EnglishOnly } from "@/components/intl/EnglishOnly";
import { joinSentences } from "@/components/intl/meta";
import { basedLine } from "@/components/intl/SiteFooter";
import { PageIntro } from "@/components/layout/PageIntro";
import { Section } from "@/components/layout/Section";
import { CallLink } from "@/components/ui/CallLink";
import { Fill } from "@/components/ui/Fill";
import { Keep } from "@/components/ui/Keep";
import { TextLink } from "@/components/ui/TextLink";
import { ClockIcon, MapIcon, PhoneIcon } from "@/components/ui/icons";
import type { Translation } from "@/content/i18n";
import { ctaIntl } from "@/lib/ctaIntl";
import { isAlwaysOpen } from "@/lib/hours";
import { pathFor } from "@/lib/i18n";
import { englishTextBody } from "@/lib/textBody";

/** How to reach us, in the page's language, with the plain note that we speak English. */
export function ContactPage({ t }: { t: Translation }) {
  const copy = t.pages.contact;
  const w = t.contact;
  const quote = ctaIntl(t, "handyman");
  return (
    <>
      <PageIntro
        heading={copy.heading}
        answer={copy.answer}
        eyebrow={t.eyebrow}
        trail={[{ name: copy.title, path: pathFor(t.lang, "contact") }]}
        home={{ name: t.ui.breadcrumbHome, path: pathFor(t.lang, "home") }}
        note={<EnglishOnly t={t} detail />}
      >
        <Actions t={t} location="contact-intro" />
      </PageIntro>

      <Section id="online" heading={w.findUs.heading} intro={w.findUs.intro}>
        <FindUsOnline
          words={{ ...w.findUs, newTab: t.ui.newTab }}
          reviewNote={t.ui.inEnglish}
        />
      </Section>

      <Section id="details" heading={w.heading} tone="off-white">
        <div className="grid gap-6 md:grid-cols-2">
          <address className="grid gap-5 rounded-card bg-white p-6 not-italic ring-1 ring-line">
            <p className="font-display text-xl">
              <Keep>{business.name}</Keep>
            </p>
            {business.legalName ? (
              <p>
                <span className="block font-semibold">{w.legalName}</span>
                <Fill
                  text={w.operatingAs}
                  legal={<Keep>{business.legalName}</Keep>}
                  name={<Keep>{business.name}</Keep>}
                />
              </p>
            ) : null}
            <p className="flex items-start gap-3">
              <PhoneIcon className="mt-1 size-5 shrink-0" />
              <span>
                <span className="block font-semibold">
                  {business.phone.texts ? w.callOrText : w.phone}
                </span>
                <CallLink
                  location={`${t.lang}-contact-details`}
                  className="font-display text-2xl text-navy underline decoration-sky decoration-4 underline-offset-4"
                >
                  <Keep>{business.phone.display}</Keep>
                </CallLink>
                {business.phone.texts ? (
                  <TextLink
                    location={`${t.lang}-contact-details-text`}
                    body={englishTextBody}
                    className="mt-1 block font-semibold underline"
                  >
                    {t.ui.textPhotos}
                  </TextLink>
                ) : null}
              </span>
            </p>
            {business.email ? (
              <p>
                <span className="block font-semibold">{w.email}</span>
                <a
                  href={`mailto:${business.email}`}
                  className="text-lg underline"
                >
                  <Keep>{business.email}</Keep>
                </a>
              </p>
            ) : null}
            {isAlwaysOpen(business.hours) ? (
              <p className="flex items-start gap-3">
                <ClockIcon className="mt-1 size-5 shrink-0" />
                <span>
                  <span className="block font-semibold">{w.hours}</span>
                  {t.ui.openAlways}
                </span>
              </p>
            ) : null}
            <p className="flex items-start gap-3">
              <MapIcon className="mt-1 size-5 shrink-0" />
              <span>
                <span className="block font-semibold">{w.where}</span>
                {joinSentences(t, [basedLine(t), t.home.noOffice])}
              </span>
            </p>
          </address>
          <div className="surface-dark rounded-card bg-navy p-6 text-white">
            <h3 className="text-2xl">{w.writeHeading}</h3>
            <p className="mt-3 text-steel-light">
              {business.email ? (
                <Fill
                  text={w.writeBody}
                  email={<Keep>{business.email}</Keep>}
                />
              ) : (
                w.writeBodyNoEmail
              )}
            </p>
            {business.phone.texts ? (
              <p className="mt-3 text-steel-light">{t.ui.textBodyNote}</p>
            ) : null}
            <div className="mt-6">
              <BookButton t={t} href={quote.href} english={quote.english}>
                {w.openForm}
              </BookButton>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
