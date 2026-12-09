import { describe, expect, it } from "vitest";
import { business } from "@config/business";
import { jobsDoneBy, referral, seniorMilitaryDiscount } from "@config/offers";
import { langs } from "@config/languages";
import { translations } from "@/content/translations";
import { candidateSlots } from "@/lib/booking";
import { jobSchema } from "@/lib/bookingSchema";
import { formatQuoteEmail } from "@/lib/email";
import { quoteJob } from "@/lib/jobPrice";
import { bookJob } from "@/lib/jobs";
import { quoteSchema } from "@/lib/quoteSchema";
import { discountOff } from "@/lib/seniorMilitary";
import { memoryStore } from "@/lib/store";
import { ownerCalendar, type Deps, type Notice } from "@/lib/visits";

// Monday, December 7, 2026, 10:00 am in California.
const NOW = Date.parse("2026-12-07T18:00:00Z");
const live = business.booking!;

function setup() {
  const store = memoryStore();
  const sent: Notice[] = [];
  let n = 0;
  const deps: Deps = {
    store,
    linkSecret: "test-secret",
    notify: async (m) => {
      sent.push(m);
      return true;
    },
    now: () => NOW,
    newId: (prefix) => `${prefix}_${String(++n).padStart(20, "0")}`,
  };
  return { store, sent, deps };
}

const price = (input: Parameters<typeof quoteJob>[0]) => {
  const q = quoteJob(input);
  if (!q.ok) throw new Error(q.error);
  return q.quote;
};
const dryer = { offer: "dryer-vent-cleaning", qty: "1" };
const full = price({ offer: "dryer-vent-cleaning", qty: 1, zip: "94560" });
// One window a day, so test bookings never overlap.
const slots = candidateSlots(live, NOW, {
  workMinutes: full.minutes,
  doneBy: jobsDoneBy,
}).filter((s, i, all) => all.findIndex((x) => x.date === s.date) === i);

const person = (name: string, phone: string, street: string) => ({
  name,
  phone,
  email: `${name.split(" ")[0].toLowerCase()}@example.com`,
  street,
  city: "Newark",
  zip: "94560",
  notes: "",
  consent: "yes",
  company: "",
});
const pat = person("Pat Example", "(510) 555-0100", "1 Main St");
const sam = person("Sam Friend", "510-555-0199", "9 Oak St");

const book = (
  deps: Deps,
  slot: number,
  who: typeof pat,
  extra: Record<string, unknown> = {},
  job: Record<string, unknown> = dryer,
) =>
  bookJob(
    deps,
    jobSchema.parse({
      kind: "job",
      job,
      slot: slots[slot].id,
      ...who,
      ...extra,
    }),
  );

const promo = (n: string, amount: number) => ({
  id: `p_${n.repeat(20)}`,
  headline: `$${amount} off any job`,
  body: "",
  link: "book",
  starts: "2026-12-01",
  ends: "2026-12-31",
  place: "both" as const,
  addedAt: Number(n),
  off: { kind: "dollars" as const, amount },
});

const label = "Senior, military or first responder discount";

