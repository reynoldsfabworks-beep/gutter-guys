import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { business } from "@config/business";
import { languages } from "@config/languages";
import { offers } from "@config/offers";
import { enabledServices, handyman } from "@config/services";
import { ofertasEs } from "@/content/es/offers";
import { paginasEs } from "@/content/es/pages";
import { quoteFormEs } from "@/content/es/quoteForm";
import { serviciosEs } from "@/content/es/services";
import { formatQuoteEmail } from "@/lib/email";
import { englishPaths, spanishPaths, toEnglish, toSpanish } from "@/lib/i18n";
import {
  quoteMessages,
  serviceOptions,
  translateQuoteMessage,
} from "@/lib/quoteSchema";
import { pageMetadata } from "@/lib/seo";

const root = process.cwd();

/** "$1,000,000 per occurrence, 30 days" → ["1,000,000", "30"]. */
const numbers = (s: string) =>
  (s.match(/\d[\d,.½]*/g) ?? []).map((n) => n.replace(/[.,]$/, "")).sort();

describe("Spanish pages", () => {
  it("every service turned on has a Spanish name and summary", () => {
    const missing = enabledServices
      .map((s) => s.slug)
      .concat(handyman.enabled ? [handyman.slug] : [])
      .filter((slug) => !serviciosEs[slug]);
    expect(missing).toEqual([]);
  });

  it("every bookable job has a Spanish name and description", () => {
    expect(offers.map((o) => o.id).filter((id) => !ofertasEs[id])).toEqual([]);
  });

  it("the Spanish facts say the same numbers as the English ones", () => {
    const pairs: [string | undefined, string | undefined][] = [
      [business.insurance?.detail, business.es.insurance?.detail],
      [business.guarantee?.detail, business.es.guarantee?.detail],
      [business.travelRadius, business.es.travelRadius],
    ];
    for (const [en, es] of pairs) {
      if (!en) continue;
      expect(es, `Spanish wording missing for: ${en}`).toBeTruthy();
      expect(numbers(es ?? "")).toEqual(numbers(en));
    }
    if (business.insurance) {
      // "$1M" in English is "$1 millón" in Spanish.
      expect(business.insurance.short).toContain("$1M per occurrence");
      expect(business.es.insurance?.short).toContain("$1 millón por incidente");
    }
  });

  it("stay out of Google until a Spanish speaker reads them", () => {
    const meta = pageMetadata({ ...paginasEs.precios, lang: "es" });
    if (languages.es.reviewed) expect(meta.robots).toBeUndefined();
    else expect(meta.robots).toEqual({ index: false, follow: true });
    expect(meta.openGraph?.locale).toBe("es_US");
  });

  it("English pages link to Spanish ones only once those are reviewed", () => {
    const meta = pageMetadata({
      title: "Pricing",
      description: "x".repeat(60),
      path: "/pricing",
    });
    const languagesLinks = meta.alternates?.languages;
    if (languages.es.reviewed)
      expect(languagesLinks).toMatchObject({
        "es-US": expect.stringContaining("/es/precios"),
      });
    else expect(languagesLinks).toBeUndefined();
  });

  it("every language link opens a page that exists", () => {
    for (const [en, es] of Object.entries(spanishPaths)) {
      const enFile = join(root, "src/app/(site)", en, "page.tsx");
      const esFile = join(root, "src/app/(es)", es, "page.tsx");
      expect(existsSync(enFile), enFile).toBe(true);
      expect(existsSync(esFile), esFile).toBe(true);
      expect(englishPaths[es]).toBe(en);
    }
    expect(toSpanish("/guides/anything")).toBe("/es");
    expect(toEnglish("/es/anything")).toBe("/");
  });

  it("the forms open in English until their Spanish pages exist", () => {
    if (languages.es.bookingForm)
      expect(existsSync(join(root, "src/app/(es)/es/reservar/page.tsx"))).toBe(
        true,
      );
    if (languages.es.quoteForm)
      expect(
        existsSync(join(root, "src/app/(es)/es/cotizacion/page.tsx")),
      ).toBe(true);
  });

  it("the Spanish quote form has a Spanish word for every message", () => {
    for (const [key, en] of Object.entries(quoteMessages)) {
      const es = quoteFormEs.messages[key as keyof typeof quoteMessages];
      expect(es, key).toBeTruthy();
      expect(es, key).not.toBe(en);
      expect(translateQuoteMessage(en, quoteFormEs.messages)).toBe(es);
    }
    // A message it does not know stays as it is.
    expect(translateQuoteMessage("Something else.", quoteFormEs.messages)).toBe(
      "Something else.",
    );
    // Every service in the list has a Spanish name.
    for (const o of serviceOptions)
      expect(quoteFormEs.serviceNames?.[o.value], o.value).toBeTruthy();
    // Replies are in English, and the form says so.
    expect(quoteFormEs.consentAfter).toMatch(/en inglés/);
    expect(quoteFormEs.messageHint).toMatch(/en inglés/);
  });

  it("a request from the Spanish page tells Jacob so in the email", () => {
    const base = {
      name: "Ana",
      phone: "5105550100",
      email: "",
      location: "Fremont",
      service: "gutter-cleaning",
      message: "Hola",
      consent: "yes" as const,
      company: "",
    };
    const es = formatQuoteEmail({ ...base, source: "es-quote-page" }, 0);
    const en = formatQuoteEmail({ ...base, source: "quote-page" }, 0);
    expect(es.text).toContain("Sent from the Spanish page");
    expect(en.text).not.toContain("Spanish");
  });

  it("every Spanish page says calls and visits are in English", () => {
    for (const p of Object.values(paginasEs)) {
      const file = join(root, "src/app/(es)", p.path, "page.tsx");
      if (!existsSync(file)) continue;
      const src = readFileSync(file, "utf8");
      // The layout has it in the header and footer; each page has the note too.
      expect(/<EnglishOnly\b|Atendemos en inglés/.test(src), file).toBe(true);
    }
  });

  it("the page text stays within search result length", () => {
    for (const p of Object.values(paginasEs)) {
      expect(p.description.length, p.path).toBeGreaterThanOrEqual(50);
      expect(p.description.length, p.path).toBeLessThanOrEqual(160);
    }
  });
});

describe("the quote endpoint without JavaScript", () => {
  const form = (source: string) => {
    const f = new FormData();
    f.set("name", "Ana");
    f.set("phone", "5105550100");
    f.set("location", "Fremont");
    f.set("service", "gutter-cleaning");
    f.set("consent", "yes");
    f.set("source", source);
    return f;
  };
  const post = async (body: FormData) => {
    const { POST } = await import("@/app/api/quote/route");
    return POST(
      new Request("http://localhost/api/quote", { method: "POST", body }),
    );
  };

  it("sends a Spanish form to the Spanish thank-you page", async () => {
    // Tests run without an email key, which counts as sent outside production.
    const res = await post(form("es-quote-page"));
    expect(res.status).toBe(303);
    expect(new URL(res.headers.get("location")!).pathname).toBe(
      "/es/cotizacion/enviada",
    );
  });

  it("keeps English forms on the English thank-you page", async () => {
    const res = await post(form("quote-page"));
    expect(new URL(res.headers.get("location")!).pathname).toBe("/quote/sent");
  });

  it("shows a Spanish form's mistakes in Spanish", async () => {
    const f = form("es-quote-page");
    f.set("name", "");
    const res = await post(f);
    expect(res.status).toBe(400);
    const html = await res.text();
    expect(html).toContain('lang="es-US"');
    expect(html).toContain("Escriba su nombre.");
    expect(html).toContain('href="/es/cotizacion"');
  });
});
