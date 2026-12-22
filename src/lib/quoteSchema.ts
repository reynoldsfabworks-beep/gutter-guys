import * as z from "zod/mini";
import { enabledServices, handyman } from "@config/services";

export const NOT_SURE = "not-sure";

export const serviceOptions = [
  ...enabledServices.map((s) => ({ value: s.slug, label: s.name })),
  ...(handyman.enabled ? [{ value: handyman.slug, label: handyman.name }] : []),
  { value: NOT_SURE, label: "Not sure yet" },
];

export const MAX_PHOTOS = 3;
/** Vercel functions accept request bodies up to 4.5 MB, so photos are capped (and shrunk in the browser first). */
export const MAX_PHOTO_BYTES = 4 * 1024 * 1024;
export const PHOTO_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
];

const phoneDigits = (v: string) => v.replace(/\D/g, "");

/**
 * Every message the quote form can show, in English. The Spanish ones are in
 * src/content/es/quoteForm.ts, under the same keys. The server sends these
 * English messages back; the form swaps in the words for its language.
 */
export const quoteMessages = {
  name: "Please tell us your name.",
  nameLong: "That name is too long.",
  phone: "Please enter a 10-digit phone number.",
  email: "Please enter a valid email address.",
  location: "Please tell us your city or ZIP code.",
  service: "Please choose a service.",
  messageLong: "Please keep the message under 2,000 characters.",
  consent: "Please tick the box so we can contact you about your request.",
  phoneOrEmail: "Please give us a phone number or an email so we can reply.",
  photoCount: `Please attach up to ${MAX_PHOTOS} photos.`,
  photoType: "Photos must be JPEG, PNG, WebP or HEIC images.",
  photoSize: "Photos are too large. Please attach smaller or fewer photos.",
} as const;

export type QuoteMessageKey = keyof typeof quoteMessages;

/** The message in another language's words, by matching the English one. */
export function translateQuoteMessage(
  message: string,
  words: Record<QuoteMessageKey, string>,
): string {
  const key = (Object.keys(quoteMessages) as QuoteMessageKey[]).find(
    (k) => quoteMessages[k] === message,
  );
  return key ? words[key] : message;
}

// zod/mini, not "zod": the same rules, but the home page's estimate form
// sends phones about 30 KB less code (Dec 22, 2026). A check without its
// own message here says "Invalid input".
export const quoteSchema = z
  .object({
    name: z
      .string()
      .check(
        z.trim(),
        z.minLength(1, quoteMessages.name),
        z.maxLength(100, quoteMessages.nameLong),
      ),
    phone: z.string().check(
      z.trim(),
      z.maxLength(30),
      z.refine(
        (v) =>
          v === "" ||
          (phoneDigits(v).length >= 10 && phoneDigits(v).length <= 11),
        { message: quoteMessages.phone },
      ),
    ),
    email: z.union([
      z.literal(""),
      z.email(quoteMessages.email).check(z.maxLength(200)),
    ]),
    location: z
      .string()
      .check(
        z.trim(),
        z.minLength(2, quoteMessages.location),
        z.maxLength(120),
      ),
    service: z.enum(
      serviceOptions.map((o) => o.value) as [string, ...string[]],
      {
        error: quoteMessages.service,
      },
    ),
    message: z
      .string()
      .check(z.trim(), z.maxLength(2000, quoteMessages.messageLong)),
    /** The visitor ticked "I agree to be contacted about this request". Required. */
    consent: z.literal("yes", {
      error: quoteMessages.consent,
    }),
    /** "yes" when they ticked the senior, military or first responder box. */
    discount: z.optional(z.string().check(z.maxLength(5))),
    /** Honeypot: hidden from people, filled in by bots. */
    company: z.string().check(z.maxLength(200)),
    /** Where the form was sent from, for analytics. */
    source: z.string().check(z.trim(), z.maxLength(60)),
  })
  .check(
    z.refine(
      (d: { phone: string; email: string }) => d.phone !== "" || d.email !== "",
      {
        message: quoteMessages.phoneOrEmail,
        path: ["phone"],
        // Check this even when other fields have errors, so every problem shows at once.
        when: (payload) =>
          !payload.issues.some(
            (i) => i.path?.[0] === "phone" || i.path?.[0] === "email",
          ),
      },
    ),
  );

export type QuoteData = z.infer<typeof quoteSchema>;

const text = (v: FormDataEntryValue | null) => (typeof v === "string" ? v : "");

/** Reads the text fields from a submitted form (missing fields become ""). */
export function fieldsFromFormData(
  form: FormData,
): Record<keyof QuoteData, string> {
  return {
    name: text(form.get("name")),
    phone: text(form.get("phone")),
    email: text(form.get("email")).trim(),
    location: text(form.get("location")),
    consent: text(form.get("consent")),
    service: text(form.get("service")),
    message: text(form.get("message")),
    discount: text(form.get("discount")),
    company: text(form.get("company")),
    source: text(form.get("source")),
  };
}

export type PhotoCheck =
  | { ok: true; photos: File[] }
  | { ok: false; message: string };

/** Validates uploaded photos: count, type and total size. Empty file inputs are ignored. */
export function checkPhotos(entries: FormDataEntryValue[]): PhotoCheck {
  const photos = entries.filter(
    (e): e is File => typeof e !== "string" && e.size > 0,
  );
  if (photos.length > MAX_PHOTOS)
    return { ok: false, message: quoteMessages.photoCount };
  if (photos.some((p) => !PHOTO_TYPES.includes(p.type))) {
    return {
      ok: false,
      message: quoteMessages.photoType,
    };
  }
  const total = photos.reduce((sum, p) => sum + p.size, 0);
  if (total > MAX_PHOTO_BYTES)
    return {
      ok: false,
      message: quoteMessages.photoSize,
    };
  return { ok: true, photos };
}

export function isSpam(d: Pick<QuoteData, "company">): boolean {
  return d.company.trim() !== "";
}
