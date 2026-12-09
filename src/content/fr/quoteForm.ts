import { MAX_PHOTO_BYTES, MAX_PHOTOS, NOT_SURE } from "@/lib/quoteSchema";
import type { QuoteFormWords } from "@/content/quoteForm";
import { discountNumbers } from "@/lib/seniorMilitary";
import { services } from "./services";

/**
 * The photo quote form in French, on /fr/quote. Same keys as the English
 * words in src/content/quoteForm.ts.
 *
 * Draft translation, Dec 9, 2026. Not yet read by a French speaker; see
 * docs/TRANSLATIONS.md.
 */
export const quoteForm: QuoteFormWords = {
  messages: {
    name: "Indiquez votre nom.",
    nameLong: "Le nom est trop long.",
    phone: "Indiquez un numéro de téléphone à 10 chiffres.",
    email: "Indiquez une adresse e-mail valide.",
    location: "Indiquez votre ville ou votre code postal.",
    service: "Choisissez un service.",
    messageLong: "Le message doit faire moins de 2 000 caractères.",
    consent:
      "Cochez la case pour que nous puissions vous contacter au sujet de votre demande.",
    phoneOrEmail:
      "Donnez-nous un téléphone ou un e-mail pour que nous puissions vous répondre.",
    photoCount: `Ajoutez jusqu'à ${MAX_PHOTOS} photos.`,
    photoType: "Les photos doivent être en JPEG, PNG, WebP ou HEIC.",
    photoSize:
      "Les photos sont trop lourdes. Ajoutez des photos plus petites ou moins nombreuses.",
  },
  serviceNames: {
    ...Object.fromEntries(
      Object.entries(services).map(([slug, s]) => [slug, s.name]),
    ),
    [NOT_SURE]: "Je ne sais pas encore",
  },
  required: "(obligatoire)",
  optional: "(facultatif)",
  name: "Votre nom",
  phone: "Téléphone",
  phoneHint: "Il nous faut un téléphone ou un e-mail.",
  email: "E-mail",
  location: "Ville ou code postal",
  locationHint:
    "Nous n'avons pas encore besoin de l'adresse. Nous la demandons seulement pour réserver une visite.",
  service: "Service",
  chooseService: "Choisissez un service",
  message: "De quel travail avez-vous besoin ?",
  messageHint:
    "Par exemple : combien de niveaux a la maison, s'il y a de grands arbres au-dessus du toit, quelle réparation il faut ou quels jours vous conviennent. Vous pouvez écrire en français ; nous répondons en anglais.",
  photos: "Photos du travail",
  photosOptional: `(facultatif, jusqu'à ${MAX_PHOTOS})`,
  photosHint: `JPEG, PNG, WebP ou HEIC, jusqu'à ${MAX_PHOTO_BYTES / 1024 / 1024} Mo au total. Les photos sont réduites avant l'envoi, ce qui efface aussi la position cachée qu'elles contiennent.`,
  consentBefore: "J'accepte que",
  consentAfter:
    "me contacte en anglais par téléphone, texto ou e-mail au sujet de cette demande.",
  consentHint:
    "Nous utilisons vos informations seulement pour cette demande, et jamais pour vous envoyer de la publicité pour autre chose. Voir la",
  privacy: "politique de confidentialité",
  privacyHref: "/privacy",
  linkNote: "(en anglais)",
  sending: "Envoi...",
  send: "Demander le prix",
  termsBefore: "En envoyant, vous acceptez les",
  terms: "conditions d'utilisation",
  termsHref: "/terms",
  checkOne: "Vérifiez cette information :",
  checkMany: "Vérifiez ces informations :",
  failBefore: "Appelez le",
  failAfter: "et nous prendrons vos informations par téléphone, en anglais.",
  rateLimited:
    "Vous avez envoyé plusieurs demandes en peu de temps. Attendez quelques minutes ou appelez-nous.",
  notSent: "Votre demande n'a pas pu être envoyée pour le moment.",
  offline:
    "Votre demande n'a pas pu être envoyée. Vérifiez votre connexion Internet.",
  sentHeading: "Merci, nous avons reçu votre demande",
  sentAfterName:
    "vous répondra en anglais au téléphone ou à l'e-mail que vous nous avez donné.",
  sentUrgent: "Si c'est urgent, appelez le",
  discount: `Je suis une personne âgée (${discountNumbers.age} ans ou plus), militaire en service actif ou ancien combattant, ou premier intervenant`,
  discountHint: `${discountNumbers.percent}\u00a0% de réduction sur un travail ponctuel. Elle ne se cumule pas avec d'autres réductions\u00a0: vous avez celle qui vous fait le plus économiser. Nous pouvons demander à voir une pièce d'identité lors de la visite.`,
};
