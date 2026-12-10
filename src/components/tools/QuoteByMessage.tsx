"use client";

import { useEffect, useId, useRef, useState } from "react";
import { business } from "@config/business";
import { trackEvent } from "@/lib/analytics";
import { ESTIMATE_SUBJECT } from "@/lib/estimateSubject";
import { serviceOptions } from "@/lib/quoteSchema";
import { Keep } from "@/components/ui/Keep";
import { MessageIcon } from "@/components/ui/icons";

type Errors = { service?: string; location?: string };
type Via = "text" | "email";

const inputClass =
  "mt-2 block min-h-12 w-full rounded-lg border-2 border-line bg-white px-3 py-2 text-base text-navy aria-invalid:border-red-700";
const primary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-sky px-5 font-semibold text-navy hover:bg-sky-deep";
const secondary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border-2 border-navy bg-white px-5 font-semibold text-navy hover:bg-off-white";

/**
 * The estimate form while the site cannot send email itself (no
 * RESEND_API_KEY yet). The visitor fills in the job and where, and the form
 * opens their own messaging or email app with it all written out, addressed
 * to us, so they can add photos and press send. Nothing is sent by the site
 * and nothing is stored. Once email is on, QuoteRequest shows the full form
 * instead.
 */
export function QuoteByMessage({
  source,
  defaultService = "",
  heading,
}: {
  source: string;
  defaultService?: string;
  heading: string;
}) {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const formRef = useRef<HTMLFormElement>(null);
  const [service, setService] = useState(defaultService);
  const [errors, setErrors] = useState<Errors>({});
  const [opened, setOpened] = useState<Via | null>(null);
  // Text first on phones; email first on computers, which often can't text.
  const [emailFirst, setEmailFirst] = useState(false);
  const canEmail = Boolean(business.email);

  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- one-time read after hydration */
    setEmailFirst(canEmail && !window.matchMedia("(pointer: coarse)").matches);
    // Carry over ?service= and ?location= from links and the ZIP code box.
    const params = new URLSearchParams(window.location.search);
    const s = params.get("service");
    if (s && serviceOptions.some((o) => o.value === s)) setService(s);
    /* eslint-enable react-hooks/set-state-in-effect */
    const place = params.get("location")?.trim().slice(0, 120);
    const field = formRef.current?.elements.namedItem("location");
    if (place && field instanceof HTMLInputElement && !field.value)
      field.value = place;
  }, [canEmail]);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const submitter = (e.nativeEvent as SubmitEvent).submitter;
    const via: Via =
      submitter?.getAttribute("value") === "email" ? "email" : "text";
    const data = new FormData(form);
    const get = (k: string) =>
      String(data.get(k) ?? "")
        .trim()
        .slice(0, 1000);
    const name = get("name");
    const location = get("location");
    const details = get("details");

    const next: Errors = {};
    if (!service) next.service = "Please choose what you need done.";
    if (!location) next.location = "Please tell us your city or ZIP code.";
    setErrors(next);
    if (next.service || next.location) {
      const first = next.service ? "service" : "location";
      requestAnimationFrame(() => document.getElementById(id(first))?.focus());
      return;
    }

    const job = serviceOptions.find((o) => o.value === service)?.label ?? "";
    const lines = [
      `Hi ${business.name}, I would like a free estimate.`,
      `Name: ${name || "(not given)"}`,
      `Job: ${job}`,
      `City or ZIP: ${location}`,
      ...(details ? [`Details: ${details}`] : []),
    ];
    let href: string;
    if (via === "email" && business.email) {
      const subject = `${ESTIMATE_SUBJECT}: ${job}, ${location}`.slice(0, 150);
      href = `mailto:${business.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
      trackEvent({
        name: "Email Click",
        props: { location: `${source}-form` },
      });
    } else {
      // "?&body=" works in both iPhone and Android messaging apps.
      href = `sms:${business.phone.e164}?&body=${encodeURIComponent(lines.join("\n"))}`;
      trackEvent({ name: "Text Click", props: { location: `${source}-form` } });
    }
    setOpened(via);
    window.location.href = href;
  }

  const textButton = (
    <button
      key="text"
      type="submit"
      name="via"
      value="text"
      className={emailFirst ? secondary : primary}
    >
      <MessageIcon className="size-5" />
      Send as a text
    </button>
  );
  const emailButton = canEmail ? (
    <button
      key="email"
      type="submit"
      name="via"
      value="email"
      className={emailFirst ? primary : secondary}
    >
      Send as an email
    </button>
  ) : null;

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      aria-labelledby={id("heading")}
      className="@container grid gap-5 rounded-card bg-white p-5 text-navy ring-1 ring-line sm:p-6"
    >
      <div>
        <h2 id={id("heading")} className="text-2xl sm:text-3xl">
          {heading}
        </h2>
        <p className="mt-2 text-muted">
          Tell us the job and where, and we reply with a price.
        </p>
      </div>

      <div className="grid gap-5 @sm:grid-cols-2">
        <div>
          <label htmlFor={id("service")} className="font-semibold">
            What do you need done?
          </label>
          <select
            id={id("service")}
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            aria-invalid={errors.service ? true : undefined}
            aria-describedby={errors.service ? id("service-error") : undefined}
            className={inputClass}
          >
            <option value="">Choose a service</option>
            {serviceOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <FieldError id={id("service-error")} message={errors.service} />
        </div>
        <div>
          <label htmlFor={id("location")} className="font-semibold">
            City or ZIP code
          </label>
          <input
            id={id("location")}
            name="location"
            autoComplete="postal-code"
            maxLength={120}
            aria-invalid={errors.location ? true : undefined}
            aria-describedby={
              errors.location ? id("location-error") : undefined
            }
            className={inputClass}
          />
          <FieldError id={id("location-error")} message={errors.location} />
        </div>
        <div className="@sm:col-span-2">
          <label htmlFor={id("name")} className="font-semibold">
            Your name <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id={id("name")}
            name="name"
            autoComplete="name"
            maxLength={100}
            className={inputClass}
          />
        </div>
        <div className="@sm:col-span-2">
          <label htmlFor={id("details")} className="font-semibold">
            Anything we should know?{" "}
            <span className="font-normal text-muted">(optional)</span>
          </label>
          <textarea
            id={id("details")}
            name="details"
            rows={3}
            maxLength={1000}
            placeholder="For example: two-story house, gutters overflowing in front"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <div className="flex flex-wrap gap-3">
          {emailFirst ? [emailButton, textButton] : [textButton, emailButton]}
        </div>
        <p className="mt-3 text-sm text-muted">
          Opens your {canEmail ? "messages or email app" : "messages app"} with
          this filled in. Add a few photos if you can, then press send.
        </p>
        <p role="status" className={opened ? "mt-3 font-semibold" : undefined}>
          {opened ? (
            <>
              Your {opened === "text" ? "messages" : "email"} app should be open
              now. Press send there. Nothing opened? Call or text{" "}
              <a href={`tel:${business.phone.e164}`} className="underline">
                <Keep className="whitespace-nowrap">
                  {business.phone.display}
                </Keep>
              </a>
              .
            </>
          ) : null}
        </p>
      </div>
    </form>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1 font-semibold text-red-800">
      {message}
    </p>
  );
}
