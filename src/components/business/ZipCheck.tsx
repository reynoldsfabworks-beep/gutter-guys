"use client";

import { useId, useState } from "react";
import { contact } from "@config/contact";
import { trackEvent } from "@/lib/analytics";
import type { ZipReach } from "@/lib/zipReach";
import { Keep } from "@/components/ui/Keep";

const inputClass =
  "block min-h-12 w-36 rounded-lg border-2 border-line bg-white px-3 py-2 text-base text-navy aria-invalid:border-red-700";
const button =
  "inline-flex min-h-12 items-center justify-center rounded-lg bg-navy px-5 font-semibold text-white hover:bg-navy-deep";

type Result = { zip: string; reach: ZipReach } | null;

/**
 * "Do we come to your ZIP?": type a ZIP code, see whether Gutter Guys
 * travels there and what the trip fee is. The ZIP lists load only when
 * someone checks, so the page itself stays light.
 */
export function ZipCheck({
  heading = "Do we come to your ZIP code?",
  feesPublished,
}: {
  heading?: string;
  /** Whether prices are shown on the site (business.pricing.published). */
  feesPublished: boolean;
}) {
  const uid = useId();
  const [zip, setZip] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result>(null);

  async function check(e: React.FormEvent) {
    e.preventDefault();
    const z = zip.trim();
    if (!/^\d{5}$/.test(z)) {
      setResult(null);
      setError("Enter a 5-digit ZIP code.");
      return;
    }
    setError("");
    const { zipReach } = await import("@/lib/zipReach");
    const reach = zipReach(z);
    setResult({ zip: z, reach });
    trackEvent({ name: "Zip Check", props: { result: reach.kind } });
  }

  return (
    <div className="rounded-card bg-white p-5 text-navy ring-1 ring-line sm:p-6">
      <h3 id={`${uid}-h`} className="text-xl font-semibold">
        {heading}
      </h3>
      <form
        onSubmit={check}
        noValidate
        aria-labelledby={`${uid}-h`}
        className="mt-3 flex flex-wrap items-end gap-3"
      >
        <div>
          <label htmlFor={`${uid}-zip`} className="font-semibold">
            ZIP code
          </label>
          <input
            id={`${uid}-zip`}
            name="zip"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={5}
            value={zip}
            onChange={(e) => setZip(e.target.value.replace(/\D/g, ""))}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${uid}-err` : undefined}
            className={`mt-2 ${inputClass}`}
          />
        </div>
        <button type="submit" className={button}>
          Check
        </button>
      </form>
      {error ? (
        <p id={`${uid}-err`} className="mt-2 font-semibold text-red-800">
          {error}
        </p>
      ) : null}
      <div role="status" className="mt-3">
        {result ? (
          <Answer
            zip={result.zip}
            reach={result.reach}
            prices={feesPublished}
          />
        ) : null}
      </div>
    </div>
  );
}

function Answer({
  zip,
  reach,
  prices,
}: {
  zip: string;
  reach: ZipReach;
  prices: boolean;
}) {
  const phone = (
    <a href={`tel:${contact.phone.e164}`} className="font-semibold underline">
      <Keep className="whitespace-nowrap">{contact.phone.display}</Keep>
    </a>
  );
  if (reach.kind === "unknown")
    return (
      <p>
        {zip} is not on our list of ZIP codes. Call or text {phone} and we will
        tell you whether we can make the trip.
      </p>
    );
  const fee =
    reach.kind === "far"
      ? "It is past our trip-fee zones, so the trip fee is quoted with your job."
      : reach.fee === 0
        ? "There is no trip fee."
        : prices
          ? `The trip fee is $${reach.fee}, once per visit.`
          : "A trip fee applies and is included in your quote.";
  return (
    <>
      <p className="font-semibold">
        Yes, we {reach.kind === "far" ? "travel" : "come"} to {zip}. {fee}
      </p>
      <p className="mt-2">
        <a href={`/quote?location=${zip}`} className="font-semibold underline">
          Get a free estimate
        </a>{" "}
        or call or text {phone}.
      </p>
    </>
  );
}
