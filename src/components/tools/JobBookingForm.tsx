"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { business } from "@config/business";
import { enabledServices } from "@config/services";
import {
  jobsDoneBy,
  neighborDiscount,
  offers,
  prepayYear,
  referral,
  secondPlan,
  seniorMilitaryDiscount,
  tripFees,
  type Offer,
} from "@config/offers";
import type { Lang } from "@config/languages";
import { trackEvent } from "@/lib/analytics";
import {
  addMonths,
  buildIcs,
  candidateSlots,
  formatDay,
  formatMonth,
  formatWindow,
  slotsByDay,
  type JobLength,
} from "@/lib/booking";
import { jobSchema, translateBookingMessage } from "@/lib/bookingSchema";
import { prepayFor } from "@/lib/homePlans";
import {
  bestPromo,
  promoSavingLabel,
  type PromoDeal,
} from "@/lib/promoDiscount";
import {
  MAX_SQFT,
  MIN_SQFT,
  dollars,
  formatMinutes,
  fromPrice,
  inSeason,
  planAllowed,
  priceText,
  quoteJob,
  seasonText,
  type JobInput,
  type JobQuote,
  type QuoteError,
} from "@/lib/jobPrice";
import { discountOff } from "@/lib/seniorMilitary";
import { workPromise } from "@/lib/workPromise";
import { zipZone } from "@/lib/zipZones";
import { FieldError, TextField, cardClass, inputClass } from "./BookingForm";
import { SavePrice } from "./SavePrice";
import { Fill } from "@/components/ui/Fill";
import { Keep } from "@/components/ui/Keep";
import {
  bookingEn,
  lowerFirst,
  type BookingWords,
} from "@/content/bookingForm";
import { fill } from "@/content/i18n";

type PublicSlot = {
  id: string;
  date: string;
  day: string;
  window: string;
  /** We already have a job in this ZIP code that day. */
  nearby?: boolean;
};
type SlotState =
  | { status: "idle"; list: PublicSlot[] }
  | { status: "loading"; list: PublicSlot[] }
  | { status: "ready"; list: PublicSlot[] }
  | { status: "error"; list: PublicSlot[]; message: string };

type Field =
  | "offer"
  | "size"
  | "option"
  | "qty"
  | "extra"
  | "plan"
  | "zip"
  | "slot"
  | "name"
  | "phone"
  | "email"
  | "street"
  | "city"
  | "notes"
  | "gift"
  | "consent";
const fieldOrder: Field[] = [
  "offer",
  "size",
  "option",
  "qty",
  "extra",
  "plan",
  "zip",
  "slot",
  "name",
  "phone",
  "email",
  "street",
  "city",
  "notes",
  "gift",
  "consent",
];
type Errors = Partial<Record<Field, string>>;

type Booked = {
  token: string;
  neighbor: string | null;
  slot: PublicSlot;
  address: string;
  job: {
    name: string;
    size: string;
    lines: { label: string; amount: number }[];
    tripFee: number;
    total: number;
    length: string;
    plan?: { label: string; perVisit: number };
    savings?: { label: string; amount: number }[];
    prepaid?: { visits: number; perVisit: number; total: number };
    gift?: { code: string; balance: number };
  };
  /** The customer's own referral code, for their share link. */
  refCode?: string;
  /** "December 2027", when they asked for a due-again text. */
  remindAround?: string;
  emailed: boolean;
  ics: { uid: string; start: number; end: number };
};

/** "a year", "6 months" */
const inAbout = (months: number, w: BookingWords) =>
  months === 12
    ? w.form.inAboutYear
    : months % 12 === 0
      ? fill(w.form.inAboutYears, { n: months / 12 })
      : fill(w.form.inAboutMonths, { n: months });

const sms = `sms:${business.phone.e164}`;

/** The form's messages for problems the price check finds. */
const quoteMessages = (
  w: BookingWords,
): Record<QuoteError, [Field, string]> => ({
  offer: ["offer", w.errors.offer],
  size: [
    "size",
    fill(w.errors.size, {
      min: MIN_SQFT.toLocaleString(w.locale),
      max: MAX_SQFT.toLocaleString(w.locale),
    }),
  ],
  option: ["option", w.errors.option],
  qty: ["qty", w.errors.qty],
  extra: ["extra", w.errors.extra],
  plan: ["plan", w.errors.plan],
  plan_zone: ["plan", fill(w.errors.planZone, { city: business.baseCity })],
  zone: ["zip", w.errors.zone],
});

/** Offer to preselect from ?offer= or ?service=. */
function offerFromUrl(
  params: URLSearchParams,
  list: Offer[],
): Offer | undefined {
  const id = params.get("offer");
  if (id) return list.find((o) => o.id === id);
  const service = params.get("service");
  return service ? list.find((o) => o.service === service) : undefined;
}

/** Where the form's links go. Translated pages link to their own pages. */
export type BookingLinks = {
  /** The photo quote form. */
  quote: string;
  /** The booking terms the consent box agrees to. */
  terms: string;
  privacy: string;
  /** This booking page, for neighbor and referral links. */
  book: string;
  /** The page that cancels a booking; the token goes after "#". */
  manage: string;
  /** Links that open an English page from a translated one. */
  english?: ("quote" | "terms" | "privacy")[];
};

const englishLinks: BookingLinks = {
  quote: "/quote",
  terms: "/terms#booking",
  privacy: "/privacy",
  book: "/book",
  manage: "/quote/manage",
};

/** The owner's promise, in the page's language. */
export type PromiseWords = { short: string; detail: string };

/** A fresh form for an offer: its defaults, nothing chosen yet. */
function freshInput(o: Offer): JobInput {
  const m = o.measure;
  return {
    offer: o.id,
    stories: m.kind === "home" ? 1 : undefined,
    sqft: undefined,
    option: undefined,
    qty: m.kind === "count" || m.kind === "hours" ? m.default : undefined,
    extras: {},
    plan: o.planOnly ? (o.plans?.[0]?.id ?? "") : "",
  };
}

function sampleSlots(
  job: JobLength,
  zip: string,
  locale: string,
): PublicSlot[] {
  const b = business.booking;
  if (!b) return [];
  const all = candidateSlots(b, Date.now(), job);
  // Preview only: pretend we already work near this ZIP on the third day.
  const near = zip ? [...new Set(all.map((s) => s.date))][2] : undefined;
  return all.map((s) => ({
    id: s.id,
    date: s.date,
    day: formatDay(s.date, locale),
    window: formatWindow(s, b.timeZone, locale),
    ...(s.date === near ? { nearby: true } : {}),
  }));
}

/**
 * Book a job online at its price: choose the service, describe the job and
 * see the price as you go, pick a day and arrival window, then add the
 * address. The server prices the job again before it is booked. In `demo`
 * mode (preview builds) the times are samples and nothing is saved.
 */
/** "07:30" -> 450 */
const clockMinutes = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

