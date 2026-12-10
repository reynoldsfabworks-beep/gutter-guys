import Link from "next/link";
import { business } from "@config/business";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageIntro } from "@/components/layout/PageIntro";
import { Section } from "@/components/layout/Section";
import { CallLink } from "@/components/ui/CallLink";
import { FindUsOnline, findUsEn } from "@/components/business/FindUsOnline";
import { LicenseNotice } from "@/components/business/LicenseNotice";
import { MainActions } from "@/components/ui/buttons";
import { BasedIn } from "@/components/business/BasedIn";
import { QuoteRequest } from "@/components/tools/QuoteRequest";
import { basePlace, serviceAreaLine } from "@/lib/nap";
import { quoteFormLive } from "@/lib/email";
import { ClockIcon, MapIcon, PhoneIcon } from "@/components/ui/icons";
import { brandLine, pages } from "@/content/pages";
import { legalNameLine } from "@/lib/format";
import { formatHours } from "@/lib/hours";
import { pageMetadata } from "@/lib/seo";
import { Keep } from "@/components/ui/Keep";

const copy = pages.contact;

export const metadata = pageMetadata(copy);

export default function ContactPage() {
  return (
    <>
      <PageIntro
        heading={copy.heading}
        answer={copy.answer}
        trail={[{ name: "Contact", path: copy.path }]}
      >
        <MainActions location="contact-intro" />
      </PageIntro>

      <Section id="online" heading={findUsEn.heading} intro={findUsEn.intro}>
        <FindUsOnline />
      </Section>

      <Section id="details" heading="How can you reach us?" tone="off-white">
        <div className="grid gap-6 md:grid-cols-2">
          <address className="grid gap-5 rounded-card bg-white p-6 not-italic ring-1 ring-line">
            <p className="font-display text-xl">{brandLine}</p>
            {business.legalName ? (
              <p>
                <span className="block font-semibold">Business name</span>
                {legalNameLine()}
              </p>
            ) : null}
            <p className="flex items-start gap-3">
              <PhoneIcon className="mt-1 size-5 shrink-0" />
              <span>
                <span className="block font-semibold">
                  {business.phone.texts ? "Call or text" : "Phone"}
                </span>
                <CallLink
                  location="contact-details"
                  className="font-display text-2xl text-navy underline decoration-sky decoration-4 underline-offset-4"
                >
                  <Keep>{business.phone.display}</Keep>
                </CallLink>
                {business.phone.texts ? (
                  <a
                    href={`sms:${business.phone.e164}`}
                    className="mt-1 block font-semibold underline"
                  >
                    Send a text
                  </a>
                ) : null}
              </span>
            </p>
            {business.email ? (
              <p>
                <span className="block font-semibold">Email</span>
                <a
                  href={`mailto:${business.email}`}
                  className="text-lg underline"
                >
                  <Keep>{business.email}</Keep>
                </a>
              </p>
            ) : null}
            {business.hours?.length ? (
              <p className="flex items-start gap-3">
                <ClockIcon className="mt-1 size-5 shrink-0" />
                <span>
                  <span className="block font-semibold">Hours</span>
                  {formatHours(business.hours)}
                </span>
              </p>
            ) : null}
            <p className="flex items-start gap-3">
              <MapIcon className="mt-1 size-5 shrink-0" />
              <span>
                <span className="block font-semibold">Service area</span>
                {serviceAreaLine} We come to you; there is no office or shop to
                visit.{" "}
                <Link href="/service-areas" className="underline">
                  All cities we serve
                </Link>
              </span>
            </p>
            <LicenseNotice />
          </address>
          <div id="estimate" className="scroll-mt-24">
            <QuoteRequest
              source="contact"
              compact
              heading={`Get a ${business.freeQuotes ? "free " : ""}estimate`}
            />
            {quoteFormLive() ? (
              <p className="mt-4">
                Have photos of the job?{" "}
                <Link href="/quote" className="font-semibold underline">
                  Use the full form to add them
                </Link>
                .
              </p>
            ) : null}
          </div>
        </div>
      </Section>

      <Section id="area" heading={`Based in ${basePlace}`}>
        <BasedIn />
      </Section>

      <CtaBand location="contact-cta" />
    </>
  );
}
