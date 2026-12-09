import { describe, expect, it } from "vitest";
import { business } from "@config/business";
import { langs, languages, type Lang } from "@config/languages";
import { offers, type Offer } from "@config/offers";
import { bookingEn } from "@/content/bookingForm";
import { fill, type Translation } from "@/content/i18n";
import { termsOfUse } from "@/content/legal";
import { translations } from "@/content/translations";
import { bookingMessages, translateBookingMessage } from "@/lib/bookingSchema";
import { bookLink } from "@/lib/ctaIntl";
import { pathFor } from "@/lib/i18n";
import { quoteJob, type JobInput } from "@/lib/jobPrice";
import { localOffers } from "@/lib/localOffers";
import { zoneMiles } from "@/lib/zipZones";

/** Every string in an object, by its key path ("form.step1"). */
function strings(value: unknown, path = ""): [string, string][] {
  if (typeof value === "string") return [[path, value]];
  if (Array.isArray(value))
    return value.flatMap((v, i) => strings(v, `${path}.${i}`));
  if (value && typeof value === "object")
    return Object.entries(value).flatMap(([k, v]) =>
      strings(v, path ? `${path}.${k}` : k),
    );
  return [];
}

/** Every number and yes/no in an object, by key path: the prices and times. */
function facts(value: unknown, path = ""): [string, number | boolean][] {
  if (typeof value === "number" || typeof value === "boolean")
    return [[path, value]];
  if (Array.isArray(value))
    return value.flatMap((v, i) => facts(v, `${path}.${i}`));
  if (value && typeof value === "object")
    return Object.entries(value).flatMap(([k, v]) =>
      facts(v, path ? `${path}.${k}` : k),
    );
  return [];
}

const braces = (s: string) => [
  ...new Set([...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1])),
];

const numbers = (s: string) =>
  (s.match(/\d[\d,.]*/g) ?? []).map((n) => n.replace(/[.,]$/, "")).sort();

/** Words that carry money, links or the phone number: never dropped. */
const kept = new Set([
  "price",
  "total",
  "fee",
  "amount",
  "link",
  "terms",
  "phone",
  "url",
  "balance",
  "code",
  "first",
  "each",
  "rate",
]);

/** How each language says "in English" in the booking consent. */
const inEnglish: Record<Lang, RegExp> = {
  es: /en inglés/,
  zh: /英語/,
  tl: /English/,
  vi: /tiếng Anh/,
  hi: /अंग्रेज/,
  pa: /ਅੰਗਰੇਜ/,
  ar: /الإنجليزي/,
  fr: /anglais/,
  ru: /английск/,
  uk: /англійськ/,
  ko: /영어/,
};

const listed = offers.filter((o) => !o.quiet);
const englishTerms = termsOfUse.sections.find((s) => s.id === "booking")
  ?.blocks[0];

