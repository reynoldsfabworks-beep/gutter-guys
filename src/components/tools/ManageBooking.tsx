"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { business } from "@config/business";
import { trackEvent } from "@/lib/analytics";
import { dollars } from "@/lib/jobPrice";
import { Fill } from "@/components/ui/Fill";
import { Keep } from "@/components/ui/Keep";
import type { Lang } from "@config/languages";
import { formatDay, formatWindow } from "@/lib/booking";
import {
  bookingEn,
  lowerFirst,
  type BookingWords,
} from "@/content/bookingForm";
import { fill } from "@/content/i18n";

type Loaded = {
  /** "none": the first visit is over and only a repeat plan is left. */
  state: "booked" | "past" | "none";
  day: string;
  window: string;
  services: string[];
  job?: { name: string; total: number };
  plan?: { label: string; name: string };
};

type View =
  | { state: "loading" }
  | Loaded
  | { state: "cancelled"; planStopped: boolean; job: boolean }
  | { state: "error"; message: string };

/**
 * Reads the cancel token from the address after "#" (never sent to the
 * server in the URL), then shows the booking and a cancel button. For a
 * repeat plan the same button stops the plan.
 */
export function ManageBooking({
  demo = false,
  lang,
  words = bookingEn,
  bookPath = "/book",
  quotePath = "/quote",
  sample,
}: {
  demo?: boolean;
  /** A translated page's language; left out on the English page. */
  lang?: Lang;
  words?: BookingWords;
  /** Where "book again" goes. */
  bookPath?: string;
  quotePath?: string;
  /** Preview only: a sample job and plan name in the page's language. */
  sample?: { job: string; plan: string };
}) {
  const w = words.manage;
  const verb = business.phone.texts ? words.verb.callOrText : words.verb.call;
  const [view, setView] = useState<View>({ state: "loading" });
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const tokenRef = useRef("");

  useEffect(() => {
    const token = decodeURIComponent(window.location.hash.slice(1));
    tokenRef.current = token;
    if (demo) {
      const job = `${sample?.job ?? "Gutter cleaning"} ${w.previewSample}`;
      const tz = business.booking?.timeZone ?? "America/Los_Angeles";
      // 8 to 10 am Pacific on a sample day.
      const start = Date.UTC(2026, 11, 10, 16);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time read of the URL after hydration
      setView({
        state: "booked",
        day: formatDay("2026-12-10", words.locale),
        window: formatWindow(
          { start, arrivalEnd: start + 2 * 3600 * 1000 },
          tz,
          words.locale,
        ),
        services: [job],
        job: { name: job, total: 260 },
        plan: {
          label: sample?.plan ?? "Twice a year, spring and fall",
          name: sample?.job ?? "Gutter cleaning",
        },
      });
      return;
    }
    if (!token) {
      setView({ state: "error", message: w.missing });
      return;
    }
    void post(token, "view", false, words, lang).then(setView);
  }, [demo, lang, sample, w, words]);

  useEffect(() => {
    if (view.state !== "loading") headingRef.current?.focus();
  }, [view.state]);

  async function cancel(job: boolean, plan: boolean) {
    setBusy(true);
    const next: View = demo
      ? { state: "cancelled", planStopped: plan, job }
      : await post(tokenRef.current, "cancel", job, words, lang);
    if (next.state === "cancelled" && !demo)
      trackEvent({ name: "Quote Visit Cancelled", props: {} });
    setBusy(false);
    setConfirming(false);
    setView(next);
  }

  const call = (
    <a href={`tel:${business.phone.e164}`} className="font-semibold underline">
      <Keep>{business.phone.display}</Keep>
    </a>
  );

  if (view.state === "loading")
    return (
      <div className="rounded-card bg-white p-6 ring-1 ring-line sm:p-8">
        <p>{w.loading}</p>
      </div>
    );

  if (view.state === "error")
    return (
      <div className="rounded-card bg-white p-6 ring-1 ring-line sm:p-8">
        <h2 ref={headingRef} tabIndex={-1} className="text-2xl">
          {w.errorHeading}
        </h2>
        <p className="mt-3">
          <Fill
            text={w.errorBody}
            message={view.message}
            verb={verb}
            phone={call}
          />
        </p>
      </div>
    );

  if (view.state === "cancelled")
    return (
      <div
        className="rounded-card bg-white p-6 ring-1 ring-line sm:p-8"
        aria-live="polite"
      >
        <h2 ref={headingRef} tabIndex={-1} className="text-2xl">
          {view.planStopped ? w.planStopped : w.cancelled}
        </h2>
        <p className="mt-3">
          {demo ? w.previewNothing : ""}
          <Fill
            text={w.again}
            link={
              <Link
                href={view.job ? bookPath : quotePath}
                className="font-semibold underline"
              >
                {w.againLink}
              </Link>
            }
            verb={verb}
            phone={call}
          />
        </p>
      </div>
    );

  const isJob = Boolean(view.job);
  const what = view.job ? view.job.name : w.quoteVisit;
  const canCancel = view.state === "booked";
  const action = canCancel
    ? view.plan
      ? w.cancelAndStop
      : isJob
        ? w.cancelBooking
        : w.cancelVisit
    : view.plan
      ? w.stopPlan
      : "";

  return (
    <div
      className="rounded-card bg-white p-6 ring-1 ring-line sm:p-8"
      aria-live="polite"
    >
      <h2 ref={headingRef} tabIndex={-1} className="text-2xl">
        {view.state === "none" ? w.planHeading : fill(w.heading, { what })}
      </h2>
      <dl className="mt-4 grid gap-2 text-lg sm:grid-cols-[auto_1fr] sm:gap-x-6">
        {view.state !== "none" ? (
          <>
            {isJob ? null : (
              <>
                <dt className="font-semibold">{w.for}</dt>
                <dd>{view.services.join(", ")}</dd>
              </>
            )}
            <dt className="font-semibold">{w.when}</dt>
            <dd>{fill(w.whenValue, { day: view.day, window: view.window })}</dd>
            {view.job ? (
              <>
                <dt className="font-semibold">{w.price}</dt>
                <dd>
                  <Keep>{dollars(view.job.total)}</Keep>
                </dd>
              </>
            ) : null}
          </>
        ) : null}
        {view.plan ? (
          <>
            <dt className="font-semibold">{w.plan}</dt>
            <dd>
              {fill(w.planValue, {
                name: view.plan.name,
                label: lowerFirst(view.plan.label),
              })}
            </dd>
          </>
        ) : null}
      </dl>
      {!action ? (
        <p className="mt-5">
          <Fill text={w.over} verb={verb} phone={call} />
        </p>
      ) : confirming ? (
        <div className="mt-6 rounded-lg border-2 border-red-700 bg-red-50 p-4">
          <p className="font-semibold text-red-900">
            {fill(w.confirm, { action })}
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => cancel(isJob, Boolean(view.plan))}
              disabled={busy}
              className="inline-flex min-h-12 items-center rounded-lg bg-red-800 px-5 font-semibold text-white hover:bg-red-900 disabled:opacity-70"
            >
              {busy ? w.working : w.yes}
            </button>
            <button
              type="button"
              onClick={() => setConfirming(false)}
              className="inline-flex min-h-12 items-center rounded-lg border-2 border-navy px-5 font-semibold text-navy hover:bg-navy hover:text-white"
            >
              {w.no}
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-6">
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="inline-flex min-h-12 items-center rounded-lg border-2 border-navy px-5 font-semibold text-navy hover:bg-navy hover:text-white"
          >
            {action}
          </button>
          <p className="mt-4">
            <Fill text={w.move} verb={verb} phone={call} />
          </p>
        </div>
      )}
    </div>
  );
}

async function post(
  token: string,
  action: "view" | "cancel",
  job: boolean,
  words: BookingWords,
  lang?: Lang,
): Promise<View> {
  const w = words.manage;
  try {
    const res = await fetch("/api/booking/manage", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ token, action, ...(lang ? { lang } : {}) }),
    });
    const body = (await res.json().catch(() => ({}))) as Partial<Loaded> & {
      ok?: boolean;
      error?: string;
      status?: Loaded["state"];
      planStopped?: boolean;
    };
    if (res.ok && body.ok) {
      if (action === "cancel")
        return {
          state: "cancelled",
          planStopped: Boolean(body.planStopped),
          job,
        };
      return {
        state: body.status ?? "booked",
        day: body.day ?? "",
        window: body.window ?? "",
        services: body.services ?? [],
        ...(body.job ? { job: body.job } : {}),
        ...(body.plan ? { plan: body.plan } : {}),
      };
    }
    const message =
      body.error === "too_late"
        ? w.tooLate
        : body.error === "not_found" || body.error === "bad_token"
          ? w.notFound
          : res.status === 429
            ? w.rate
            : w.failed;
    return { state: "error", message };
  } catch {
    return { state: "error", message: w.offline };
  }
}
