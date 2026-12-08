import type { ReactNode } from "react";
import Link from "next/link";
import { business } from "@config/business";
import { ui } from "@/content/es/ui";
import { ctaEs } from "@/lib/ctaEs";
import { CallLink } from "@/components/ui/CallLink";
import { Keep } from "@/components/ui/Keep";
import { TextLink } from "@/components/ui/TextLink";
import { ArrowIcon, MessageIcon, PhoneIcon } from "@/components/ui/icons";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 py-3 text-base font-semibold no-underline transition-colors";
const solid = "bg-sky text-navy hover:bg-sky-deep";
const outline = {
  light: "border-2 border-navy text-navy hover:bg-navy hover:text-white",
  dark: "border-2 border-white text-white hover:bg-white hover:text-navy",
};

/** The main actions on a Spanish page: see the price, call, text. */
export function AccionesEs({
  location,
  service,
  tone = "dark",
  text = true,
  book = true,
}: {
  location: string;
  service?: string;
  tone?: "light" | "dark";
  text?: boolean;
  /** Show the main "see prices" button; off on the form pages themselves. */
  book?: boolean;
}) {
  const cta = ctaEs(service);
  return (
    <>
      {book ? (
        <BookButtonEs href={cta.href} english={cta.english}>
          {cta.label}
        </BookButtonEs>
      ) : null}
      <CallLink
        location={`es-${location}`}
        className={`${base} ${outline[tone]}`}
      >
        <PhoneIcon className="size-5" />
        <span>
          {ui.callUs}{" "}
          <Keep className="font-display tracking-wide">
            {business.phone.display}
          </Keep>
        </span>
      </CallLink>
      {text && business.phone.texts ? (
        <TextLink
          location={`es-${location}-text`}
          body={ui.textBody}
          className={`${base} ${outline[tone]}`}
        >
          <MessageIcon className="size-5" />
          <span>{ui.textPhotos}</span>
        </TextLink>
      ) : null}
    </>
  );
}

/** Solid sky button to book or ask for a price. Says when the form is in English. */
export function BookButtonEs({
  href,
  english,
  children,
  className = "",
}: {
  href: string;
  english: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      hrefLang={english ? "en" : undefined}
      className={`${base} ${solid} ${className}`}
    >
      <span>
        {children}
        {english ? <span className="font-normal"> {ui.inEnglish}</span> : null}
      </span>
      <ArrowIcon className="size-5" />
    </Link>
  );
}
