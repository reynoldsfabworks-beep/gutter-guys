import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { business } from "@config/business";
import { languages } from "@config/languages";
import { offers } from "@config/offers";
import { enabledServices, handyman } from "@config/services";
import { ofertasEs } from "@/content/es/offers";
import { paginasEs } from "@/content/es/pages";
import { serviciosEs } from "@/content/es/services";
import { englishPaths, spanishPaths, toEnglish, toSpanish } from "@/lib/i18n";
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
    const hasForms =
      existsSync(join(root, "src/app/(es)/es/reservar/page.tsx")) &&
      existsSync(join(root, "src/app/(es)/es/cotizacion/page.tsx"));
    if (languages.es.forms) expect(hasForms).toBe(true);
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
