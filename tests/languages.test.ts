import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { business } from "@config/business";
import { langs, languages, type Lang } from "@config/languages";
import { offers } from "@config/offers";
import { enabledServices, handyman } from "@config/services";
import { getFaqs } from "@/content/faq";
import { fill, translatedFaqIds, type Translation } from "@/content/i18n";
import { serviceContent } from "@/content/services";
import { translations } from "@/content/translations";
import { formatQuoteEmail } from "@/lib/email";
import {
  englishPages,
  langOf,
  localPages,
  pathFor,
  servicePath,
  sourceLang,
  switchTo,
  toEnglish,
  toLanguage,
} from "@/lib/i18n";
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

/** How each language says "in English", which every reply promise names. */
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

/** Every string in a translation, by its key path ("pricing.range"). */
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

/** The {braces} a sentence fills in, each once. */
const braces = (s: string) => [
  ...new Set([...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort()),
];

describe.each(langs.map((l) => [languages[l].englishName, l] as const))(
  "%s pages",
  (_name, lang) => {
    const t: Translation = translations[lang];

    it("know which language they are", () => {
      expect(t.lang).toBe(lang);
    });

    it("name every service turned on", () => {
      const missing = enabledServices
        .map((s) => s.slug)
        .concat(handyman.enabled ? [handyman.slug] : [])
        .filter(
          (slug) => !t.services[slug]?.name || !t.services[slug]?.summary,
        );
      expect(missing).toEqual([]);
    });

    it("have its own page for every service with an English page", () => {
      const slugs = enabledServices
        .map((s) => s.slug)
        .filter((slug) => serviceContent[slug]);
      const file = join(
        root,
        `src/app/(${lang})`,
        localPages[lang].services,
        "[slug]",
        "page.tsx",
      );
      expect(existsSync(file), file).toBe(true);
      for (const slug of slugs) {
        const en = serviceContent[slug];
        const there = t.serviceDetails[slug];
        expect(there?.answer, `${lang} ${slug}`).toBeTruthy();
        // Every line of the English lists, so nothing is left out.
        expect(there?.includes.length, `${lang} ${slug}`).toBe(
          en.includes.length,
        );
        expect(there?.excludes?.length ?? 0, `${lang} ${slug}`).toBe(
          en.excludes?.length ?? 0,
        );
        const path = servicePath(lang, slug);
        expect(langOf(path)).toBe(lang);
        expect(toEnglish(path)).toBe(`/services/${slug}`);
        expect(toLanguage(lang, `/services/${slug}`)).toBe(path);
        for (const other of langs)
          expect(switchTo(other, path)).toBe(servicePath(other, slug));
        expect(switchTo("en", path)).toBe(`/services/${slug}`);
      }
    });

    it("keep service page search text to a sensible length", () => {
      // Chinese and Korean say more in fewer characters.
      const [min, max] =
        lang === "zh" ? [25, 80] : lang === "ko" ? [30, 110] : [50, 160];
      for (const s of enabledServices.filter((s) => serviceContent[s.slug])) {
        const words = t.services[s.slug];
        const text = fill(t.serviceDetail.description, {
          name: words.name,
          summary: words.summary,
        });
        expect(text.length, `${lang} ${s.slug}`).toBeGreaterThanOrEqual(min);
        expect(text.length, `${lang} ${s.slug}`).toBeLessThanOrEqual(max);
      }
    });

    it("name and describe every bookable job", () => {
      expect(
        offers.map((o) => o.id).filter((id) => !t.offers[id]?.name),
      ).toEqual([]);
    });

    it("say the same numbers as the English facts", () => {
      const local = business.local[lang];
      const pairs: [string | undefined, string | undefined][] = [
        [business.insurance?.detail, local.insurance?.detail],
        [business.guarantee?.detail, local.guarantee?.detail],
        [business.travelRadius, local.travelRadius],
      ];
      for (const [en, there] of pairs) {
        if (!en) continue;
        expect(there, `${lang} wording missing for: ${en}`).toBeTruthy();
        expect(numbers(there ?? "")).toEqual(numbers(en));
      }
      if (business.insurance) expect(local.insurance?.short).toMatch(/\$1/);
    });

    it("tell Jacob's story and promises with the English numbers", () => {
      const story = business.aboutStory ?? [];
      expect(t.about.story).toHaveLength(story.length);
      story.forEach((en, i) =>
        expect(numbers(t.about.story[i] ?? ""), `${lang} story ${i}`).toEqual(
          numbers(en),
        ),
      );
      const promises = business.commitments ?? [];
      expect(t.about.commitments).toHaveLength(promises.length);
      promises.forEach((en, i) => {
        const there = t.about.commitments[i];
        expect(
          numbers(`${there?.title} ${there?.body}`),
          `${lang} promise ${i}`,
        ).toEqual(numbers(`${en.title} ${en.body}`));
      });
    });

    it("answer the FAQ with no number the English answer lacks", () => {
      const english = new Map(getFaqs().map((f) => [f.id, f]));
      for (const id of translatedFaqIds) {
        const allowed = new Set(
          numbers(english.get(id)?.answer.join(" ") ?? ""),
        );
        for (const n of numbers(t.faq.items[id].answer))
          expect(allowed.has(n), `${lang} ${id}: ${n}`).toBe(true);
      }
    });

    it("fill in the same {braces} as the Spanish words", () => {
      // Spanish was written first, so it is the reference. Chinese writes
      // the state as 加州 rather than {state}, and puts the unit in the
      // field's own label ("籬笆長度（英尺）") rather than {units}.
      const reference = new Map(strings(translations.es));
      for (const [path, text] of strings(t)) {
        const want = braces(reference.get(path) ?? "").filter(
          (b) =>
            !(lang === "zh" && b === "state") &&
            !(
              lang === "zh" &&
              path === "bookingForm.form.countLabel" &&
              b === "units"
            ),
        );
        expect(braces(text), `${lang} ${path}`).toEqual(want);
      }
    });

    it("stay out of Google until listed", () => {
      const meta = pageMetadata({
        ...t.pages.pricing,
        path: pathFor(lang, "pricing"),
        lang,
      });
      if (languages[lang].listed) expect(meta.robots).toBeUndefined();
      else expect(meta.robots).toEqual({ index: false, follow: true });
      expect(meta.openGraph?.locale).toBe(languages[lang].ogLocale);
    });

    it("have a page for every link, and each maps back to English", () => {
      for (const [page, path] of Object.entries(localPages[lang])) {
        const file = join(root, `src/app/(${lang})`, path, "page.tsx");
        expect(existsSync(file), file).toBe(true);
        expect(langOf(path)).toBe(lang);
        const english = englishPages[page as keyof typeof englishPages];
        if (page === "quoteSent" || page === "bookManage") {
          // A language link on a thank-you or cancel page goes to the home
          // page (the cancel page needs the customer's own link).
          expect(toEnglish(path)).toBe("/");
          expect(toLanguage(lang, english)).toBe(pathFor(lang, "home"));
        } else {
          expect(toEnglish(path)).toBe(english);
          expect(toLanguage(lang, english)).toBe(path);
        }
      }
      expect(toLanguage(lang, "/guides/anything")).toBe(pathFor(lang, "home"));
      expect(switchTo("en", `${pathFor(lang, "home")}/anything`)).toBe("/");
    });

    it("keep search result text to a sensible length", () => {
      // Chinese and Korean say more in fewer characters.
      const [min, max] =
        lang === "zh" ? [25, 80] : lang === "ko" ? [30, 110] : [50, 160];
      for (const [page, p] of Object.entries(t.pages)) {
        expect(p.description.length, `${lang} ${page}`).toBeGreaterThanOrEqual(
          min,
        );
        expect(p.description.length, `${lang} ${page}`).toBeLessThanOrEqual(
          max,
        );
      }
    });

    it("translate every quote form message and service", () => {
      const w = t.quoteForm;
      for (const [key, en] of Object.entries(quoteMessages)) {
        const there = w.messages[key as keyof typeof quoteMessages];
        expect(there, key).toBeTruthy();
        expect(there, key).not.toBe(en);
        expect(translateQuoteMessage(en, w.messages)).toBe(there);
      }
      expect(translateQuoteMessage("Something else.", w.messages)).toBe(
        "Something else.",
      );
      for (const o of serviceOptions)
        expect(w.serviceNames?.[o.value], o.value).toBeTruthy();
    });

    it("say that replies, calls and visits are in English", () => {
      expect(t.quoteForm.consentAfter).toMatch(inEnglish[lang]);
      expect(t.quoteForm.messageHint).toMatch(inEnglish[lang]);
      expect(t.quoteForm.sentAfterName).toMatch(inEnglish[lang]);
      expect(t.ui.englishOnly.full).toMatch(inEnglish[lang]);
      expect(t.pages.quoteSent.answer).toMatch(inEnglish[lang]);
    });

    it("tell Jacob which language a request came from", () => {
      expect(sourceLang(`${lang}-quote-page`)).toBe(lang);
      const mail = formatQuoteEmail(
        {
          name: "Ana",
          phone: "5105550100",
          email: "",
          location: "Fremont",
          service: "gutter-cleaning",
          message: "Hola",
          consent: "yes",
          company: "",
          source: `${lang}-quote-page`,
        },
        0,
      );
      expect(mail.text).toContain(
        `Sent from the ${languages[lang].englishName} page`,
      );
    });
  },
);

describe("English pages and the language list", () => {
  it("English requests say nothing about another language", () => {
    expect(sourceLang("quote-page")).toBeUndefined();
    expect(sourceLang("storefront")).toBeUndefined();
    const mail = formatQuoteEmail(
      {
        name: "Ana",
        phone: "5105550100",
        email: "",
        location: "Fremont",
        service: "gutter-cleaning",
        message: "Hi",
        consent: "yes",
        company: "",
        source: "quote-page",
      },
      0,
    );
    expect(mail.text).not.toContain("Sent from the");
  });

  it("link to translated pages for search engines only once they are listed", () => {
    const meta = pageMetadata({
      title: "Pricing",
      description: "x".repeat(60),
      path: "/pricing",
    });
    const links = meta.alternates?.languages as
      | Record<string, string>
      | undefined;
    const listed = langs.filter((l) => languages[l].listed);
    if (listed.length === 0) expect(links).toBeUndefined();
    for (const l of listed)
      expect(links?.[languages[l].htmlLang]).toContain(pathFor(l, "pricing"));
  });

  it("every English page a language links to exists", () => {
    for (const path of Object.values(englishPages)) {
      const file = join(root, "src/app/(site)", path, "page.tsx");
      expect(existsSync(file), file).toBe(true);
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
  // Each request from its own address, so the rate limit stays out of it.
  let ip = 0;
  const post = async (body: FormData) => {
    const { POST } = await import("@/app/api/quote/route");
    return POST(
      new Request("http://localhost/api/quote", {
        method: "POST",
        body,
        headers: { "x-forwarded-for": `192.0.2.${++ip}` },
      }),
    );
  };

  it.each(langs)("sends a %s form to its own thank-you page", async (lang) => {
    // Tests run without an email key, which counts as sent outside production.
    const res = await post(form(`${lang}-quote-page`));
    expect(res.status).toBe(303);
    expect(new URL(res.headers.get("location")!).pathname).toBe(
      pathFor(lang, "quoteSent"),
    );
  });

  it("keeps English forms on the English thank-you page", async () => {
    const res = await post(form("quote-page"));
    expect(new URL(res.headers.get("location")!).pathname).toBe("/quote/sent");
  });

  it.each(langs)(
    "shows a %s form's mistakes in that language",
    async (lang) => {
      const f = form(`${lang}-quote-page`);
      f.set("name", "");
      const res = await post(f);
      expect(res.status).toBe(400);
      const html = await res.text();
      expect(html).toContain(`lang="${languages[lang].htmlLang}"`);
      expect(html).toContain(
        translations[lang].quoteForm.messages.name
          .replace(/&/g, "&amp;")
          .replace(/'/g, "&#39;"),
      );
      expect(html).toContain(`href="${pathFor(lang, "quote")}"`);
    },
  );
});
