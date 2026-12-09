import { MAX_PHOTO_BYTES, MAX_PHOTOS, NOT_SURE } from "@/lib/quoteSchema";
import type { QuoteFormWords } from "@/content/quoteForm";
import { services } from "./services";
import { discountNumbers } from "@/lib/seniorMilitary";

/**
 * The photo quote form in Spanish, on /es/cotizacion. Same keys as the
 * English words in src/content/quoteForm.ts.
 *
 * Draft translation, Dec 8, 2026. Not yet read by a Spanish speaker; see
 * docs/TRANSLATIONS.md.
 */
export const quoteForm: QuoteFormWords = {
  messages: {
    name: "Escriba su nombre.",
    nameLong: "El nombre es demasiado largo.",
    phone: "Escriba un número de teléfono de 10 dígitos.",
    email: "Escriba un correo electrónico válido.",
    location: "Escriba su ciudad o código postal.",
    service: "Elija un servicio.",
    messageLong: "El mensaje debe tener menos de 2,000 caracteres.",
    consent:
      "Marque la casilla para que podamos comunicarnos con usted sobre su solicitud.",
    phoneOrEmail: "Denos un teléfono o un correo para poder responderle.",
    photoCount: `Agregue hasta ${MAX_PHOTOS} fotos.`,
    photoType: "Las fotos deben ser JPEG, PNG, WebP o HEIC.",
    photoSize:
      "Las fotos pesan demasiado. Agregue fotos más pequeñas o menos fotos.",
  },
  serviceNames: {
    ...Object.fromEntries(
      Object.entries(services).map(([slug, s]) => [slug, s.name]),
    ),
    [NOT_SURE]: "Todavía no sé",
  },
  required: "(obligatorio)",
  optional: "(opcional)",
  name: "Su nombre",
  phone: "Teléfono",
  phoneHint: "Necesitamos un teléfono o un correo.",
  email: "Correo electrónico",
  location: "Ciudad o código postal",
  locationHint:
    "Todavía no necesitamos la dirección. Se la pedimos solo cuando reservamos una visita.",
  service: "Servicio",
  chooseService: "Elija un servicio",
  message: "¿Qué trabajo necesita?",
  messageHint:
    "Por ejemplo: cuántos pisos tiene la casa, si hay árboles grandes sobre el techo, qué arreglo necesita o qué días le quedan bien. Puede escribir en español; le respondemos en inglés.",
  photos: "Fotos del trabajo",
  photosOptional: `(opcional, hasta ${MAX_PHOTOS})`,
  photosHint: `JPEG, PNG, WebP o HEIC, hasta ${MAX_PHOTO_BYTES / 1024 / 1024} MB en total. Las fotos se achican antes de enviarse, y así también se borra la ubicación escondida en ellas.`,
  consentBefore: "Acepto que",
  consentAfter:
    "se comunique conmigo en inglés por teléfono, mensaje de texto o correo sobre esta solicitud.",
  consentHint:
    "Usamos sus datos solo para esta solicitud y nunca para mandarle publicidad de otras cosas. Vea la",
  privacy: "política de privacidad",
  privacyHref: "/privacy",
  linkNote: "(en inglés)",
  sending: "Enviando...",
  send: "Pedir el precio",
  termsBefore: "Al enviar, acepta los",
  terms: "términos de uso",
  termsHref: "/terms",
  checkOne: "Revise este dato:",
  checkMany: "Revise estos datos:",
  failBefore: "Llame al",
  failAfter: "y le tomamos los datos por teléfono, en inglés.",
  rateLimited:
    "Mandó varias solicitudes en poco tiempo. Espere unos minutos o llámenos.",
  notSent: "Su solicitud no se pudo enviar en este momento.",
  offline: "Su solicitud no se pudo enviar. Revise su conexión a internet.",
  sentHeading: "Gracias, recibimos su solicitud",
  sentAfterName: "le responderá en inglés al teléfono o al correo que nos dio.",
  sentUrgent: "Si es urgente, llame al",
  discount: `Soy una persona mayor (${discountNumbers.age} años o más), militar en servicio activo o veterano, o personal de primera respuesta`,
  discountHint: `${discountNumbers.percent}% de descuento en un trabajo de una sola vez. No se combina con otros descuentos: usted recibe el que le ahorre más. Podemos pedirle una identificación en la visita.`,
};