export function JobBookingForm({
  demo = false,
  deals = [],
  lang,
  words = bookingEn,
  offerList,
  links = englishLinks,
  promise,
}: {
  demo?: boolean;
  /** Promotions with money off running today (owner page, Promotions tab). */
  deals?: PromoDeal[];
  /** A translated booking page's language; left out on the English page. */
  lang?: Lang;
  words?: BookingWords;
  /** The offers in the page's language (src/lib/localOffers.ts). */
  offerList?: Offer[];
  links?: BookingLinks;
  /** The owner's promise in the page's language, if it has one. */
  promise?: PromiseWords;
}) {
  const uid = useId();
  const fieldId = (name: string) => `${uid}-${name}`;
  const b = business.booking;
  const w = words;
  const f = w.form;
  const list = offerList ?? offers;
  const getOffer = (id: string) => list.find((o) => o.id === id);
  // English prices with the English words; other languages with theirs.
  const quoteOpts = offerList
    ? { offers: offerList, words: w.quote, locale: w.locale }
    : {};
  const seasonOpts = offerList
    ? { locale: w.locale, words: w.quote }
    : undefined;
  const messages = quoteMessages(w);
  const verb = business.phone.texts ? w.verb.callOrText : w.verb.call;
  const english = (k: "quote" | "terms" | "privacy") =>
    links.english?.includes(k) ? "en" : undefined;

  const [input, setInput] = useState<JobInput>({ offer: "", extras: {} });
  const [zip, setZip] = useState("");
  const [neighbor, setNeighbor] = useState("");
  /** A friend's referral code from ?ref=. */
  const [friendRef, setFriendRef] = useState("");
  const [slots, setSlots] = useState<SlotState>({ status: "idle", list: [] });
  const [day, setDay] = useState("");
  const [slotId, setSlotId] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "failed">("idle");
  const [failMessage, setFailMessage] = useState("");
  const [booked, setBooked] = useState<Booked | null>(null);
  /** Pay for the plan's first year up front. */
  const [prepay, setPrepay] = useState(false);
  const [senior, setSenior] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const bookedRef = useRef<HTMLHeadingElement>(null);

  const offer = getOffer(input.offer);
  // Business jobs (dumpster areas) say "property" where home jobs say "home".
  const place = enabledServices.find((s) => s.slug === offer?.service)
    ?.forBusinesses
    ? "property"
    : "home";
  const zip5 = /^\d{5}/.test(zip) ? zip.slice(0, 5) : "";
  const zone = zip5 ? zipZone(zip5) : null;
  const priced = offer
    ? quoteJob({ ...input, zip: zip5 || undefined }, quoteOpts)
    : null;
  const quote = priced?.ok ? priced.quote : null;
  // The year paid up front, before any second-plan saving (the server
  // works out the exact amount).
  const year =
    quote?.plan && prepayYear
      ? prepayFor(quote.total, quote.plan.everyWeeks)
      : null;
  const prepaying = prepay && Boolean(year);
  const minutes = quote?.minutes ?? 0;
  const length: JobLength | null = minutes
    ? { workMinutes: minutes, doneBy: jobsDoneBy }
    : null;
  // No arrival window leaves enough daylight for a job this long.
  const tooLong =
    b && length
      ? !b.startTimes.some(
          (t) =>
            clockMinutes(t) + length.workMinutes <= clockMinutes(length.doneBy),
        )
      : false;
  // A running promotion that takes money off this job; the server takes the
  // same amount off when the job is booked. One limited to jobs done by a
  // day drops off when a later day is picked.
  const pickedDate = slots.list.find((s) => s.id === slotId)?.date;
  const deal =
    quote && !tooLong
      ? bestPromo(deals, quote.offer.id, quote.total, pickedDate)
      : null;
  // Senior, military or first responder: one discount per job, so it shows
  // in place of a promotion that saves less. One-time jobs only.
  const seniorOff =
    senior && quote && !quote.plan && !tooLong ? discountOff(quote.total) : 0;
  const useSenior = seniorOff > (deal?.amount ?? 0);

  // Read ?offer=, ?service=, ?plan=, ?location=, ?neighbor= and ?ref= once.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const o = offerFromUrl(params, list);
    const planId = params.get("plan") ?? "";
    const plan = o?.plans?.some((p) => p.id === planId) ? planId : undefined;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time read of the URL after hydration
    if (o) setInput({ ...freshInput(o), ...(plan ? { plan } : {}) });
    const place = params.get("location")?.trim() ?? "";
    if (/^\d{5}(-\d{4})?$/.test(place)) setZip(place.slice(0, 5));
    const n = params.get("neighbor")?.trim() ?? "";
    if (/^v_[0-9a-f]{20}\.[A-Za-z0-9_-]{16}$/.test(n)) setNeighbor(n);
    const r = params.get("ref")?.trim() ?? "";
    if (/^r_[0-9a-f]{20}$/.test(r)) setFriendRef(r);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- read once
  }, []);

  const loadSlots = useCallback(
    async (job: JobLength, zipCode: string) => {
      setSlots((s) => ({ status: "loading", list: s.list }));
      let list: PublicSlot[] = [];
      if (demo) {
        list = sampleSlots(job, zipCode, w.locale);
      } else {
        try {
          const res = await fetch(
            `/api/booking/slots?minutes=${job.workMinutes}${zipCode ? `&zip=${zipCode}` : ""}${lang ? `&lang=${lang}` : ""}`,
            { headers: { Accept: "application/json" } },
          );
          const body = (await res.json().catch(() => ({}))) as {
            ok?: boolean;
            slots?: PublicSlot[];
          };
          if (!res.ok || !body.ok || !body.slots) {
            setSlots({
              status: "error",
              list: [],
              message:
                res.status === 429 ? w.errors.rate : w.errors.slotsFailed,
            });
            return;
          }
          list = body.slots;
        } catch {
          setSlots({
            status: "error",
            list: [],
            message: w.errors.slotsOffline,
          });
          return;
        }
      }
      setSlots({ status: "ready", list });
      setDay((d) =>
        list.some((s) => s.date === d) ? d : (list[0]?.date ?? ""),
      );
      setSlotId((id) => (list.some((s) => s.id === id) ? id : ""));
    },
    [demo, lang, w],
  );

  // Open times depend on how long the job takes: reload when that changes.
  useEffect(() => {
    if (!minutes || tooLong) return;
    const t = setTimeout(
      () => void loadSlots({ workMinutes: minutes, doneBy: jobsDoneBy }, zip5),
      350,
    );
    return () => clearTimeout(t);
  }, [minutes, tooLong, loadSlots, zip5]);

  useEffect(() => {
    if (booked) bookedRef.current?.focus();
  }, [booked]);

  function choose(o: Offer) {
    setInput(freshInput(o));
    setErrors({});
  }

  const set = (patch: Partial<JobInput>) =>
    setInput((prev) => ({ ...prev, ...patch }));
  const setExtra = (id: string, n: number) =>
    setInput((prev) => ({ ...prev, extras: { ...prev.extras, [id]: n } }));

  if (!b) return null;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next: Errors = {};
    if (!offer) next.offer = messages.offer[1];
    const check = offer
      ? quoteJob({ ...input, zip: zip5 || undefined }, quoteOpts)
      : null;
    if (check && !check.ok) {
      const [field, message] = messages[check.error];
      next[field] = message;
    }
    if (!zip5)
      next.zip = place === "home" ? w.errors.zipHome : w.errors.zipProperty;
    if (tooLong) next.qty = w.errors.tooLong;
    const data = new FormData(e.currentTarget);
    const text = (k: string) => String(data.get(k) ?? "");
    const parsed = jobSchema.safeParse({
      kind: "job",
      job: {
        offer: input.offer,
        stories: input.stories,
        sqft: input.sqft,
        option: input.option,
        qty: input.qty,
        extras: input.extras ?? {},
        plan: input.plan ?? "",
      },
      slot: slotId,
      neighbor,
      ref: friendRef,
      name: text("name"),
      phone: text("phone"),
      email: text("email").trim(),
      street: text("street"),
      city: text("city"),
      zip: zip5,
      notes: text("notes"),
      consent: text("consent"),
      remind: text("remind"),
      prepay: prepaying ? "yes" : "",
      discount: text("discount"),
      gift: text("gift"),
      company: text("company"),
      ...(lang ? { lang } : {}),
    });
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0]) as Field;
        if (fieldOrder.includes(key))
          next[key] ??= translateBookingMessage(issue.message, w.messages);
      }
    }
    if (Object.keys(next).length > 0 || !parsed.success || !quote) {
      setErrors(next);
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setErrors({});
    setStatus("sending");

    if (demo) {
      const d = parsed.data;
      const slot = slots.list.find((s) => s.id === slotId) ?? {
        id: d.slot,
        date: "",
        day: "",
        window: "",
      };
      const months = quote.offer.remindMonths;
      const promoOff = deal?.amount ?? 0;
      const afterPromo = quote.total - promoOff;
      const friendOff =
        friendRef && referral
          ? Math.min(
              afterPromo,
              Math.round((afterPromo * referral.friendPercent) / 100),
            )
          : 0;
      const seniorAmount =
        d.discount === "yes" && !quote.plan ? discountOff(quote.total) : 0;
      const seniorWins = seniorAmount > promoOff + friendOff;
      const savings = seniorWins
        ? [{ label: w.savings.seniorMilitary, amount: seniorAmount }]
        : [
            ...(deal
              ? [
                  {
                    label: promoSavingLabel(deal.deal.headline, w),
                    amount: promoOff,
                  },
                ]
              : []),
            ...(friendOff
              ? [{ label: w.savings.friend, amount: friendOff }]
              : []),
          ];
      setBooked({
        token: "",
        neighbor: null,
        slot,
        ...(referral ? { refCode: `r_${"0".repeat(20)}` } : {}),
        ...(d.remind === "yes" && months && !quote.plan && slot.date
          ? {
              remindAround: formatMonth(addMonths(slot.date, months), w.locale),
            }
          : {}),
        address: `${d.street}, ${d.city}, ${business.state} ${d.zip}`,
        job: {
          name: quote.offer.name,
          size: quote.size,
          lines: quote.lines,
          tripFee: quote.tripFee,
          total: seniorWins
            ? quote.total - seniorAmount
            : afterPromo - friendOff,
          length: formatMinutes(quote.minutes, w.quote),
          ...(quote.plan
            ? { plan: { label: quote.plan.label, perVisit: quote.total } }
            : {}),
          ...(savings.length > 0 ? { savings } : {}),
          ...(prepaying && year ? { prepaid: year } : {}),
        },
        emailed: false,
        ics: { uid: "preview@gutter-guys", start: 0, end: 0 },
      });
      setStatus("idle");
      return;
    }

    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(parsed.data),
      });
      const body = (await res.json().catch(() => ({}))) as Partial<Booked> & {
        ok?: boolean;
        error?: string;
        issues?: { path: string; message: string }[];
      };
      if (res.ok && body.ok && body.token && body.slot && body.job) {
        trackEvent({
          name: "Job Booked",
          props: { offer: quote.offer.id, plan: quote.plan?.id ?? "once" },
        });
        setBooked(body as Booked);
        setStatus("idle");
        return;
      }
      setStatus("idle");
      const fail = (field: Field, message: string) => {
        setErrors({ [field]: message });
        requestAnimationFrame(() => summaryRef.current?.focus());
      };
      if (res.status === 409) {
        fail("slot", w.errors.taken);
        if (length) await loadSlots(length, zip5);
        return;
      }
      if (body.error === "outside_area") return fail("zip", messages.zone[1]);
      if (body.error === "plan_zone")
        return fail("plan", messages.plan_zone[1]);
      if (body.error === "gift") return fail("gift", w.errors.gift);
      if (body.error === "too_long") return fail("qty", w.errors.tooLong);
      if (res.status === 400 && body.issues) {
        const next2: Errors = {};
        for (const i of body.issues)
          if (fieldOrder.includes(i.path as Field))
            next2[i.path as Field] ??= translateBookingMessage(
              i.message,
              w.messages,
            );
        setErrors(next2);
        requestAnimationFrame(() => summaryRef.current?.focus());
        return;
      }
      setFailMessage(
        res.status === 429
          ? w.errors.rate
          : res.status === 503 && body.error === "busy"
            ? w.errors.busy
            : w.errors.notBooked,
      );
      setStatus("failed");
    } catch {
      setFailMessage(w.errors.offline);
      setStatus("failed");
    }
  }

  if (booked)
    return (
      <BookedPanel
        booked={booked}
        demo={demo}
        headingRef={bookedRef}
        prep={getOffer(input.offer)?.prep}
        words={w}
        links={links}
      />
    );

  const errorList = fieldOrder
    .filter((k) => errors[k])
    .map((k) => [k, errors[k]!] as const);
  const describedBy = (name: Field, hint?: boolean) =>
    [
      errors[name] ? `${fieldId(name)}-error` : "",
      hint ? `${fieldId(name)}-hint` : "",
    ]
      .filter(Boolean)
      .join(" ") || undefined;
  // Seasonal jobs (holiday lights) only on days in their season.
  const days = slotsByDay(
    offer?.season
      ? slots.list.filter((s) => inSeason(offer, s.date))
      : slots.list,
  );
  const season = offer ? seasonText(offer, seasonOpts) : null;
  const chosen = slots.list.find((s) => s.id === slotId);
  const m = offer?.measure;
  const zoneNote =
    zip5 && zone === null
      ? messages.zone[1]
      : zone && tripFees[zone] > 0
        ? fill(f.tripFeeFor, { zip: zip5, fee: dollars(tripFees[zone]) })
        : zone
          ? fill(f.noTripFee, { zip: zip5 })
          : "";
  const phoneLink = (
    <a href={`tel:${business.phone.e164}`} className="underline">
      <Keep>{business.phone.display}</Keep>
    </a>
  );

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="grid gap-6">
      {demo ? (
        <p className="rounded-lg border-2 border-dashed border-steel bg-white p-4">
          <strong>{f.previewStrong}</strong> {f.previewBody}
        </p>
      ) : null}

      <div ref={summaryRef} tabIndex={-1} aria-live="assertive">
        {errorList.length > 0 ? (
          <div className="rounded-lg border-2 border-red-700 bg-red-50 p-4">
            <h2 className="font-display text-lg text-red-900">
              {errorList.length === 1 ? f.checkOne : f.checkMany}
            </h2>
            <ul className="mt-2 grid gap-1">
              {errorList.map(([k, msg]) => (
                <li key={k}>
                  <a href={`#${fieldId(k)}`} className="text-red-900 underline">
                    {msg}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>

      {friendRef && referral ? (
        <p className="rounded-lg border-2 border-navy bg-white p-4">
          <strong>{f.friendStrong}</strong>{" "}
          {fill(f.friendBody, { pct: referral.friendPercent })}
        </p>
      ) : null}

      {neighbor && neighborDiscount > 0 ? (
        <p className="rounded-lg border-2 border-navy bg-white p-4">
          <strong>{f.neighborStrong}</strong>{" "}
          <Fill
            text={f.neighborBody}
            amount={<Keep>{dollars(neighborDiscount)}</Keep>}
          />
        </p>
      ) : null}

      {/* Step 1 */}
      <section aria-labelledby={fieldId("step1")} className={cardClass}>
        <h2 id={fieldId("step1")} className="text-2xl">
          {f.step1}
        </h2>
        <fieldset
          className="mt-4"
          aria-describedby={
            errors.offer ? `${fieldId("offer")}-error` : undefined
          }
        >
          <legend className="sr-only">{f.serviceLegend}</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {list
              // Quiet jobs show only when their link picked them.
              .filter((o) => !o.quiet || o.id === input.offer)
              .map((o, i) => (
                <label
                  key={o.id}
                  className="flex min-h-12 cursor-pointer items-start gap-3 rounded-lg border-2 border-line px-4 py-3 has-checked:border-navy has-checked:bg-off-white"
                >
                  <input
                    id={i === 0 ? fieldId("offer") : undefined}
                    type="radio"
                    name="offer"
                    value={o.id}
                    checked={input.offer === o.id}
                    onChange={() => choose(o)}
                    className="mt-1 size-5 shrink-0 accent-navy"
                  />
                  <span>
                    <span className="block font-semibold">{o.name}</span>
                    <span className="block text-sm text-muted">
                      <Fill
                        text={o.planOnly ? f.fromVisit : f.from}
                        price={<Keep>{dollars(fromPrice(o))}</Keep>}
                      />
                      {o.season
                        ? fill(f.bookedSeason, {
                            season: seasonText(o, seasonOpts) ?? "",
                          })
                        : ""}
                    </span>
                  </span>
                </label>
              ))}
          </div>
          <FieldError id={`${fieldId("offer")}-error`} message={errors.offer} />
        </fieldset>
        <p className="mt-4 text-muted">
          <Fill
            text={f.notListed}
            link={
              <Link
                href={links.quote}
                hrefLang={english("quote")}
                className="font-semibold underline"
              >
                {f.notListedLink}
              </Link>
            }
          />
        </p>
      </section>

      {/* Step 2 */}
      {offer && m ? (
        <section aria-labelledby={fieldId("step2")} className={cardClass}>
          <h2 id={fieldId("step2")} className="text-2xl">
            {f.step2}
          </h2>
          <p className="mt-2 text-muted">{offer.blurb}</p>

          <div className="mt-5 grid gap-6">
            {m.kind === "home" ? (
              <>
                <fieldset>
                  <legend className="font-semibold">{f.stories}</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {([1, 2, 3] as const).map((n) => (
                      <label
                        key={n}
                        className="flex min-h-12 cursor-pointer items-center gap-2 rounded-lg border-2 border-line px-4 has-checked:border-navy has-checked:bg-off-white"
                      >
                        <input
                          type="radio"
                          name="stories"
                          checked={input.stories === n}
                          onChange={() => set({ stories: n })}
                          className="size-5 accent-navy"
                        />
                        {fill(n === 1 ? w.quote.storyOne : w.quote.storyMany, {
                          n,
                        })}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div>
                  <label htmlFor={fieldId("size")} className="font-semibold">
                    {f.homeSize}{" "}
                    <span className="font-normal text-steel">{w.required}</span>
                  </label>
                  <input
                    id={fieldId("size")}
                    inputMode="numeric"
                    maxLength={6}
                    value={input.sqft ?? ""}
                    onChange={(e) => {
                      const v = e.target.value.replace(/\D/g, "");
                      set({ sqft: v ? Number(v) : undefined });
                    }}
                    aria-invalid={errors.size ? true : undefined}
                    aria-describedby={describedBy("size", true)}
                    className={`${inputClass} max-w-xs`}
                  />
                  <p
                    id={`${fieldId("size")}-hint`}
                    className="mt-1 text-sm text-steel"
                  >
                    {f.homeSizeHint}
                  </p>
                  <FieldError
                    id={`${fieldId("size")}-error`}
                    message={errors.size}
                  />
                </div>
              </>
            ) : m.kind === "choice" ? (
              <fieldset
                aria-describedby={
                  errors.option ? `${fieldId("option")}-error` : undefined
                }
              >
                <legend className="font-semibold">{m.label}</legend>
                <div className="mt-2 grid gap-2">
                  {m.options.map((o, i) => (
                    <label
                      key={o.id}
                      className="flex min-h-12 cursor-pointer items-center justify-between gap-3 rounded-lg border-2 border-line px-4 py-2 has-checked:border-navy has-checked:bg-off-white"
                    >
                      <span className="flex items-center gap-3">
                        <input
                          id={i === 0 ? fieldId("option") : undefined}
                          type="radio"
                          name="option"
                          checked={input.option === o.id}
                          onChange={() => set({ option: o.id })}
                          className="size-5 shrink-0 accent-navy"
                        />
                        {o.label}
                      </span>
                      <span className="font-semibold">
                        <Keep>{dollars(o.price)}</Keep>
                      </span>
                    </label>
                  ))}
                </div>
                <FieldError
                  id={`${fieldId("option")}-error`}
                  message={errors.option}
                />
              </fieldset>
            ) : (
              <div>
                <label htmlFor={fieldId("qty")} className="font-semibold">
                  {/* "Length of fence (feet)", but not "Windows (windows)". */}
                  {m.kind === "count" &&
                  !m.label.toLowerCase().includes(m.units.toLowerCase())
                    ? fill(f.countLabel, { label: m.label, units: m.units })
                    : m.label}
                </label>
                <Stepper
                  id={fieldId("qty")}
                  value={input.qty ?? m.default}
                  min={m.min}
                  max={m.max}
                  step={m.kind === "count" && m.max > 100 ? 10 : 1}
                  onChange={(n) => set({ qty: n })}
                  describedBy={describedBy("qty", true)}
                  invalid={Boolean(errors.qty)}
                  words={f}
                />
                <p
                  id={`${fieldId("qty")}-hint`}
                  className="mt-1 text-sm text-steel"
                >
                  {m.kind === "hours"
                    ? fill(f.hoursHint, {
                        rate: dollars(m.rate),
                        min: m.min,
                        max: m.max,
                      })
                    : m.first === m.each
                      ? fill(f.eachHint, {
                          price: priceText(m.first),
                          unit: m.unit,
                          min: m.min,
                          max: m.max,
                          units: m.units,
                        })
                      : fill(f.firstHint, {
                          first: priceText(m.first),
                          unit: m.unit,
                          each: priceText(m.each),
                        })}
                  {m.kind === "count" && m.hint ? ` ${m.hint}` : ""}
                </p>
                <FieldError
                  id={`${fieldId("qty")}-error`}
                  message={errors.qty}
                />
              </div>
            )}

            {offer.extras.length > 0 ? (
              <fieldset>
                <legend className="font-semibold">
                  {f.addToJob}{" "}
                  <span className="font-normal text-steel">{w.optional}</span>
                </legend>
                <div className="mt-2 grid gap-2">
                  {offer.extras.map((x) => {
                    const n = input.extras?.[x.id] ?? 0;
                    return (
                      <div
                        key={x.id}
                        className="rounded-lg border-2 border-line px-4 py-3 has-checked:border-navy has-checked:bg-off-white"
                      >
                        <label className="flex cursor-pointer items-start justify-between gap-3">
                          <span className="flex items-start gap-3">
                            <input
                              type="checkbox"
                              checked={n > 0}
                              onChange={(e) =>
                                setExtra(
                                  x.id,
                                  e.target.checked ? (x.per?.default ?? 1) : 0,
                                )
                              }
                              className="mt-1 size-5 shrink-0 accent-navy"
                            />
                            <span>
                              {x.label}
                              {x.hint ? (
                                <span className="block text-sm text-muted">
                                  {x.hint}
                                </span>
                              ) : null}
                            </span>
                          </span>
                          <span className="shrink-0 font-semibold">
                            {x.perMeasureUnit && m.kind === "count"
                              ? fill(f.extraPerUnit, {
                                  price: priceText(x.price),
                                  unit: m.unit,
                                })
                              : x.per
                                ? fill(f.extraEach, {
                                    price: priceText(x.price),
                                  })
                                : priceText(x.price)}
                          </span>
                        </label>
                        {x.per && n > 0 ? (
                          <div className="mt-3 ps-8">
                            <label
                              htmlFor={fieldId(`extra-${x.id}`)}
                              className="text-sm font-semibold"
                            >
                              {fill(f.howMany, { units: x.per.units })}
                            </label>
                            <Stepper
                              id={fieldId(`extra-${x.id}`)}
                              value={n}
                              min={1}
                              max={x.per.max}
                              step={1}
                              onChange={(v) => setExtra(x.id, v)}
                              words={f}
                            />
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
                <FieldError
                  id={`${fieldId("extra")}-error`}
                  message={errors.extra}
                />
              </fieldset>
            ) : null}

            {offer.plans && offer.plans.length > 0 ? (
              <fieldset
                aria-describedby={
                  errors.plan ? `${fieldId("plan")}-error` : undefined
                }
              >
                <legend className="font-semibold">{f.howOften}</legend>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {[
                    ...(offer.planOnly
                      ? []
                      : [
                          {
                            id: "",
                            label: f.once,
                            factor: 1,
                            everyWeeks: 0,
                          },
                        ]),
                    ...offer.plans,
                  ].map((pl, i) => {
                    const allowed = pl.id === "" || planAllowed(pl, zone);
                    return (
                      <label
                        key={pl.id || "once"}
                        className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border-2 border-line px-4 py-2 has-checked:border-navy has-checked:bg-off-white ${allowed ? "" : "opacity-60"}`}
                      >
                        <input
                          id={i === 0 ? fieldId("plan") : undefined}
                          type="radio"
                          name="plan"
                          checked={(input.plan ?? "") === pl.id}
                          disabled={!allowed}
                          onChange={() => set({ plan: pl.id })}
                          className="size-5 shrink-0 accent-navy"
                        />
                        <span>
                          {pl.label}
                          {pl.factor < 1 ? (
                            <span className="block text-sm text-muted">
                              {fill(f.planOff, {
                                pct: Math.round((1 - pl.factor) * 100),
                              })}
                            </span>
                          ) : null}
                          {!allowed ? (
                            <span className="block text-sm text-muted">
                              {fill(f.nearOnly, { city: business.baseCity })}
                            </span>
                          ) : null}
                        </span>
                      </label>
                    );
                  })}
                </div>
                <FieldError
                  id={`${fieldId("plan")}-error`}
                  message={errors.plan}
                />
                {input.plan && year && prepayYear ? (
                  <label className="mt-4 flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={prepay}
                      onChange={(e) => setPrepay(e.target.checked)}
                      className="mt-1 size-5 shrink-0 accent-navy"
                    />
                    <span>
                      <Fill
                        text={f.prepay}
                        pct={prepayYear.percent}
                        visits={fill(
                          year.visits === 1
                            ? w.quote.countOne
                            : w.quote.countMany,
                          {
                            n: year.visits,
                            unit: f.visitOne,
                            units: f.visitMany,
                          },
                        )}
                        total={<Keep>{dollars(year.total)}</Keep>}
                      />
                      <span className="block text-sm text-muted">
                        {f.prepayRefund}
                      </span>
                    </span>
                  </label>
                ) : null}
                {input.plan && secondPlan ? (
                  <p className="mt-3 text-sm text-muted">
                    {fill(f.secondPlan, { pct: secondPlan.percent })}
                  </p>
                ) : null}
              </fieldset>
            ) : null}

            <div>
              <label htmlFor={fieldId("zip")} className="font-semibold">
                {place === "home" ? f.zipHome : f.zipProperty}{" "}
                <span className="font-normal text-steel">{w.required}</span>
              </label>
              <input
                id={fieldId("zip")}
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={10}
                value={zip}
                onChange={(e) => setZip(e.target.value.trim())}
                aria-invalid={errors.zip ? true : undefined}
                aria-describedby={describedBy("zip", true)}
                className={`${inputClass} max-w-xs`}
              />
              <p
                id={`${fieldId("zip")}-hint`}
                className="mt-1 text-sm text-steel"
                aria-live="polite"
              >
                {zoneNote || f.zipHint}
              </p>
              <FieldError id={`${fieldId("zip")}-error`} message={errors.zip} />
            </div>
          </div>

          <PriceBox
            quote={quote}
            zipKnown={Boolean(zone)}
            tooLong={tooLong}
            deal={useSenior ? null : deal}
            seniorOff={useSenior ? seniorOff : 0}
            words={w}
            promise={promise}
          />
          {seniorMilitaryDiscount && quote && !quote.plan ? (
            <div className="mt-4 flex items-start gap-3">
              <input
                id={fieldId("discount")}
                name="discount"
                type="checkbox"
                value="yes"
                checked={senior}
                onChange={(e) => setSenior(e.target.checked)}
                aria-describedby={`${fieldId("discount")}-hint`}
                aria-controls="your-price"
                className="mt-1 size-6 shrink-0 accent-navy"
              />
              <div>
                <label htmlFor={fieldId("discount")} className="font-semibold">
                  {f.discount}{" "}
                  <span className="font-normal text-steel">{w.optional}</span>
                </label>
                <p
                  id={`${fieldId("discount")}-hint`}
                  className="mt-1 text-sm text-steel"
                >
                  {f.discountHint}
                </p>
              </div>
            </div>
          ) : null}
          {quote && zone && !tooLong ? (
            <SavePrice
              quote={quote}
              ownerQuote={
                lang
                  ? ((q) => (q.ok ? q.quote : quote))(
                      quoteJob({ ...input, zip: zip5 }),
                    )
                  : quote
              }
              zip={zip5}
              demo={demo}
              lang={lang}
              words={w}
              privacy={links.privacy}
              privacyEnglish={english("privacy") === "en"}
            />
          ) : null}
        </section>
      ) : (
        // Until a job is picked, this is where the price will show. It also
        // gives the phone bar's "My price" link somewhere to go.
        <p
          id="your-price"
          className="scroll-mt-24 rounded-lg bg-off-white p-4 text-muted"
          aria-live="polite"
        >
          {w.price.empty}
        </p>
      )}

      {/* Step 3 */}
      {offer && quote && !tooLong ? (
        <section aria-labelledby={fieldId("step3")} className={cardClass}>
          <h2 id={fieldId("step3")} className="text-2xl">
            {f.step3}
          </h2>
          <p className="mt-2 text-muted">
            {fill(f.arriveWithin, {
              length: formatMinutes(quote.minutes, w.quote),
            })}
            {quote.plan ? f.repeatSame : ""}
          </p>
          {slots.status === "loading" || slots.status === "idle" ? (
            <p
              id={fieldId("slot")}
              tabIndex={-1}
              className="mt-5 font-semibold"
              role="status"
            >
              {f.finding}
            </p>
          ) : slots.status === "error" ? (
            <div id={fieldId("slot")} tabIndex={-1} className="mt-5">
              <p className="font-semibold text-red-800">
                <Fill
                  text={f.slotsError}
                  message={slots.message}
                  verb={verb}
                  phone={phoneLink}
                />
              </p>
              <button
                type="button"
                onClick={() => length && void loadSlots(length, zip5)}
                className="mt-3 inline-flex min-h-12 items-center justify-center rounded-lg bg-navy px-5 py-3 font-semibold text-white hover:bg-navy-soft"
              >
                {f.tryAgain}
              </button>
            </div>
          ) : days.length === 0 ? (
            <p
              id={fieldId("slot")}
              tabIndex={-1}
              className="mt-5 font-semibold"
            >
              {season && offer
                ? fill(f.noTimesSeason, {
                    job: lowerFirst(offer.name),
                    season,
                    days: b.maxDaysAhead,
                  })
                : fill(f.noTimes, { days: b.maxDaysAhead })}{" "}
              <Fill text={f.noTimesCall} verb={verb} phone={phoneLink} />
            </p>
          ) : (
            <div className="mt-5 grid gap-5">
              <div>
                <label htmlFor={fieldId("slot")} className="font-semibold">
                  {f.day}
                </label>
                <select
                  id={fieldId("slot")}
                  value={day}
                  onChange={(e) => {
                    setDay(e.target.value);
                    setSlotId("");
                  }}
                  className={`${inputClass} max-w-sm`}
                >
                  {days.map((d) => (
                    <option key={d.date} value={d.date}>
                      {fill(f.dayOption, {
                        day: d.slots[0]?.day ?? d.date,
                        count: fill(
                          d.slots.length === 1 ? f.timeOne : f.timeMany,
                          { n: d.slots.length },
                        ),
                      })}
                      {d.slots.some((s) => s.nearby) ? f.nearby : ""}
                    </option>
                  ))}
                </select>
                {days.some((d) => d.slots.some((s) => s.nearby)) ? (
                  <p className="mt-2 text-sm text-steel">{f.nearbyNote}</p>
                ) : null}
              </div>
              <fieldset
                aria-describedby={
                  errors.slot ? `${fieldId("slot")}-error` : undefined
                }
              >
                <legend className="font-semibold">{f.arrivalWindow}</legend>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {slots.list
                    .filter((s) => s.date === day)
                    .map((s) => (
                      <label
                        key={s.id}
                        className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border-2 border-line px-4 has-checked:border-navy has-checked:bg-off-white"
                      >
                        <input
                          type="radio"
                          name="slot"
                          value={s.id}
                          checked={slotId === s.id}
                          onChange={() => setSlotId(s.id)}
                          className="size-5 accent-navy"
                        />
                        {s.window}
                      </label>
                    ))}
                </div>
              </fieldset>
            </div>
          )}
          <FieldError id={`${fieldId("slot")}-error`} message={errors.slot} />
          {business.phone.texts ? (
            <p className="mt-4 text-sm text-steel">
              <Fill
                text={f.sooner}
                link={
                  <a href={sms} className="underline">
                    {f.soonerLink}
                  </a>
                }
              />
            </p>
          ) : null}
        </section>
      ) : null}

      {/* Step 4 */}
      {offer && quote && !tooLong ? (
        <section aria-labelledby={fieldId("step4")} className={cardClass}>
          <h2 id={fieldId("step4")} className="text-2xl">
            {place === "home" ? f.step4Home : f.step4Property}
          </h2>
          <p className="mt-2 text-muted">{f.step4Intro}</p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <TextField
              id={fieldId("name")}
              name="name"
              label={f.name}
              autoComplete="name"
              maxLength={100}
              error={errors.name}
              describedBy={describedBy("name")}
              marks={w}
            />
            <TextField
              marks={w}
              id={fieldId("phone")}
              name="phone"
              label={f.phone}
              type="tel"
              autoComplete="tel"
              maxLength={30}
              error={errors.phone}
              describedBy={describedBy("phone", true)}
              hint={f.phoneHint}
            />
            <TextField
              marks={w}
              id={fieldId("email")}
              name="email"
              label={f.email}
              type="email"
              autoComplete="email"
              maxLength={200}
              optional
              error={errors.email}
              describedBy={describedBy("email", true)}
              hint={f.emailHint}
              className="sm:col-span-2"
            />
            <TextField
              marks={w}
              id={fieldId("street")}
              name="street"
              label={f.street}
              autoComplete="street-address"
              maxLength={120}
              error={errors.street}
              describedBy={describedBy("street")}
            />
            <TextField
              marks={w}
              id={fieldId("city")}
              name="city"
              label={f.city}
              autoComplete="address-level2"
              maxLength={60}
              error={errors.city}
              describedBy={describedBy("city")}
            />
            <div className="sm:col-span-2">
              <label htmlFor={fieldId("notes")} className="font-semibold">
                {f.notes}{" "}
                <span className="font-normal text-steel">{w.optional}</span>
              </label>
              <textarea
                id={fieldId("notes")}
                name="notes"
                rows={3}
                maxLength={500}
                aria-invalid={errors.notes ? true : undefined}
                aria-describedby={describedBy("notes", true)}
                className={inputClass}
              />
              <p
                id={`${fieldId("notes")}-hint`}
                className="mt-1 text-sm text-steel"
              >
                {f.notesHint}
              </p>
              <FieldError
                id={`${fieldId("notes")}-error`}
                message={errors.notes}
              />
            </div>
            <TextField
              marks={w}
              id={fieldId("gift")}
              name="gift"
              label={f.gift}
              autoComplete="off"
              maxLength={20}
              optional
              error={errors.gift}
              describedBy={describedBy("gift", true)}
              hint={f.giftHint}
            />
          </div>

          {/* Honeypot: hidden from people and screen readers; bots fill it in. */}
          <div
            aria-hidden="true"
            className="absolute -top-[9999px] h-px w-px overflow-hidden"
          >
            <label htmlFor={fieldId("company")}>{f.honeypot}</label>
            <input
              id={fieldId("company")}
              name="company"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div className="mt-6 rounded-lg bg-off-white p-4">
            {chosen ? (
              <p className="text-lg">
                <Fill
                  text={f.chosen}
                  job={
                    <span className="font-semibold">{quote.offer.name}</span>
                  }
                  day={chosen.day}
                  window={chosen.window}
                />
                {zone ? (
                  <>
                    {" "}
                    <span className="font-semibold">
                      {fill(f.chosenTotal, { total: dollars(quote.total) })}
                    </span>
                    {quote.plan
                      ? fill(f.chosenRepeat, { total: dollars(quote.total) })
                      : ""}
                    {f.stop}
                  </>
                ) : null}
              </p>
            ) : (
              <p className="text-muted">{f.pickTime}</p>
            )}
            <p className="mt-2 text-sm text-muted">{f.nothingToPay}</p>
          </div>

          {quote?.offer.remindMonths && !quote.plan ? (
            <div className="mt-5 flex items-start gap-3">
              <input
                id={fieldId("remind")}
                name="remind"
                type="checkbox"
                value="yes"
                aria-describedby={`${fieldId("remind")}-hint`}
                className="mt-1 size-6 shrink-0 accent-navy"
              />
              <div>
                <label htmlFor={fieldId("remind")} className="font-semibold">
                  {fill(f.remind, {
                    job: lowerFirst(quote.offer.name),
                    when: inAbout(quote.offer.remindMonths, w),
                  })}{" "}
                  <span className="font-normal text-steel">{w.optional}</span>
                </label>
                <p
                  id={`${fieldId("remind")}-hint`}
                  className="mt-1 text-sm text-steel"
                >
                  {f.remindHint}
                </p>
              </div>
            </div>
          ) : null}

          <div className="mt-5 flex items-start gap-3">
            <input
              id={fieldId("consent")}
              name="consent"
              type="checkbox"
              value="yes"
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={describedBy("consent")}
              className="mt-1 size-6 shrink-0 accent-navy"
            />
            <label htmlFor={fieldId("consent")} className="font-semibold">
              <Fill
                text={f.consent}
                terms={
                  <Link
                    href={links.terms}
                    hrefLang={english("terms")}
                    className="underline"
                  >
                    {f.consentTerms}
                  </Link>
                }
                name={<Keep>{business.name}</Keep>}
              />{" "}
              <span className="font-normal text-steel">{w.required}</span>
            </label>
          </div>
          <FieldError
            id={`${fieldId("consent")}-error`}
            message={errors.consent}
          />
          <p className="mt-3 text-sm text-steel">
            <Fill
              text={f.privacy}
              link={
                <Link
                  href={links.privacy}
                  hrefLang={english("privacy")}
                  className="underline"
                >
                  {f.privacyLink}
                </Link>
              }
            />
          </p>

          <button
            type="submit"
            disabled={status === "sending"}
            className="mt-5 inline-flex min-h-12 items-center justify-center rounded-lg bg-sky px-6 py-3 text-lg font-semibold text-navy hover:bg-sky-deep disabled:opacity-70"
          >
            {status === "sending"
              ? f.booking
              : zone
                ? fill(f.bookFor, { price: dollars(quote.total) })
                : f.book}
          </button>
          {status === "failed" ? (
            <p className="mt-3 font-semibold text-red-800" role="alert">
              <Fill
                text={f.failed}
                message={failMessage}
                verb={verb}
                phone={phoneLink}
              />
            </p>
          ) : null}
        </section>
      ) : null}
    </form>
  );
}

/** A number box with minus and plus buttons. */
function Stepper({
  id,
  value,
  min,
  max,
  step,
  onChange,
  describedBy,
  invalid,
  words,
}: {
  id: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (n: number) => void;
  describedBy?: string;
  invalid?: boolean;
  words: { less: string; more: string };
}) {
  const clamp = (n: number) => Math.min(max, Math.max(min, n));
  const button =
    "grid size-12 shrink-0 place-items-center rounded-lg border-2 border-navy text-2xl font-semibold text-navy hover:bg-navy hover:text-white disabled:opacity-40";
  return (
    <div className="mt-2 flex items-center gap-2">
      <button
        type="button"
        aria-label={words.less}
        disabled={value <= min}
        onClick={() => onChange(clamp(value - step))}
        className={button}
      >
        −
      </button>
      <input
        id={id}
        inputMode="numeric"
        value={value}
        onChange={(e) => {
          const n = Number(e.target.value.replace(/\D/g, ""));
          if (Number.isFinite(n)) onChange(Math.min(max, n));
        }}
        onBlur={() => onChange(clamp(value))}
        aria-invalid={invalid ? true : undefined}
        aria-describedby={describedBy}
        className="block min-h-12 w-24 rounded-lg border-2 border-line bg-white px-3 py-2 text-center text-base text-navy"
      />
      <button
        type="button"
        aria-label={words.more}
        disabled={value >= max}
        onClick={() => onChange(clamp(value + step))}
        className={button}
      >
        +
      </button>
    </div>
  );
}

function PriceBox({
  quote,
  zipKnown,
  tooLong,
  deal,
  seniorOff,
  words: w,
  promise,
}: {
  quote: JobQuote | null;
  zipKnown: boolean;
  tooLong: boolean;
  deal: { deal: PromoDeal; amount: number } | null;
  /** Dollars off for a senior, military or first responder (in place of a deal). */
  seniorOff: number;
  words: BookingWords;
  promise?: PromiseWords;
}) {
  const p = w.price;
  if (!quote)
    return (
      <p
        id="your-price"
        className="mt-6 scroll-mt-24 rounded-lg bg-off-white p-4 text-muted"
        aria-live="polite"
      >
        {p.empty}
      </p>
    );
  return (
    <div
      id="your-price"
      className="mt-6 scroll-mt-24 rounded-lg bg-off-white p-4"
      aria-live="polite"
    >
      <h3 className="font-display text-xl">{p.heading}</h3>
      <dl className="mt-3 grid grid-cols-[1fr_auto] gap-x-4 gap-y-1">
        {quote.lines.map((l) => (
          <div key={l.label} className="contents">
            <dt>{l.label}</dt>
            <dd className="text-end">
              <Keep>{dollars(l.amount)}</Keep>
            </dd>
          </div>
        ))}
        {zipKnown ? (
          <div className="contents">
            <dt>{p.tripFee}</dt>
            <dd className="text-end">
              <Keep>{dollars(quote.tripFee)}</Keep>
            </dd>
          </div>
        ) : null}
        {deal ? (
          <div className="contents font-semibold">
            <dt>{promoSavingLabel(deal.deal.headline, w)}</dt>
            <dd className="text-end">
              <Keep>{dollars(-deal.amount)}</Keep>
            </dd>
          </div>
        ) : null}
        {seniorOff ? (
          <div className="contents font-semibold">
            <dt>{w.savings.seniorMilitary}</dt>
            <dd className="text-end">
              <Keep>{dollars(-seniorOff)}</Keep>
            </dd>
          </div>
        ) : null}
        <div className="contents text-lg font-semibold">
          <dt className="mt-2 border-t border-line pt-2">
            {quote.plan ? (deal ? p.firstVisit : p.eachVisit) : p.total}
            {zipKnown ? "" : p.beforeTrip}
          </dt>
          <dd className="mt-2 border-t border-line pt-2 text-end">
            <Keep>
              {dollars(quote.total - (deal?.amount ?? 0) - seniorOff)}
            </Keep>
          </dd>
        </div>
      </dl>
      {deal && quote.plan ? (
        <p className="mt-1 text-sm">
          <Fill
            text={p.afterFirst}
            price={<Keep>{dollars(quote.total)}</Keep>}
          />
        </p>
      ) : null}
      <p className="mt-2 text-sm text-muted">
        {tooLong
          ? w.errors.tooLong
          : fill(p.about, { length: formatMinutes(quote.minutes, w.quote) })}
      </p>
      <PromiseLine service={quote.offer.service} words={promise} />
    </div>
  );
}

/** The owner-approved promise, when it covers this service. */
function PromiseLine({
  service,
  words,
}: {
  service?: string;
  /** The promise in the page's language. */
  words?: PromiseWords;
}) {
  const promise = service ? workPromise(service) : undefined;
  if (!promise) return null;
  const said = words ?? promise;
  return (
    <p className="mt-2 text-sm">
      <span className="font-semibold">{said.short}:</span> {said.detail}
    </p>
  );
}

function BookedPanel({
  booked,
  demo,
  headingRef,
  prep,
  words: w,
  links,
}: {
  booked: Booked;
  demo: boolean;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  prep?: string;
  words: BookingWords;
  links: BookingLinks;
}) {
  const [copied, setCopied] = useState(false);
  const [refCopied, setRefCopied] = useState(false);
  const k = w.booked;
  const verb = business.phone.texts ? w.verb.callOrText : w.verb.call;
  const refUrl =
    booked.refCode && referral
      ? `${window.location.origin}${links.book}?ref=${booked.refCode}`
      : "";
  const refText = referral
    ? fill(k.shareFriend, {
        name: business.name,
        pct: referral.friendPercent,
        url: refUrl,
      })
    : "";
  const ics = buildIcs({
    uid: booked.ics.uid,
    start: booked.ics.start,
    end: booked.ics.end,
    now: booked.ics.start,
    summary: fill(k.icsSummary, { job: booked.job.name, name: business.name }),
    location: booked.address,
    description: fill(k.icsDescription, {
      name: business.name,
      job: booked.job.name,
      total: dollars(booked.job.total),
      phone: business.phone.display,
    }),
  });
  const shareUrl = booked.neighbor
    ? `${window.location.origin}${links.book}?neighbor=${booked.neighbor}`
    : "";
  const shareText = fill(k.shareNeighbor, {
    name: business.name,
    day: booked.slot.day,
    amount: dollars(neighborDiscount),
    url: shareUrl,
  });
  const neighborAmount = <Keep>{dollars(neighborDiscount)}</Keep>;
  return (
    <div
      className="rounded-card bg-white p-6 ring-2 ring-navy sm:p-8"
      role="status"
    >
      <h2 ref={headingRef} tabIndex={-1} className="text-3xl">
        {demo ? k.previewHeading : k.heading}
      </h2>
      {demo ? (
        <p className="mt-3 rounded-lg border-2 border-dashed border-steel p-3">
          {k.previewNote}
        </p>
      ) : null}
      <dl className="mt-5 grid gap-3 text-lg sm:grid-cols-[auto_1fr] sm:gap-x-6">
        <dt className="font-semibold">{k.job}</dt>
        <dd>
          {fill(k.jobValue, {
            name: booked.job.name,
            size: booked.job.size,
            length: booked.job.length,
          })}
        </dd>
        <dt className="font-semibold">{k.when}</dt>
        <dd>
          {fill(k.whenValue, {
            day: booked.slot.day,
            window: booked.slot.window,
          })}
        </dd>
        <dt className="font-semibold">{k.where}</dt>
        {/* <bdi>: the street address keeps its own direction on the Arabic page. */}
        <dd>
          <bdi>{booked.address}</bdi>
        </dd>
        <dt className="font-semibold">{k.price}</dt>
        <dd>
          <Keep>{dollars(booked.job.total)}</Keep>
          {booked.job.tripFee
            ? fill(k.includesTrip, { fee: dollars(booked.job.tripFee) })
            : ""}
          {booked.job.savings?.map((s) => (
            <span key={s.label} className="block text-base text-steel">
              <Fill
                text={k.savingOff}
                label={s.label}
                amount={<Keep>{dollars(s.amount)}</Keep>}
              />
            </span>
          ))}
        </dd>
        {booked.job.plan ? (
          <>
            <dt className="font-semibold">{k.plan}</dt>
            <dd>
              <Fill
                text={k.planValue}
                label={booked.job.plan.label}
                price={<Keep>{dollars(booked.job.plan.perVisit)}</Keep>}
              />
            </dd>
          </>
        ) : null}
        {booked.job.prepaid ? (
          <>
            <dt className="font-semibold">{k.firstYear}</dt>
            <dd>
              <Fill
                text={k.firstYearValue}
                visits={booked.job.prepaid.visits}
                total={<Keep>{dollars(booked.job.prepaid.total)}</Keep>}
              />
            </dd>
          </>
        ) : null}
        {booked.job.gift ? (
          <>
            <dt className="font-semibold">{k.gift}</dt>
            <dd>
              <Fill
                text={k.giftValue}
                code={booked.job.gift.code}
                balance={<Keep>{dollars(booked.job.gift.balance)}</Keep>}
              />
            </dd>
          </>
        ) : null}
      </dl>
      <p className="mt-5">{k.nothingNow}</p>
      {prep ? (
        <p className="mt-3">
          <strong>{k.before}</strong> {prep}
        </p>
      ) : null}
      {booked.remindAround ? (
        <p className="mt-3">
          <strong>{k.reminderStrong}</strong>{" "}
          {fill(k.reminder, {
            month: booked.remindAround,
            job: lowerFirst(booked.job.name),
          })}
        </p>
      ) : null}
      <p className="mt-3">{booked.emailed ? k.emailed : k.save}</p>
      {demo ? null : (
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={`data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`}
            download="booking.ics"
            className="inline-flex min-h-12 items-center rounded-lg bg-navy px-5 font-semibold text-white no-underline hover:bg-navy-soft"
          >
            {k.addCalendar}
          </a>
          <Link
            href={`${links.manage}#${booked.token}`}
            className="inline-flex min-h-12 items-center rounded-lg border-2 border-navy px-5 font-semibold text-navy no-underline hover:bg-navy hover:text-white"
          >
            {booked.job.plan ? k.cancelPlan : k.cancelBooking}
          </Link>
        </div>
      )}
      {shareUrl ? (
        <div className="mt-6 rounded-lg bg-off-white p-4">
          <h3 className="font-display text-xl">
            <Fill text={k.neighborHeading} amount={neighborAmount} />
          </h3>
          <p className="mt-2">
            <Fill
              text={k.neighborBody}
              day={booked.slot.day}
              amount={neighborAmount}
            />
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            <a
              href={`sms:?&body=${encodeURIComponent(shareText)}`}
              className="inline-flex min-h-12 items-center rounded-lg bg-navy px-5 font-semibold text-white no-underline hover:bg-navy-soft"
            >
              {k.textNeighbor}
            </a>
            <button
              type="button"
              onClick={() => {
                void navigator.clipboard
                  ?.writeText(shareUrl)
                  .then(() => setCopied(true))
                  .catch(() => undefined);
              }}
              className="inline-flex min-h-12 items-center rounded-lg border-2 border-navy px-5 font-semibold text-navy hover:bg-navy hover:text-white"
            >
              {copied ? k.copied : k.copyLink}
            </button>
          </div>
        </div>
      ) : null}
      {refUrl && referral ? (
        <div className="mt-6 rounded-lg bg-off-white p-4">
          <h3 className="font-display text-xl">
            {fill(k.referHeading, {
              friend: referral.friendPercent,
              referrer: referral.referrerPercent,
            })}
          </h3>
          <p className="mt-2">
            {fill(k.referBody, {
              friend: referral.friendPercent,
              referrer: referral.referrerPercent,
            })}
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            <a
              href={`sms:?&body=${encodeURIComponent(refText)}`}
              className="inline-flex min-h-12 items-center rounded-lg bg-navy px-5 font-semibold text-white no-underline hover:bg-navy-soft"
            >
              {k.textFriend}
            </a>
            <button
              type="button"
              onClick={() => {
                void navigator.clipboard
                  ?.writeText(refUrl)
                  .then(() => setRefCopied(true))
                  .catch(() => undefined);
              }}
              className="inline-flex min-h-12 items-center rounded-lg border-2 border-navy px-5 font-semibold text-navy hover:bg-navy hover:text-white"
            >
              {refCopied ? k.copied : k.copyMine}
            </button>
          </div>
        </div>
      ) : null}
      <p className="mt-5">
        <Fill
          text={k.change}
          verb={verb}
          phone={
            <a
              href={`tel:${business.phone.e164}`}
              className="font-semibold underline"
            >
              <Keep>{business.phone.display}</Keep>
            </a>
          }
        />
      </p>
    </div>
  );
}
