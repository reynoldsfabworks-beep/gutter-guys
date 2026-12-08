import { business } from "@config/business";
import { emailConfig, isEmailConfigured, sendQuoteEmail } from "@/lib/email";
import {
  checkPhotos,
  fieldsFromFormData,
  isSpam,
  quoteSchema,
  translateQuoteMessage,
} from "@/lib/quoteSchema";
import { dirOf, languages, type Lang } from "@config/languages";
import { translations } from "@/content/translations";
import { pathFor, sourceLang } from "@/lib/i18n";
import { createRateLimiter } from "@/lib/rateLimit";

// 5 requests per IP per 10 minutes (per server instance).
const limiter = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c);

/** Words for the no-JavaScript pages, in the form's language. */
type PageWords = {
  lang: string;
  /** "rtl" for Arabic. */
  dir: "ltr" | "rtl";
  notSent: string;
  fix: string;
  back: string;
  backHref: string;
  or: string;
  sent: string;
  unavailable: string;
  sendFailed: string;
  say: (m: string) => string;
};

const english: PageWords = {
  lang: "en-US",
  dir: "ltr",
  notSent: "Your request was not sent",
  fix: "Some details need fixing",
  back: "Back to the quote form",
  backHref: "/quote",
  or: "or call",
  sent: "/quote/sent",
  unavailable: "Online requests are not available right now.",
  sendFailed: "Your request could not be sent right now.",
  say: (m) => m,
};

function wordsIn(lang: Lang): PageWords {
  const t = translations[lang];
  return {
    lang: languages[lang].htmlLang,
    dir: dirOf(lang),
    ...t.server,
    backHref: pathFor(lang, "quote"),
    sent: pathFor(lang, "quoteSent"),
    sendFailed: t.quoteForm.notSent,
    say: (m) => translateQuoteMessage(m, t.quoteForm.messages),
  };
}

/** The form's language, from its source ("es-quote-page" is Spanish). */
const wordsFor = (source: string): PageWords => {
  const lang = sourceLang(source);
  return lang ? wordsIn(lang) : english;
};

/** Minimal page for browsers without JavaScript (the form posted directly here). */
function htmlPage(status: number, title: string, lines: string[], w: PageWords = english): Response {
  const body = `<!doctype html><html lang="${w.lang}" dir="${w.dir}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${escapeHtml(
    title,
  )} | ${escapeHtml(business.name)}</title><style>body{font-family:Arial,sans-serif;max-width:40rem;margin:3rem auto;padding:0 1rem;color:#102A48;line-height:1.6}a{color:#102A48;font-weight:bold}</style></head><body><h1>${escapeHtml(
    title,
  )}</h1>${lines.map((l) => `<p>${escapeHtml(l)}</p>`).join("")}<p><a href="${w.backHref}">${escapeHtml(w.back)}</a> ${escapeHtml(w.or)} <a translate="no" href="tel:${
    business.phone.e164
  }">${escapeHtml(business.phone.display)}</a>.</p></body></html>`;
  return new Response(body, { status, headers: { "Content-Type": "text/html; charset=utf-8" } });
}

export async function POST(request: Request) {
  const wantsJson = (request.headers.get("accept") ?? "").includes("application/json");
  // English until the form is read; a translated form then switches the words.
  let w = english;
  const fail = (status: number, error: string, message: string, extra: Record<string, unknown> = {}, headers: HeadersInit = {}) =>
    wantsJson
      ? Response.json({ ok: false, error, ...extra }, { status, headers })
      : htmlPage(status, w.notSent, [message], w);
  const success = () =>
    wantsJson ? Response.json({ ok: true }) : Response.redirect(new URL(w.sent, request.url), 303);

  const rate = limiter(clientIp(request));
  if (!rate.ok) {
    return fail(429, "rate_limited", "You have sent several requests in a short time. Please wait a few minutes.", {}, {
      "Retry-After": String(rate.retryAfterSeconds),
    });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail(400, "invalid_form", "The form could not be read. Please try again.");
  }

  const fields = fieldsFromFormData(form);
  w = wordsFor(fields.source);
  const parsed = quoteSchema.safeParse(fields);
  const photos = checkPhotos(form.getAll("photos"));
  if (!parsed.success || !photos.ok) {
    const issues = [
      ...(parsed.success ? [] : parsed.error.issues.map((i) => ({ path: String(i.path[0] ?? ""), message: i.message }))),
      ...(photos.ok ? [] : [{ path: "photos", message: photos.message }]),
    ];
    return wantsJson
      ? Response.json({ ok: false, error: "invalid", issues }, { status: 400 })
      : htmlPage(400, w.fix, issues.map((i) => w.say(i.message)), w);
  }

  // Honeypot filled: pretend it worked so bots learn nothing, but send nothing.
  if (isSpam(parsed.data)) return success();

  const config = emailConfig();
  if (!isEmailConfigured(config)) {
    if (process.env.NODE_ENV !== "production") {
      // Development only. No names, phone numbers, emails, addresses or messages in logs.
      console.info(
        `[quote] Email is not configured, so nothing was sent. Received a request for "${parsed.data.service}" with ${photos.photos.length} photo(s).`,
      );
      return success();
    }
    console.error("[quote] RESEND_API_KEY is missing.");
    return fail(503, "not_configured", w.unavailable);
  }

  try {
    await sendQuoteEmail(parsed.data, photos.photos, config);
    return success();
  } catch (err) {
    console.error("[quote] Email send failed:", err instanceof Error ? err.message : "unknown error");
    return fail(502, "send_failed", w.sendFailed);
  }
}
