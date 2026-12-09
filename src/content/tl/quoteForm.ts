import { MAX_PHOTO_BYTES, MAX_PHOTOS, NOT_SURE } from "@/lib/quoteSchema";
import type { QuoteFormWords } from "@/content/quoteForm";
import { services } from "./services";
import { discountNumbers } from "@/lib/seniorMilitary";

/**
 * The photo quote form in Tagalog, on /tl/quote. Same keys as the English
 * words in src/content/quoteForm.ts.
 *
 * Draft translation, Dec 8, 2026. Not yet read by a Tagalog speaker; see
 * docs/TRANSLATIONS.md.
 */
export const quoteForm: QuoteFormWords = {
  messages: {
    name: "Ilagay ang inyong pangalan.",
    nameLong: "Masyadong mahaba ang pangalan.",
    phone: "Maglagay ng 10-digit na numero ng telepono.",
    email: "Maglagay ng tamang email address.",
    location: "Ilagay ang inyong lungsod o ZIP code.",
    service: "Pumili ng serbisyo.",
    messageLong: "Dapat mas maikli sa 2,000 character ang mensahe.",
    consent:
      "I-check ang kahon para makontak namin kayo tungkol sa request ninyo.",
    phoneOrEmail: "Magbigay ng telepono o email para masagot namin kayo.",
    photoCount: `Magdagdag ng hanggang ${MAX_PHOTOS} litrato.`,
    photoType: "Dapat JPEG, PNG, WebP o HEIC ang mga litrato.",
    photoSize:
      "Masyadong malaki ang mga litrato. Magdagdag ng mas maliit o mas kaunting litrato.",
  },
  serviceNames: {
    ...Object.fromEntries(
      Object.entries(services).map(([slug, s]) => [slug, s.name]),
    ),
    [NOT_SURE]: "Hindi pa ako sigurado",
  },
  required: "(kailangan)",
  optional: "(opsyonal)",
  name: "Inyong pangalan",
  phone: "Telepono",
  phoneHint: "Kailangan ng telepono o email.",
  email: "Email",
  location: "Lungsod o ZIP code",
  locationHint:
    "Hindi pa namin kailangan ang address. Hihingin lang namin ito kapag nag-book na ng pagbisita.",
  service: "Serbisyo",
  chooseService: "Pumili ng serbisyo",
  message: "Anong trabaho ang kailangan ninyo?",
  messageHint:
    "Halimbawa: ilang palapag ang bahay, may malalaking puno ba sa ibabaw ng bubong, anong pagkukumpuni ang kailangan, o anong mga araw ang puwede. Puwede kayong sumulat sa Tagalog; sasagot kami sa English.",
  photos: "Mga litrato ng trabaho",
  photosOptional: `(opsyonal, hanggang ${MAX_PHOTOS})`,
  photosHint: `JPEG, PNG, WebP o HEIC, hanggang ${MAX_PHOTO_BYTES / 1024 / 1024} MB lahat. Pinaliliit ang mga litrato bago ipadala, at natatanggal din ang nakatagong lokasyon sa mga ito.`,
  consentBefore: "Pumapayag ako na",
  consentAfter:
    "ay kumontak sa akin sa English sa telepono, text o email tungkol sa request na ito.",
  consentHint:
    "Ginagamit namin ang inyong detalye para lang sa request na ito, at hindi kailanman para sa ibang advertising. Tingnan ang",
  privacy: "patakaran sa privacy",
  privacyHref: "/privacy",
  linkNote: "(sa English)",
  sending: "Ipinapadala...",
  send: "Humingi ng presyo",
  termsBefore: "Sa pagpapadala, pumapayag kayo sa",
  terms: "mga tuntunin ng paggamit",
  termsHref: "/terms",
  checkOne: "Pakitingnan ang detalyeng ito:",
  checkMany: "Pakitingnan ang mga detalyeng ito:",
  failBefore: "Tumawag sa",
  failAfter: "at kukunin namin ang detalye ninyo sa telepono, sa English.",
  rateLimited:
    "Ilang request na ang naipadala ninyo sa maikling oras. Maghintay ng ilang minuto, o tawagan kami.",
  notSent: "Hindi maipadala ang request ninyo sa ngayon.",
  offline:
    "Hindi maipadala ang request ninyo. Pakitingnan ang inyong internet connection.",
  sentHeading: "Salamat, natanggap namin ang request ninyo",
  sentAfterName: "ay sasagot sa English sa telepono o email na ibinigay ninyo.",
  sentUrgent: "Kung apurahan, tumawag sa",
  discount: `Ako ay senior (${discountNumbers.age} taong gulang pataas), aktibong militar o beterano, o first responder`,
  discountHint: `${discountNumbers.percent}% diskwento sa isang beses na trabaho. Hindi ito isinasabay sa ibang diskwento: makukuha mo ang mas nakakatipid. Maaari naming hingin na makita ang ID sa pagbisita.`,
};
