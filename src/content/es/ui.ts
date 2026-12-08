import type { Translation } from "@/content/i18n";

/**
 * Words used across the Spanish pages: header, menu, footer, buttons, the
 * phone bar, the analytics choice panel and the no-JavaScript form replies.
 * Page text is in src/content/es/pages.ts.
 *
 * Draft translation, Dec 8, 2026. Not yet read by a Spanish speaker; see
 * docs/TRANSLATIONS.md. "Usted" throughout, and words used in California
 * (canaletas, bajantes, banqueta, botes de basura).
 */
export const ui: Translation["ui"] = {
  skipLink: "Saltar al contenido principal",
  homeLabel: "página de inicio",
  tagline: "Canaletas y cuidado del hogar",
  menu: "Menú",
  mainNavLabel: "Principal",
  newTab: "(se abre en una pestaña nueva)",
  nav: { services: "Servicios", pricing: "Precios", contact: "Contacto" },
  englishOnly: {
    short: "Atendemos en inglés",
    full: "Hablamos inglés. Las llamadas, los mensajes de texto y las visitas son en inglés.",
    detail:
      "Puede ver los precios en estas páginas. Si nos escribe, el mensaje de texto ya viene escrito en inglés para que podamos leerlo.",
  },
  translationNote:
    "Estas páginas son una traducción de nuestro sitio en inglés. Si algo no coincide, vale lo que dice la página en inglés.",
  call: "Llamar",
  callUs: "Llame al",
  text: "Texto",
  textPhotos: "Mándenos fotos por texto",
  seePrice: "Ver precio",
  seeMyPrice: "Ver mi precio",
  bookOnline: "Ver precios y reservar",
  getQuote: "Pedir un precio",
  sendPhotos: "Mandar fotos para un precio",
  inEnglish: "(en inglés)",
  from: "Desde",
  quoted: "Se cotiza",
  moreInfo: "Más información",
  textBodyNote:
    "El mensaje ya viene escrito en inglés: «Hola, quisiera un precio. Aquí van fotos del trabajo». Solo agregue las fotos y envíelo.",
  openAlways: "Abierto las 24 horas, los 7 días",
  callBarLabel: "Llamar, mandar un texto o ver el precio",
  breadcrumbHome: "Inicio",
  otherLanguages: "Otros idiomas",
};

export const footer: Translation["footer"] = {
  based:
    "Con base en {city}, {state}. Trabajamos en el Área de la Bahía de San Francisco y en ciudades {radius}.",
  basedNoRadius:
    "Con base en {city}, {state}. Trabajamos en el Área de la Bahía de San Francisco y condados cercanos.",
  textAt: "Mande un texto al",
  pages: "Páginas en español",
  english: "Páginas en inglés",
  englishLinks: [
    { href: "/about", label: "Quiénes somos" },
    { href: "/faq", label: "Preguntas frecuentes" },
    { href: "/service-areas", label: "Ciudades donde trabajamos" },
    { href: "/privacy", label: "Política de privacidad" },
    { href: "/terms", label: "Términos" },
    { href: "/cookies", label: "Política de cookies" },
    { href: "/accessibility", label: "Accesibilidad" },
  ],
  findUs: "Encuéntrenos en internet",
  rights:
    "Limpieza de canaletas y ventanas y cuidado del hogar en el Área de la Bahía de San Francisco.",
  cookieSettings: "Configuración de cookies",
};

export const consent: Translation["consent"] = {
  heading: "¿Contamos su visita?",
  body: "Usamos Vercel Web Analytics para ver qué páginas le sirven a la gente. Sin cookies, sin rastreo entre sitios, y nunca ve lo que usted escribe.",
  countedNow: " Ahora mismo sus visitas se cuentan.",
  notCountedNow: " Ahora mismo sus visitas no se cuentan.",
  policy: "Leer la política de cookies (en inglés)",
  yes: "Contar mi visita",
  no: "No contar mi visita",
};

export const server: Translation["server"] = {
  notSent: "Su solicitud no se envió",
  fix: "Hay datos que corregir",
  back: "Volver al formulario",
  or: "o llame al",
  unavailable: "Las solicitudes en línea no están disponibles en este momento.",
};