describe("senior, military and first responder discount", () => {
  const cfg = seniorMilitaryDiscount;
  if (!cfg) return;
  const senior = discountOff(full.total);

  it("is the set percentage of the total, rounded, never more than the total", () => {
    expect(cfg.percent).toBe(15);
    expect(cfg.seniorAge).toBe(60);
    expect(discountOff(200)).toBe(30);
    expect(discountOff(99)).toBe(15);
    expect(discountOff(0)).toBe(0);
  });

  it("takes it off a one-time job when they tick the box, and tells the owner", async () => {
    const { deps, sent, store } = setup();
    const r = await book(deps, 0, pat, { discount: "yes" });
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.job.total).toBe(full.total - senior);
    expect(r.job.savings).toEqual([{ label, amount: senior }]);
    const visit = [...store.dump().visits.values()][0];
    expect(visit.job?.seniorOff).toBe(senior);
    const owner = sent[0].text;
    expect(owner).toContain("Senior/military/first responder");
    expect(owner).toContain("ask to see an ID");
    const cal = await ownerCalendar(deps);
    const offs = cal.days
      .flatMap((d) => d.items)
      .map((i) =>
        "job" in i && i.job && typeof i.job === "object"
          ? i.job.seniorOff
          : undefined,
      );
    expect(offs).toContain(senior);
  });

  it("changes nothing when the box is not ticked", async () => {
    const { deps, sent } = setup();
    const r = await book(deps, 0, pat);
    if (!r.ok) throw new Error("not booked");
    expect(r.job.total).toBe(full.total);
    expect(r.job.savings).toBeUndefined();
    expect(sent[0].text).not.toContain("Senior/military");
  });

  it("is one discount per job: it replaces a smaller promotion, and loses to a bigger one", async () => {
    const small = setup();
    await small.store.putPromo(promo("1", 1));
    const a = await book(small.deps, 0, pat, { discount: "yes" });
    if (!a.ok) throw new Error("not booked");
    expect(a.job.total).toBe(full.total - senior);
    expect(a.job.savings).toEqual([{ label, amount: senior }]);
    const visit = [...small.store.dump().visits.values()][0];
    expect(visit.job?.promoOff).toBeUndefined();

    const big = setup();
    const bigOff = senior + 5;
    await big.store.putPromo(promo("2", bigOff));
    const b = await book(big.deps, 0, pat, { discount: "yes" });
    if (!b.ok) throw new Error("not booked");
    expect(b.job.total).toBe(full.total - bigOff);
    expect(b.job.savings).toEqual([
      { label: `Promotion: $${bigOff} off any job`, amount: bigOff },
    ]);
    expect(big.sent[0].text).toContain("other discounts already save more");
  });

  it("replaces a friend's referral discount and keeps the customer's own credit", async () => {
    if (!referral || referral.friendPercent >= cfg.percent) return;
    const { deps, store } = setup();
    const a = await book(deps, 0, pat);
    if (!a.ok) throw new Error("not booked");
    // The friend gets the bigger senior discount, and Pat still earns a credit.
    const b = await book(deps, 1, sam, { ref: a.refCode, discount: "yes" });
    if (!b.ok) throw new Error("not booked");
    expect(b.job.savings).toEqual([{ label, amount: senior }]);
    expect((await store.getReferral(a.refCode!))?.credits).toBe(1);
    // Pat ticks the box next time: the credit is not used up for nothing.
    const again = await book(deps, 2, pat, { discount: "yes" });
    if (!again.ok) throw new Error("not booked");
    expect(again.job.savings).toEqual([{ label, amount: senior }]);
    expect((await store.getReferral(a.refCode!))?.credits).toBe(1);
  });

  it("does not apply to repeat plans", async () => {
    const { deps, sent } = setup();
    const mow = { offer: "lawn-mowing", option: "small", plan: "weekly" };
    const q = price({ ...mow, zip: "94560" });
    const slot = candidateSlots(live, NOW, {
      workMinutes: q.minutes,
      doneBy: jobsDoneBy,
    })[0];
    const r = await bookJob(
      deps,
      jobSchema.parse({
        kind: "job",
        job: mow,
        slot: slot.id,
        ...pat,
        discount: "yes",
      }),
    );
    if (!r.ok) throw new Error("not booked");
    expect(r.job.total).toBe(q.total);
    expect(sent[0].text).not.toContain("Senior/military");
  });

  it("puts a line in the owner's quote email when they tick the box", () => {
    const base = {
      name: "Pat",
      phone: "5105550100",
      email: "",
      location: "Newark",
      service: "gutter-cleaning",
      message: "",
      consent: "yes",
      company: "",
      source: "",
    };
    const ticked = quoteSchema.parse({ ...base, discount: "yes" });
    expect(formatQuoteEmail(ticked, 0).text).toMatch(
      /Discount: says they are a senior \(60\+\), military or veteran, or a first responder\. Take 15% off/,
    );
    const plain = quoteSchema.parse(base);
    expect(formatQuoteEmail(plain, 0).text).not.toContain("Discount:");
  });

  it("is in every language, with the numbers from the config", () => {
    for (const lang of langs) {
      const t = translations[lang];
      expect(t.quoteForm.discount, lang).toContain(String(cfg.seniorAge));
      expect(t.quoteForm.discountHint, lang).toMatch(
        new RegExp(`${cfg.percent}[\\s\\u00a0]?%`),
      );
      expect(t.bookingForm.form.discount, lang).toBe(t.quoteForm.discount);
      expect(t.bookingForm.savings.seniorMilitary, lang).not.toBe("");
      expect(t.discount.heading, lang).toMatch(/\{percent\}[\s\u00a0]?%/);
      expect(t.discount.who, lang).toContain("{age}");
      expect(t.discount.how, lang).toMatch(/\{percent\}[\s\u00a0]?%/);
      for (const s of [t.discount.heading, t.discount.who, t.discount.how])
        expect(s.replace(/\{\w+\}/g, ""), lang).not.toMatch(/\d/);
    }
  });
});
