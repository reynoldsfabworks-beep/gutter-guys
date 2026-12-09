import { z } from "zod";
import { langs, type Lang } from "@config/languages";
import { serviceOptions } from "./quoteSchema";
import { DATE_RE, END_TIME_RE, TIME_RE } from "./booking";

/** What a quote visit can be for: every offered service, plus "Not sure yet". */
export const visitServiceOptions = serviceOptions;

const phoneDigits = (v: string) => v.replace(/\D/g, "");

/**
 * The form's error messages in English. A translated booking form shows its
 * own words for each (src/content/<lang>/bookingForm.ts), matched by key.
 */
export const bookingMessages = {
  name: "Please tell us your name.",
  nameLong: "That name is too long.",
  phone: "Please enter a 10-digit phone number.",
  email: "Please enter a valid email address.",
  emailLong: "That email address is too long.",
  street: "Please enter the street address of the home.",
  streetLong: "That address is too long.",
  city: "Please enter the city.",
  cityLong: "That city name is too long.",
  zip: "Please enter a 5-digit ZIP code.",
  notesLong: "Please keep notes under 500 characters.",
  consent: "Please tick the box to agree to the booking terms.",
  slot: "Please pick a day and arrival window.",
  giftLong: "That gift certificate code is too long.",
} as const;

export type BookingMessageKey = keyof typeof bookingMessages;

/** The message in another language's words, by matching the English one. */
export function translateBookingMessage(
  message: string,
  words: Record<BookingMessageKey, string>,
): string {
  const key = (Object.keys(bookingMessages) as BookingMessageKey[]).find(
    (k) => bookingMessages[k] === message,
  );
  return key ? words[key] : message;
}

const m = bookingMessages;
const serviceValues = visitServiceOptions.map((o) => o.value);

/** Who and where: the same on a quote visit and a booked job. */
const contactFields = {
  name: z.string().trim().min(1, m.name).max(100, m.nameLong),
  phone: z
    .string()
    .trim()
    .max(30)
    .refine(
      (v) => phoneDigits(v).length >= 10 && phoneDigits(v).length <= 11,
      m.phone,
    ),
  email: z
    .string()
    .trim()
    .pipe(z.union([z.literal(""), z.email(m.email).max(200, m.emailLong)])),
  street: z.string().trim().min(3, m.street).max(120, m.streetLong),
  city: z.string().trim().min(2, m.city).max(60, m.cityLong),
  zip: z
    .string()
    .trim()
    .regex(/^\d{5}(-\d{4})?$/, m.zip),
  notes: z.string().trim().max(500, m.notesLong).default(""),
  consent: z.literal("yes", {
    error: m.consent,
  }),
  /** Honeypot: people never see or fill this. */
  company: z.string().max(200).default(""),
};

const slotField = z
  .string({ error: m.slot })
  .regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/, m.slot);

export const visitSchema = z.object({
  services: z
    .array(z.string())
    .transform((list) => [
      ...new Set(list.filter((v) => serviceValues.includes(v))),
    ])
    .refine(
      (list) => list.length > 0,
      "Please choose what you need a quote for.",
    ),
  slot: slotField,
  ...contactFields,
});

const optionalNumber = z.coerce.number().optional();

/** A job booked online at its listed price. The server prices it again. */
export const jobSchema = z.object({
  kind: z.literal("job"),
  job: z.object({
    offer: z.string().max(60),
    stories: optionalNumber,
    sqft: optionalNumber,
    option: z.string().max(60).optional(),
    qty: optionalNumber,
    extras: z
      .record(z.string().max(60), z.coerce.number().int().min(0).max(1000))
      .default({}),
    plan: z.string().max(60).default(""),
  }),
  slot: slotField,
  /** A neighbor's share link token, for the neighbor deal. */
  neighbor: z.string().max(80).default(""),
  /** A friend's referral link code, for the friend discount. */
  ref: z.string().max(40).default(""),
  /** "yes" when the customer ticked "text me when it's due again". */
  remind: z.string().max(5).optional(),
  /** "yes" to pay for a plan's first year up front. */
  prepay: z.string().max(5).optional(),
  /** "yes" when they ticked the senior, military or first responder box. */
  discount: z.string().max(5).optional(),
  /**
   * The language of the booking page ("es", "zh", "ar" and so on); left out on
   * the English page. The customer's confirmation is sent in it.
   */
  lang: z
    .enum(langs as [Lang, ...Lang[]])
    .optional()
    .catch(undefined),
  /** A gift certificate code, as typed. */
  gift: z.string().trim().max(20, m.giftLong).default(""),
  ...contactFields,
});

export type JobData = z.infer<typeof jobSchema>;

export type VisitData = z.infer<typeof visitSchema>;

/** Field order, so the error list reads top to bottom. */
export const visitFieldOrder = [
  "services",
  "slot",
  "name",
  "phone",
  "email",
  "street",
  "city",
  "zip",
  "notes",
  "consent",
] as const;

export type VisitField = (typeof visitFieldOrder)[number];

/** Time off the owner adds on the owner page. */
export const blockSchema = z
  .object({
    from: z.string().regex(DATE_RE, "Please pick a start date."),
    to: z.string().regex(DATE_RE, "Please pick an end date.").optional(),
    allDay: z.boolean(),
    start: z.string().regex(TIME_RE).optional(),
    end: z.string().regex(END_TIME_RE).optional(),
    note: z
      .string()
      .trim()
      .max(60, "Keep the note under 60 characters.")
      .default(""),
  })
  .refine((b) => !b.to || b.to >= b.from, {
    message: "The end date is before the start date.",
    path: ["to"],
  })
  .refine((b) => b.allDay || (b.start && b.end && b.end > b.start), {
    message: "Pick a start time before the end time, or block the whole day.",
    path: ["end"],
  });

export type BlockInput = z.infer<typeof blockSchema>;
