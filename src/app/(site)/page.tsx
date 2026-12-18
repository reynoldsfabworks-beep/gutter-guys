import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { business } from "@config/business";
import { galleryPhotos, jobPhotos } from "@config/photos";
import { homePageServices } from "@config/services";
import { WaysToSave } from "@/components/content/WaysToSave";
import { FaqList } from "@/components/content/FaqList";
import { HowItWorks } from "@/components/home/HowItWorks";
import { PromoCards } from "@/components/home/PromoCards";
import { ReviewsSection } from "@/components/home/Reviews";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { TrustStrip } from "@/components/home/TrustStrip";
import { CtaBand } from "@/components/layout/CtaBand";
import { Section } from "@/components/layout/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import { BasedIn } from "@/components/business/BasedIn";
import { QuickQuoteCard } from "@/components/tools/QuickQuote";
import { QuoteRequest } from "@/components/tools/QuoteRequest";
import { CallButton, QuoteButton, TextButton } from "@/components/ui/buttons";
import { CheckIcon } from "@/components/ui/icons";
import { TextLink } from "@/components/ui/TextLink";
import { getFaqsById } from "@/content/faq";
import { homeCopy, howItWorks, pages, whyChooseUs } from "@/content/pages";
import { homeNoteFor, homeSeasonFor } from "@/content/seasonal";
import { jobsOnline } from "@/lib/cta";
import { heroChoices, heroPrices } from "@/lib/heroChoices";
import { bayAreaDay } from "@/lib/season";
import { showPlaceholders } from "@/lib/site";
import { publicPromos } from "@/lib/publicPromos";
import { festiveNow } from "@/lib/festive";
import { publicReviews } from "@/lib/publicReviews";
import { sharedCity } from "@/lib/jobPhotos";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { discountHeadline } from "@/lib/seniorMilitary";

const copy = pages.home;

export const metadata = pageMetadata(copy);

/**
 * Today is read inside a cached function, so the page stays static and
 * changes season within the hour after midnight.
 */
async function currentDay(): Promise<string> {
  "use cache";
  cacheLife("hours");
  return bayAreaDay(new Date());
}

/**
 * The home page, kept short: what we do and where (with the estimate form),
 * quick facts, services, what customers say, how it works, price, where we
 * are based (with the map), questions before you call, then call or book.
 */
