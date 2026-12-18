import Image from "next/image";
import Link from "next/link";
import { business } from "@config/business";
import { Keep } from "@/components/ui/Keep";

/** The words around the links, so the translated contact pages can reuse it. */
export type FindUsWords = {
  heading: string;
  intro: string;
  google: string;
  review: string;
  /** For screen readers, after a link that opens a new tab. */
  newTab: string;
  qrHeading: string;
  qrBody: string;
  qrAlt: string;
  qrSave: string;
};

export const findUsEn: FindUsWords = {
  heading: "Find us online",
  intro:
    "Read our reviews, see photos of our work, or follow along. Every link opens our own page.",
  google: "See us on Google",
  review: "Leave a Google review",
  newTab: "(opens in a new tab)",
  qrHeading: "Scan with your phone",
  qrBody:
    "Point your phone's camera at the code to open all our links on your phone: call, text, email, reviews and social pages.",
  qrAlt: "QR code that opens thegutter-guys.com/links",
  qrSave: "Save the QR code",
};

/** Other profiles, in the order they show. Google has its own buttons. */
const others = ["yelp", "facebook", "instagram", "nextdoor", "angi"] as const;
const names: Record<(typeof others)[number], string> = {
  yelp: "Yelp",
  facebook: "Facebook",
  instagram: "Instagram",
  nextdoor: "Nextdoor",
  angi: "Angi",
};

const button =
  "flex min-h-14 items-center justify-center rounded-lg px-4 py-3 text-center text-lg font-semibold no-underline transition-colors";
const solid = `${button} bg-navy text-white hover:bg-navy-soft`;
const outline = `${button} border-2 border-navy bg-white text-navy hover:bg-off-white`;

/**
 * Big buttons for every profile set in config/business.ts (an empty link
 * hides its button), and a QR code that opens the /links page, the page
 * the truck magnets' QR code opens. Made by scripts/make-qr.py.
 */
export function FindUsOnline({
  words = findUsEn,
  reviewNote,
}: {
  words?: FindUsWords;
  /** After the review button while it opens the English /review page. */
  reviewNote?: string;
}) {
  const w = words;
  const google = business.profiles.googleBusinessProfile.trim();
  const review = business.googleReviewUrl.trim();
  const profiles = others.filter((k) => business.profiles[k].trim() !== "");
  return (
    <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
      <ul
        className="grid content-start gap-3 sm:grid-cols-2"
        aria-label={w.heading}
      >
        {google ? (
          <li>
            <a
              href={google}
              target="_blank"
              rel="me noopener"
              className={solid}
            >
              {w.google}
              <span className="sr-only"> {w.newTab}</span>
            </a>
          </li>
        ) : null}
        <li>
          {review ? (
            <a href={review} target="_blank" rel="noopener" className={outline}>
              {w.review}
              <span className="sr-only"> {w.newTab}</span>
            </a>
          ) : (
            <Link
              href="/review"
              hrefLang={reviewNote ? "en" : undefined}
              className={outline}
            >
              {w.review}
              {reviewNote ? (
                <span className="font-normal">&nbsp;{reviewNote}</span>
              ) : null}
            </Link>
          )}
        </li>
        {profiles.map((k) => (
          <li key={k}>
            <a
              href={business.profiles[k]}
              target="_blank"
              rel="me noopener"
              className={outline}
            >
              <Keep>{names[k]}</Keep>
              <span className="sr-only"> {w.newTab}</span>
            </a>
          </li>
        ))}
      </ul>
      {/* The words drop below the code when a narrow phone has no room beside it. */}
      <figure className="flex flex-wrap items-center gap-5 rounded-card bg-off-white p-5 ring-1 ring-line">
        <Image
          src="/qr/links.svg"
          alt={w.qrAlt}
          width={148}
          height={148}
          unoptimized
          className="size-32 shrink-0 rounded-md bg-white sm:size-36"
        />
        <figcaption className="grow basis-40">
          <span className="block font-display text-xl">{w.qrHeading}</span>
          <span className="mt-2 block text-muted">{w.qrBody}</span>
          <a
            href="/qr/links.png"
            download="Gutter-Guys-QR-code.png"
            className="mt-3 inline-flex min-h-11 items-center font-semibold underline"
          >
            {w.qrSave}
          </a>
        </figcaption>
      </figure>
    </div>
  );
}
