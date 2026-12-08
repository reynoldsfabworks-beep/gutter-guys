"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { business } from "@config/business";
import { handyman } from "@config/services";
import { trackEvent } from "@/lib/analytics";
import { dollars, type JobQuote } from "@/lib/jobPrice";
import {
  NOT_SURE,
  quoteMessages,
  quoteSchema,
  type QuoteMessageKey,
} from "@/lib/quoteSchema";
import { FieldError, inputClass } from "./BookingForm";
import { Fill } from "@/components/ui/Fill";
import { Keep } from "@/components/ui/Keep";
import type { Lang } from "@config/languages";
import { languages } from "@config/languages";
import { bookingEn, type BookingWords } from "@/content/bookingForm";
import { fill } from "@/content/i18n";

type Field = "name" | "phone" | "consent";

/** The saved price as plain text, for the owner's email. */
function priceText(quote: JobQuote, zip: string, lang?: Lang): string {
  return [
    "Saved a price on the website. Not booked yet.",
    ...(lang
      ? [`Saved on the ${languages[lang].englishName} booking page.`]
      : []),
    "",
    `${quote.offer.name} (${quote.size})`,
    ...quote.lines.map((l) => `- ${l.label}: ${dollars(l.amount)}`),
    `- Trip fee: ${dollars(quote.tripFee)}`,
    `${quote.plan ? `Each visit (${quote.plan.label.toLowerCase()})` : "Total"}: ${dollars(quote.total)}`,
    `ZIP code: ${zip}`,
  ].join("\n");
}

/**
 * For people who see their price but are not ready to pick a time: leave a
 * name and a phone or email, and the owner gets the price by email, like a
 * quote request. It sits inside the booking form, so it is not a form of
 * its own: its fields have no names and its button does not submit.
 */
export function SavePrice({
  quote,
  ownerQuote = quote,
  zip,
  demo = false,
  lang,
  words = bookingEn,
  privacy = "/privacy",
  privacyEnglish = false,
}: {
  quote: JobQuote;
  /** The same price in English, for the owner's email. */
  ownerQuote?: JobQuote;
  /** Five-digit ZIP code of the home. */
  zip: string;
  demo?: boolean;
  /** A translated booking page's language. */
  lang?: Lang;
  words?: BookingWords;
  privacy?: string;
  /** The privacy link opens an English page. */
  privacyEnglish?: boolean;
}) {
  const w = words.savePrice;
  const uid = useId();
  const id = (f: string) => `${uid}-${f}`;
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">(
    "idle",
  );

  const verb = business.phone.texts ? words.verb.callOrText : words.verb.call;
  const verbYou = business.phone.texts
    ? words.verbYou.callOrText
    : words.verbYou.call;
  // The quote form's messages, in the page's language when it has them.
  const say = (m: string) => {
    const key = (Object.keys(quoteMessages) as QuoteMessageKey[]).find(
      (k) => quoteMessages[k] === m,
    );
    return key && lang ? (words.quoteMessages?.[key] ?? m) : m;
  };

  async function save() {
    const fields = {
      name,
      phone,
      email: email.trim(),
      location: zip,
      service:
        quote.offer.service ?? (handyman.enabled ? handyman.slug : NOT_SURE),
      message: priceText(ownerQuote, zip, lang),
      consent: consent ? "yes" : "",
      company: "",
      source: lang ? `${lang}-saved-price` : "saved-price",
    };
    const parsed = quoteSchema.safeParse(fields);
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const i of parsed.error.issues) {
        const f = String(i.path[0]);
        const field: Field | null =
          f === "name"
            ? "name"
            : f === "phone" || f === "email"
              ? "phone"
              : f === "consent"
                ? "consent"
                : null;
        if (field) next[field] ??= say(i.message);
      }
      setErrors(next);
      return;
    }
    setErrors({});
    if (demo) {
      setStatus("sent");
      return;
    }
    setStatus("sending");
    try {
      const body = new FormData();
      for (const [k, v] of Object.entries(fields)) body.set(k, v);
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { Accept: "application/json" },
        body,
      });
      if (!res.ok) throw new Error(String(res.status));
      trackEvent({ name: "Price Saved", props: { offer: quote.offer.id } });
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent")
    return (
      <p
        role="status"
        className="mt-4 rounded-lg border-2 border-navy bg-white p-4 font-semibold"
      >
        {demo
          ? w.previewSent
          : fill(w.sent, { name: business.name, verb: verbYou })}
      </p>
    );

  const onEnter = (e: React.KeyboardEvent) => {
    // Enter here saves the price instead of submitting the booking.
    if (e.key === "Enter") {
      e.preventDefault();
      void save();
    }
  };

  return (
    <details className="mt-4 rounded-lg border-2 border-line bg-white p-4">
      <summary className="cursor-pointer font-semibold">{w.summary}</summary>
      <div className="mt-3 grid gap-4">
        <p className="text-muted">
          <Fill
            text={w.intro}
            name={<Keep>{business.name}</Keep>}
            verb={verbYou}
          />
        </p>
        <div>
          <label htmlFor={id("name")} className="font-semibold">
            {w.name}{" "}
            <span className="font-normal text-steel">{words.required}</span>
          </label>
          <input
            id={id("name")}
            autoComplete="name"
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={onEnter}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? `${id("name")}-error` : undefined}
            className={inputClass}
          />
          <FieldError id={`${id("name")}-error`} message={errors.name} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={id("phone")} className="font-semibold">
              {w.phone}
            </label>
            <input
              id={id("phone")}
              type="tel"
              autoComplete="tel"
              maxLength={30}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              onKeyDown={onEnter}
              aria-invalid={errors.phone ? true : undefined}
              aria-describedby={`${id("contact")}-hint${errors.phone ? ` ${id("phone")}-error` : ""}`}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor={id("email")} className="font-semibold">
              {w.email}
            </label>
            <input
              id={id("email")}
              type="email"
              autoComplete="email"
              maxLength={200}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={onEnter}
              aria-describedby={`${id("contact")}-hint`}
              className={inputClass}
            />
          </div>
        </div>
        <p id={`${id("contact")}-hint`} className="-mt-2 text-sm text-steel">
          {w.contactHint}
        </p>
        <FieldError id={`${id("phone")}-error`} message={errors.phone} />
        <div className="flex items-start gap-3">
          <input
            id={id("consent")}
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={
              errors.consent ? `${id("consent")}-error` : undefined
            }
            className="mt-1 size-6 shrink-0 accent-navy"
          />
          <label htmlFor={id("consent")}>
            <Fill text={w.consent} name={<Keep>{business.name}</Keep>} />{" "}
            <Link
              href={privacy}
              hrefLang={privacyEnglish ? "en" : undefined}
              className="underline"
            >
              {w.privacy}
            </Link>
          </label>
        </div>
        <FieldError id={`${id("consent")}-error`} message={errors.consent} />
        <div>
          <button
            type="button"
            onClick={() => void save()}
            disabled={status === "sending"}
            className="inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-navy px-5 font-semibold text-navy hover:bg-navy hover:text-white disabled:opacity-60"
          >
            {status === "sending" ? w.saving : w.save}
          </button>
          {status === "failed" ? (
            <p role="alert" className="mt-2 font-semibold text-red-800">
              <Fill
                text={w.failed}
                verb={verb}
                phone={<Keep>{business.phone.display}</Keep>}
              />
            </p>
          ) : null}
        </div>
      </div>
    </details>
  );
}