export default async function HomePage() {
  const reviews = await publicReviews();
  const promos = await publicPromos();
  const festive = await festiveNow();
  const today = await currentDay();
  const season = homeSeasonFor(today);
  const note = homeNoteFor(today);
  const choices = heroChoices(season);
  // Services in season first, then the rest in their usual order.
  const services = [
    ...season.featured.filter((s) => homePageServices.includes(s)),
    ...homePageServices.filter((s) => !season.featured.includes(s)),
  ];
  // Hours and insurance are already in the quick facts strip.
  const why = whyChooseUs()
    .filter(
      (w) =>
        w.title !== "Open 24 hours" && w.title !== business.insurance?.short,
    )
    .slice(0, 4);
  const workPhoto = jobPhotos[0];
  const workPlace = workPhoto ? sharedCity([workPhoto]) : undefined;
  const faqs = getFaqsById(["cost", "book-online", "how-often", "areas"]);

  // Alternate white and off-white down the page, whatever is shown.
  const tones = ["white", "off-white"] as const;
  let n = 0;
  const nextTone = () => tones[n++ % 2];
  const servicesTone = nextTone();
  // The reviews section is hidden on the live site until there is one.
  const reviewsTone =
    reviews.length > 0 || showPlaceholders ? nextTone() : "white";

  return (
    <>
      <JsonLd data={faqSchema(faqs)} />

      <section
        aria-labelledby="hero-heading"
        className="page-top surface-dark relative overflow-hidden bg-navy text-white"
      >
        <div className="mx-auto grid max-w-6xl gap-8 px-4 pt-10 pb-14 sm:px-6 sm:pt-16 sm:pb-20 lg:grid-cols-[1.15fr_1fr] lg:gap-x-12 lg:gap-y-6">
          <div className="lg:self-end">
            {/* One H1: the Google category and base city, then a friendly line. */}
            <h1 id="hero-heading">
              <span className="block text-lg tracking-wide text-sky sm:text-xl">
                {homeCopy.heroKicker}
                <span className="sr-only">{": "}</span>
              </span>
              <span className="mt-3 block text-[2.5rem] leading-[1.04] sm:text-6xl">
                {homeCopy.heroLine}
              </span>
            </h1>
          </div>
          {/* The estimate form: right under the headline on phones, beside it
              on wide screens. */}
          <div
            id="estimate"
            className="surface-light mx-auto w-full max-w-xl scroll-mt-24 text-navy lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-none lg:self-center"
          >
            <QuoteRequest
              source="home-hero"
              compact
              heading={homeCopy.heroFormHeading}
            />
          </div>
          <div className="lg:self-start">
            <p className="max-w-xl font-display text-xl text-white sm:text-2xl">
              {jobsOnline()
                ? season.valueProp
                : (season.valuePropOff ?? season.valueProp)}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <CallButton location="hero" className="text-lg" />
              <TextButton
                location="hero-text"
                tone="dark"
                className="text-lg"
              />
            </div>
            {note ? (
              <p className="mt-6 max-w-xl text-lg text-steel-light">
                <span className="font-semibold text-white">{note.lead}:</span>{" "}
                {note.text}{" "}
                {note.offer && jobsOnline() ? (
                  <Link
                    href={`/book?offer=${note.offer}`}
                    className="font-semibold text-white underline"
                  >
                    See your price and book
                  </Link>
                ) : business.phone.texts ? (
                  <TextLink
                    location="hero-note"
                    body={note.textBody}
                    className="font-semibold text-white underline"
                  >
                    Text us a photo for a price
                  </TextLink>
                ) : (
                  <Link
                    href="/quote?service=handyman"
                    className="font-semibold text-white underline"
                  >
                    Ask for a price
                  </Link>
                )}
                .
              </p>
            ) : null}
          </div>
        </div>
      </section>

      <TrustStrip />
      <PromoCards promos={promos} festive={festive} />

      <Section
        id="services"
        heading={homeCopy.servicesHeading}
        tone={servicesTone}
      >
        <ServicesGrid only={services} wide />
        <p className="mt-6">
          <Link href="/services" className="font-semibold underline">
            See all services
          </Link>
        </p>
      </Section>

      <ReviewsSection reviews={reviews} tone={reviewsTone} />

      <Section id="how" heading={homeCopy.howHeading} tone={nextTone()}>
        <HowItWorks steps={howItWorks} />
      </Section>

      {why.length > 0 ? (
        <Section id="why" heading={homeCopy.whyHeading} tone={nextTone()}>
          <div
            className={
              workPhoto
                ? "grid items-start gap-10 lg:grid-cols-[1fr_22rem]"
                : undefined
            }
          >
            <ul className="grid gap-x-10 gap-y-6 md:grid-cols-2">
              {why.map((item) => (
                <li key={item.title} className="flex gap-4">
                  <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-sky text-navy">
                    <CheckIcon className="size-5" />
                  </span>
                  <span>
                    <span className="block font-display text-xl text-navy">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-muted">{item.body}</span>
                  </span>
                </li>
              ))}
            </ul>
            {workPhoto ? (
              // One real job photo; the gutter page has the rest and a video.
              <figure className="max-w-md lg:max-w-none">
                <Image
                  src={workPhoto.src}
                  width={workPhoto.width}
                  height={workPhoto.height}
                  alt={workPhoto.alt}
                  sizes="(min-width: 1024px) 352px, (min-width: 480px) 448px, 100vw"
                  className="aspect-[4/3] w-full rounded-card object-cover"
                />
                <figcaption className="mt-3 text-muted">
                  From a real Gutter Guys job
                  {workPlace ? ` in ${workPlace.name}, CA` : ""}.{" "}
                  <Link
                    href={
                      galleryPhotos.length > 0
                        ? pages.jobPhotos.path
                        : "/services/gutter-cleaning#results"
                    }
                    className="font-semibold text-navy underline underline-offset-4"
                  >
                    {galleryPhotos.length > 0
                      ? "See all our job photos and videos"
                      : "See more photos"}
                  </Link>
                </figcaption>
              </figure>
            ) : null}
          </div>
        </Section>
      ) : null}

      <Section id="cost" heading={homeCopy.costHeading} tone={nextTone()}>
        <div className="grid gap-10 md:grid-cols-2 md:items-start">
          <div>
            <p className="text-lg">{homeCopy.costBody}</p>
            <WaysToSave className="mt-5" />
            {discountHeadline ? (
              <p className="mt-4">
                <Link href="/pricing#discount" className="underline">
                  {discountHeadline}
                </Link>{" "}
                on a one-time job.
              </p>
            ) : null}
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4">
              <QuoteButton />
              <Link href="/pricing" className="font-semibold underline">
                Full price list
              </Link>
            </div>
          </div>
          <QuickQuoteCard
            id="price-check"
            headingLevel="h3"
            heading={
              jobsOnline() ? season.cardHeading : homeCopy.costPriceHeading
            }
            intro={
              jobsOnline()
                ? heroPrices(choices) ||
                  "Pick the job and enter your ZIP code to see your price and open times."
                : "Pick the job and enter your ZIP code to start. You get a price before any work starts."
            }
            choices={choices}
            className="w-full"
          />
        </div>
      </Section>

      <Section id="area" heading={homeCopy.areasHeading} tone={nextTone()}>
        <BasedIn>
          <p className="mt-3 text-lg" data-answer>
            {copy.answer}
          </p>
        </BasedIn>
      </Section>

      <Section id="faq" heading={homeCopy.faqHeading} tone={nextTone()}>
        <FaqList items={faqs} />
        <p className="mt-6">
          <Link href="/faq" className="font-semibold underline">
            See all questions
          </Link>
        </p>
      </Section>

      <CtaBand location="home-cta" />
    </>
  );
}
