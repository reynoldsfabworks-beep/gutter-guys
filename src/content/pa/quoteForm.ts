import { MAX_PHOTO_BYTES, MAX_PHOTOS, NOT_SURE } from "@/lib/quoteSchema";
import type { QuoteFormWords } from "@/content/quoteForm";
import { services } from "./services";
import { discountNumbers } from "@/lib/seniorMilitary";

/**
 * The photo quote form in Punjabi (Gurmukhi), on /pa/quote. Same keys as
 * the English words in src/content/quoteForm.ts.
 *
 * Draft translation, Dec 8, 2026. Not yet read by a Punjabi speaker; see
 * docs/TRANSLATIONS.md.
 */
export const quoteForm: QuoteFormWords = {
  messages: {
    name: "ਆਪਣਾ ਨਾਮ ਲਿਖੋ।",
    nameLong: "ਨਾਮ ਬਹੁਤ ਲੰਬਾ ਹੈ।",
    phone: "10 ਅੰਕਾਂ ਵਾਲਾ ਫ਼ੋਨ ਨੰਬਰ ਲਿਖੋ।",
    email: "ਸਹੀ ਈਮੇਲ ਪਤਾ ਲਿਖੋ।",
    location: "ਆਪਣਾ ਸ਼ਹਿਰ ਜਾਂ ਜ਼ਿਪ ਕੋਡ ਲਿਖੋ।",
    service: "ਇੱਕ ਸੇਵਾ ਚੁਣੋ।",
    messageLong: "ਸੁਨੇਹਾ 2,000 ਅੱਖਰਾਂ ਤੋਂ ਛੋਟਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।",
    consent:
      "ਡੱਬੇ 'ਤੇ ਨਿਸ਼ਾਨ ਲਗਾਓ, ਤਾਂ ਜੋ ਅਸੀਂ ਤੁਹਾਡੀ ਬੇਨਤੀ ਬਾਰੇ ਤੁਹਾਡੇ ਨਾਲ ਸੰਪਰਕ ਕਰ ਸਕੀਏ।",
    phoneOrEmail:
      "ਸਾਨੂੰ ਫ਼ੋਨ ਨੰਬਰ ਜਾਂ ਈਮੇਲ ਦਿਓ, ਤਾਂ ਜੋ ਅਸੀਂ ਤੁਹਾਨੂੰ ਜਵਾਬ ਦੇ ਸਕੀਏ।",
    photoCount: `ਵੱਧ ਤੋਂ ਵੱਧ ${MAX_PHOTOS} ਫ਼ੋਟੋਆਂ ਜੋੜੋ।`,
    photoType: "ਫ਼ੋਟੋਆਂ JPEG, PNG, WebP ਜਾਂ HEIC ਹੋਣੀਆਂ ਚਾਹੀਦੀਆਂ ਹਨ।",
    photoSize: "ਫ਼ੋਟੋਆਂ ਬਹੁਤ ਵੱਡੀਆਂ ਹਨ। ਛੋਟੀਆਂ ਜਾਂ ਘੱਟ ਫ਼ੋਟੋਆਂ ਜੋੜੋ।",
  },
  serviceNames: {
    ...Object.fromEntries(
      Object.entries(services).map(([slug, s]) => [slug, s.name]),
    ),
    [NOT_SURE]: "ਅਜੇ ਪੱਕਾ ਨਹੀਂ ਪਤਾ",
  },
  required: "(ਲਾਜ਼ਮੀ)",
  optional: "(ਮਰਜ਼ੀ ਨਾਲ)",
  name: "ਤੁਹਾਡਾ ਨਾਮ",
  phone: "ਫ਼ੋਨ",
  phoneHint: "ਸਾਨੂੰ ਫ਼ੋਨ ਨੰਬਰ ਜਾਂ ਈਮੇਲ ਵਿੱਚੋਂ ਇੱਕ ਚਾਹੀਦਾ ਹੈ।",
  email: "ਈਮੇਲ",
  location: "ਸ਼ਹਿਰ ਜਾਂ ਜ਼ਿਪ ਕੋਡ",
  locationHint:
    "ਅਜੇ ਸਾਨੂੰ ਪਤਾ ਨਹੀਂ ਚਾਹੀਦਾ। ਅਸੀਂ ਉਹ ਸਿਰਫ਼ ਵਿਜ਼ਿਟ ਬੁੱਕ ਕਰਨ ਵੇਲੇ ਪੁੱਛਦੇ ਹਾਂ।",
  service: "ਸੇਵਾ",
  chooseService: "ਇੱਕ ਸੇਵਾ ਚੁਣੋ",
  message: "ਤੁਹਾਨੂੰ ਕਿਹੜਾ ਕੰਮ ਕਰਵਾਉਣਾ ਹੈ?",
  messageHint:
    "ਜਿਵੇਂ: ਘਰ ਕਿੰਨੀਆਂ ਮੰਜ਼ਿਲਾਂ ਦਾ ਹੈ, ਛੱਤ ਉੱਤੇ ਵੱਡੇ ਰੁੱਖ ਹਨ ਜਾਂ ਨਹੀਂ, ਕਿਹੜੀ ਮੁਰੰਮਤ ਚਾਹੀਦੀ ਹੈ ਜਾਂ ਕਿਹੜੇ ਦਿਨ ਠੀਕ ਰਹਿਣਗੇ। ਤੁਸੀਂ ਪੰਜਾਬੀ ਵਿੱਚ ਲਿਖ ਸਕਦੇ ਹੋ; ਅਸੀਂ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਜਵਾਬ ਦੇਵਾਂਗੇ।",
  photos: "ਕੰਮ ਦੀਆਂ ਫ਼ੋਟੋਆਂ",
  photosOptional: `(ਮਰਜ਼ੀ ਨਾਲ, ${MAX_PHOTOS} ਤੱਕ)`,
  photosHint: `JPEG, PNG, WebP ਜਾਂ HEIC, ਕੁੱਲ ${MAX_PHOTO_BYTES / 1024 / 1024} MB ਤੱਕ। ਭੇਜਣ ਤੋਂ ਪਹਿਲਾਂ ਫ਼ੋਟੋਆਂ ਛੋਟੀਆਂ ਕੀਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ, ਅਤੇ ਇਸ ਨਾਲ ਉਹਨਾਂ ਵਿੱਚ ਲੁਕੀ ਲੋਕੇਸ਼ਨ ਵੀ ਹਟ ਜਾਂਦੀ ਹੈ।`,
  consentBefore: "ਮੈਂ ਸਹਿਮਤ ਹਾਂ ਕਿ",
  consentAfter:
    "ਇਸ ਬੇਨਤੀ ਬਾਰੇ ਮੇਰੇ ਨਾਲ ਫ਼ੋਨ, ਟੈਕਸਟ ਮੈਸੇਜ ਜਾਂ ਈਮੇਲ ਰਾਹੀਂ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਸੰਪਰਕ ਕਰੇ।",
  consentHint:
    "ਅਸੀਂ ਤੁਹਾਡੀ ਜਾਣਕਾਰੀ ਸਿਰਫ਼ ਇਸ ਬੇਨਤੀ ਲਈ ਵਰਤਦੇ ਹਾਂ, ਕਦੇ ਹੋਰ ਚੀਜ਼ਾਂ ਦੀ ਮਸ਼ਹੂਰੀ ਲਈ ਨਹੀਂ। ਵੇਖੋ",
  privacy: "ਪ੍ਰਾਈਵੇਸੀ ਪਾਲਿਸੀ",
  privacyHref: "/privacy",
  linkNote: "(ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ)",
  sending: "ਭੇਜਿਆ ਜਾ ਰਿਹਾ ਹੈ...",
  send: "ਕੀਮਤ ਪੁੱਛੋ",
  termsBefore: "ਭੇਜ ਕੇ, ਤੁਸੀਂ ਇਹ ਮੰਨਦੇ ਹੋ:",
  terms: "ਵਰਤੋਂ ਦੀਆਂ ਸ਼ਰਤਾਂ",
  termsHref: "/terms",
  checkOne: "ਇਹ ਜਾਣਕਾਰੀ ਜਾਂਚੋ:",
  checkMany: "ਇਹ ਜਾਣਕਾਰੀਆਂ ਜਾਂਚੋ:",
  failBefore: "ਕਾਲ ਕਰੋ",
  failAfter: "ਅਤੇ ਅਸੀਂ ਫ਼ੋਨ 'ਤੇ, ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ, ਤੁਹਾਡੀ ਜਾਣਕਾਰੀ ਲੈ ਲਵਾਂਗੇ।",
  rateLimited:
    "ਤੁਸੀਂ ਥੋੜ੍ਹੇ ਸਮੇਂ ਵਿੱਚ ਕਈ ਬੇਨਤੀਆਂ ਭੇਜੀਆਂ। ਕੁਝ ਮਿੰਟ ਰੁਕੋ ਜਾਂ ਸਾਨੂੰ ਕਾਲ ਕਰੋ।",
  notSent: "ਤੁਹਾਡੀ ਬੇਨਤੀ ਇਸ ਵੇਲੇ ਨਹੀਂ ਭੇਜੀ ਜਾ ਸਕੀ।",
  offline: "ਤੁਹਾਡੀ ਬੇਨਤੀ ਨਹੀਂ ਭੇਜੀ ਜਾ ਸਕੀ। ਆਪਣਾ ਇੰਟਰਨੈੱਟ ਕੁਨੈਕਸ਼ਨ ਜਾਂਚੋ।",
  sentHeading: "ਧੰਨਵਾਦ, ਸਾਨੂੰ ਤੁਹਾਡੀ ਬੇਨਤੀ ਮਿਲ ਗਈ",
  sentAfterName:
    "ਤੁਹਾਡੇ ਦਿੱਤੇ ਫ਼ੋਨ ਜਾਂ ਈਮੇਲ 'ਤੇ ਤੁਹਾਨੂੰ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਜਵਾਬ ਦੇਵੇਗਾ।",
  sentUrgent: "ਜੇ ਜਲਦੀ ਹੈ, ਤਾਂ ਕਾਲ ਕਰੋ",
  discount: `ਮੈਂ ਸੀਨੀਅਰ (${discountNumbers.age} ਸਾਲ ਜਾਂ ਵੱਧ), ਸਰਗਰਮ ਫ਼ੌਜੀ ਜਾਂ ਸਾਬਕਾ ਫ਼ੌਜੀ, ਜਾਂ ਫ਼ਸਟ ਰਿਸਪਾਂਡਰ ਹਾਂ`,
  discountHint: `ਇੱਕ ਵਾਰ ਦੇ ਕੰਮ 'ਤੇ ${discountNumbers.percent}% ਛੋਟ। ਇਹ ਹੋਰ ਛੋਟਾਂ ਨਾਲ ਨਹੀਂ ਜੁੜਦੀ: ਜਿਸ ਨਾਲ ਤੁਹਾਡੀ ਵੱਧ ਬੱਚਤ ਹੋਵੇ, ਉਹੀ ਮਿਲਦੀ ਹੈ। ਕੰਮ 'ਤੇ ਆਉਣ ਵੇਲੇ ਅਸੀਂ ਤੁਹਾਡਾ ਪਛਾਣ ਪੱਤਰ ਵੇਖਣ ਲਈ ਕਹਿ ਸਕਦੇ ਹਾਂ।`,
};
