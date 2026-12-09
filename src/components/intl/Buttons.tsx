import type { ReactNode } from "react";
import Link from "next/link";
import { business } from "@config/business";
import type { Translation } from "@/content/i18n";
import { englishTextBody } from "@/lib/textBody";
import { ctaIntl } from "@/lib/ctaIntl";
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

/** The main actions on a translated page: see the price, call, text. */
export function Actions({
  t,
  location,
  service,
  tone = "dark",
  text = true,
  book = true,
}: {
  t: Translation;
  location: string;
  service?: string;
  tone?: "light" | "dark";
  text?: boolean;
  /** Show the main "see prices" button; off on the form pages themselves. */
  book?: boolean;
}) {
  const cta = ctaIntl(t, service);
  return (
    <>
      {book ? (
        <BookButton t={t} href={cta.href} english={cta.english}>
          {cta.label}
        </BookButton>
      ) : null}
      <CallLink
        location={`${t.lang}-${location}`}
        className={`${base} ${outline[tone]}`}
      >
        <PhoneIcon className="size-5" />
        <span>
          {t.ui.callUs}{" "}
          <Keep className="font-display tracking-wide whitespace-nowrap">
            {business.phone.display}
          </Keep>
        </span>
      </CallLink>
      {text && business.phone.texts ? (
        <TextLink
          location={`${t.lang}-${location}-text`}
          body={englishTextBody}
          className={`${base} ${outline[tone]}`}
        >
          <MessageIcon className="size-5" />
          <span>{t.ui.textPhotos}</span>
        </TextLink>
      ) : null}
    </>
  );
}

/** Solid sky button to book or ask for a price. Says when the form is in English. */
export function BookButton({
  t,
  href,
  english,
  children,
  className = "",
}: {
  t: Translation;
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
        {english ? <span className="font-normal"> {t.ui.inEnglish}</span> : null}
      </span>
      <ArrowIcon className="size-5" />
    </Link>
  );
}
