import {
  MAX_PHOTO_BYTES,
  MAX_PHOTOS,
  quoteMessages,
  type QuoteMessageKey,
} from "@/lib/quoteSchema";
import { discountNumbers } from "@/lib/seniorMilitary";

/**
 * The words on the photo quote form. The Spanish ones are in
 * src/content/es/quoteForm.ts and must have every key (TypeScript checks).
 *
 * Where a sentence wraps the business name or phone number, it is split into
 * the words before and after, so the name and number stay untranslated.
 */
export type QuoteFormWords = {
  messages: Record<QuoteMessageKey, string>;
  /** Service names, by slug; anything missing keeps its English name. */
  serviceNames?: Record<string, string>;
  required: string;
  optional: string;
  name: string;
  phone: string;
  phoneHint: string;
  email: string;
  location: string;
  locationHint: string;
  service: string;
  chooseService: string;
  message: string;
  messageHint: string;
  photos: string;
  photosOptional: string;
  photosHint: string;
  consentBefore: string;
  consentAfter: string;
  consentHint: string;
  privacy: string;
  privacyHref: string;
  /** Extra words after a link that opens an English page, if any. */
  linkNote?: string;
  /** What ends a sentence: "." unless the language uses another mark. */
  stop?: string;
  sending: string;
  send: string;
  termsBefore: string;
  terms: string;
  termsHref: string;
  checkOne: string;
  checkMany: string;
  failBefore: string;
  failAfter: string;
  rateLimited: string;
  notSent: string;
  offline: string;
  sentHeading: string;
  sentAfterName: string;
  sentUrgent: string;
  /** The senior, military and first responder box. */
  discount: string;
  discountHint: string;
};

export const quoteFormEn: QuoteFormWords = {
  messages: quoteMessages,
  required: "(required)",
  optional: "(optional)",
  name: "Your name",
  phone: "Phone",
  phoneHint: "A phone number or an email is required.",
  email: "Email",
  location: "City or ZIP code",
  locationHint:
    "No street address yet. We only ask for it when we book a visit.",
  service: "Service",
  chooseService: "Choose a service",
  message: "What do you need done?",
  messageHint:
    "For example: how many stories, big trees over the roof, a handyman job you need, or what days suit you.",
  photos: "Photos of your gutters",
  photosOptional: `(optional, up to ${MAX_PHOTOS})`,
  photosHint: `JPEG, PNG, WebP or HEIC, up to ${MAX_PHOTO_BYTES / 1024 / 1024} MB in total. Photos are resized before sending, which also removes hidden location data.`,
  consentBefore: "I agree that",
  consentAfter: "may contact me by phone, text or email about this request.",
  consentHint:
    "We use your details only for this request, never for unrelated marketing. See the",
  privacy: "privacy policy",
  privacyHref: "/privacy",
  sending: "Sending...",
  send: "Send quote request",
  termsBefore: "By sending, you agree to the",
  terms: "terms of use",
  termsHref: "/terms",
  checkOne: "Please check this field:",
  checkMany: "Please check these fields:",
  failBefore: "Please call",
  failAfter: "and we will take your details over the phone.",
  rateLimited:
    "You have sent a few requests in a short time. Please wait a few minutes, or give us a call.",
  notSent: "Your request could not be sent right now.",
  offline: "Your request could not be sent. Please check your connection.",
  sentHeading: "Thanks, we got your request",
  sentAfterName:
    "will get back to you using the phone number or email you gave us.",
  sentUrgent: "If it is urgent, call",
  discount: `I'm a senior (${discountNumbers.age} or older), active duty military or a veteran, or a first responder`,
  discountHint: `${discountNumbers.percent}% off a one-time job. It is not combined with other discounts: you get whichever saves you more. We may ask to see an ID at the visit.`,
};