describe.each(
  langs
    .filter((l) => languages[l].bookingForm)
    .map((l) => [languages[l].englishName, l] as const),
)("%s booking form", (_name, lang) => {
  const t: Translation = translations[lang];

  it("describes every listed job, with the same choices as English", () => {
    for (const o of listed) {
      const w = t.bookingOffers[o.id];
      expect(w, o.id).toBeTruthy();
      if (!w) continue;
      expect(w.includes, o.id).toBeTruthy();
      expect(Boolean(w.prep), `${o.id} prep`).toBe(Boolean(o.prep));
      const m = o.measure;
      if (m.kind === "home") expect(w.measure, o.id).toBeUndefined();
      else expect(w.measure?.label, `${o.id} measure`).toBeTruthy();
      if (m.kind === "choice")
        expect(Object.keys(w.measure?.options ?? {}).sort(), o.id).toEqual(
          m.options.map((x) => x.id).sort(),
        );
      if (m.kind === "count") {
        expect(w.measure?.unit, `${o.id} unit`).toBeTruthy();
        expect(w.measure?.units, `${o.id} units`).toBeTruthy();
        expect(Boolean(w.measure?.hint), `${o.id} hint`).toBe(Boolean(m.hint));
      }
      expect(Object.keys(w.extras ?? {}).sort(), `${o.id} extras`).toEqual(
        o.extras.map((x) => x.id).sort(),
      );
      for (const x of o.extras) {
        const e = w.extras?.[x.id];
        expect(Boolean(e?.hint), `${o.id} ${x.id} hint`).toBe(Boolean(x.hint));
        if (x.per) expect(e?.unit && e.units, `${o.id} ${x.id}`).toBeTruthy();
      }
      expect(Object.keys(w.plans ?? {}).sort(), `${o.id} plans`).toEqual(
        (o.plans ?? []).map((p) => p.id).sort(),
      );
      expect(Boolean(w.bundle), `${o.id} bundle`).toBe(Boolean(o.bundle));
    }
  });

  it("keeps every price and time from config/offers.ts", () => {
    const local = localOffers(t);
    expect(local.map((o) => o.id)).toEqual(listed.map((o) => o.id));
    for (const o of local) {
      const en = offers.find((x) => x.id === o.id) as Offer;
      expect(facts(o), o.id).toEqual(facts(en));
      // Every {amount} in a hint is filled in, from the English hint.
      for (const [path, text] of strings(o))
        expect(text, `${o.id} ${path}`).not.toMatch(/\{\w+\}/);
      for (const x of o.extras) {
        const enHint = en.extras.find((e) => e.id === x.id)?.hint ?? "";
        expect(numbers(x.hint ?? "").filter((n) => enHint.includes(n))).toEqual(
          numbers(x.hint ?? ""),
        );
      }
    }
  });

  it("quotes the same price as the English form", () => {
    const opts = { offers: localOffers(t), words: t.bookingForm.quote };
    const inputs: JobInput[] = [
      {
        offer: "gutter-cleaning",
        sqft: 2000,
        stories: 2,
        extras: { "downspout-flushing": 4, "dryer-vent-same-visit": 1 },
        plan: "twice-a-year",
        zip: "94560",
      },
      { offer: "window-cleaning", qty: 18, extras: { screens: 6 } },
      { offer: "driveway-cleaning", option: "two-car", zip: "95035" },
      { offer: "yard-work", qty: 3, extras: { mulch: 2 } },
    ];
    for (const input of inputs) {
      const en = quoteJob(input);
      const there = quoteJob(input, opts);
      expect(en.ok && there.ok, input.offer).toBe(true);
      if (!en.ok || !there.ok) continue;
      expect(there.quote.total, input.offer).toBe(en.quote.total);
      expect(there.quote.lines.map((l) => l.amount)).toEqual(
        en.quote.lines.map((l) => l.amount),
      );
      expect(there.quote.lines.map((l) => l.label)).not.toEqual(
        en.quote.lines.map((l) => l.label),
      );
    }
  });

  it("fills in only the {braces} the English words have", () => {
    const english = new Map(strings(bookingEn));
    const local = strings(t.bookingForm);
    expect(local.map(([p]) => p).sort()).toEqual(
      [...english.keys()].filter((p) => !p.startsWith("quoteMessages")).sort(),
    );
    for (const [path, text] of local) {
      const want = braces(english.get(path) ?? "");
      const got = braces(text);
      for (const b of got) expect(want, `${lang} ${path}: {${b}}`).toContain(b);
      for (const b of want.filter((b) => kept.has(b)))
        expect(got, `${lang} ${path}: {${b}}`).toContain(b);
    }
  });

  it("translates every booking error message", () => {
    const w = t.bookingForm.messages;
    for (const [key, en] of Object.entries(bookingMessages)) {
      const there = w[key as keyof typeof bookingMessages];
      expect(there, key).toBeTruthy();
      expect(there, key).not.toBe(en);
      expect(translateBookingMessage(en, w)).toBe(there);
    }
  });

  it("says that calls, texts and visits are in English", () => {
    const w = t.bookingForm;
    expect(w.form.consent).toMatch(inEnglish[lang]);
    expect(w.savePrice.consent).toMatch(inEnglish[lang]);
    expect(w.savePrice.intro).toMatch(inEnglish[lang]);
    expect(w.email.translated).toMatch(inEnglish[lang]);
  });

  it("translates the booking terms point by point, with the same numbers", () => {
    expect(englishTerms?.type).toBe("ul");
    if (englishTerms?.type !== "ul") return;
    const w = t.bookPage;
    expect(w.terms).toHaveLength(englishTerms.items.length);
    const hours = (business.booking?.arrivalWindowMinutes ?? 120) / 60;
    w.terms.forEach((s, i) => {
      const filled = fill(s, {
        miles: String(zoneMiles[0]),
        city: business.baseCity,
        hours: String(hours),
        free: business.freeQuotes ? w.termsFree : "",
        verbing: w.termsVerbing.callOrText,
      });
      expect(filled, `term ${i + 1}`).not.toMatch(/\{\w+\}/);
      expect(numbers(filled), `term ${i + 1}`).toEqual(
        numbers(englishTerms.items[i]),
      );
    });
  });

  it("is where the translated pages send people to book", () => {
    expect(bookLink(t)).toEqual({
      href: pathFor(lang, "book"),
      english: false,
    });
    expect(bookLink(t, "?offer=gutter-cleaning").href).toBe(
      `${pathFor(lang, "book")}?offer=gutter-cleaning`,
    );
    // Jobs kept off the lists are booked on the English form.
    for (const o of offers.filter((x) => x.quiet))
      expect(bookLink(t, `?offer=${o.id}`), o.id).toEqual({
        href: `/book?offer=${o.id}`,
        english: true,
      });
  });
});
