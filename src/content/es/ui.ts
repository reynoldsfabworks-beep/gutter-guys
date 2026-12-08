import { business } from "@config/business";

/**
 * Words used across the Spanish pages: header, menu, footer, buttons, the
 * phone bar and the analytics choice panel. Page text is in
 * src/content/es/pages.ts.
 *
 * Draft translation, Dec 8, 2026. Not yet read by a Spanish speaker; see
 * docs/TRANSLATIONS.md. "Usted" throughout, and words used in California
 * (canaletas, bajantes, banqueta, botes de basura).
 */
export const ui = {
  skipLink: "Saltar al contenido principal",
  /** Read after the name on the logo link: "Gutter Guys, página de inicio". */
  homeLabel: "página de inicio",
  tagline: "Canaletas y cuidado del hogar",
  menu: "Menú",
  mainNavLabel: "Principal",
  /** Link from the Spanish pages to the English ones. */
  english: "English",
  /** Link from the English pages to the Spanish ones, in Spanish. */
  spanish: "Español",
  newTab: "(se abre en una pestaña nueva)",

  /**
   * Jacob speaks English only. Every Spanish page says so, plainly, before
   * anyone calls.
   */
  englishOnly: {
    short: "Atendemos en inglés",
    full: "Hablamos inglés. Las llamadas, los mensajes de texto y las visitas son en inglés.",
    detail:
      "Puede ver los precios en estas páginas. Si nos escribe, el mensaje de texto ya viene escrito en inglés para que podamos leerlo.",
  },

  /** Under every Spanish page. */
  translationNote:
    "Estas páginas son una traducción de nuestro sitio en inglés. Si algo no coincide, vale lo que dice la página en inglés.",

  call: "Llamar",
  callUs: "Llame al",
  text: "Texto",
  textUs: "Mándenos un texto",
  textPhotos: "Mándenos fotos por texto",
  seePrice: "Ver precio",
  seeMyPrice: "Ver mi precio",
  bookOnline: "Ver precios y reservar",
  getQuote: "Pedir un precio",
  sendPhotos: "Mandar fotos para un precio",
  /** After a link that opens an English page. */
  inEnglish: "(en inglés)",
  from: "Desde",
  quoted: "Se cotiza",

  /**
   * The text message is filled in in English, so Jacob can read it. The
   * customer only adds photos and sends.
   */
  textBody: `Hi ${business.name}, I would like a price. Here are photos of the job:`,
  textBodyNote:
    "El mensaje ya viene escrito en inglés: «Hola, quisiera un precio. Aquí van fotos del trabajo». Solo agregue las fotos y envíelo.",

  /** The thin bar above the header. */
  infoBar: {
    always: "Abierto las 24 horas, los 7 días",
    callOrText: "Llame o mande un texto a cualquier hora",
  },

  footer: {
    based: `Con base en ${business.baseCity}, ${business.state}. Trabajamos en el Área de la Bahía de San Francisco${business.es.travelRadius ? ` y en ciudades ${business.es.travelRadius}` : " y condados cercanos"}.`,
    textAt: "Mande un texto al",
    hours: "Abierto las 24 horas, los 7 días de la semana",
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
  },

  consent: {
    heading: "¿Contamos su visita?",
    body: "Usamos Vercel Web Analytics para ver qué páginas le sirven a la gente. Sin cookies, sin rastreo entre sitios, y nunca ve lo que usted escribe.",
    countedNow: " Ahora mismo sus visitas se cuentan.",
    notCountedNow: " Ahora mismo sus visitas no se cuentan.",
    policy: "Leer la política de cookies (en inglés)",
    yes: "Contar mi visita",
    no: "No contar mi visita",
  },

  breadcrumbHome: "Inicio",
} as const;

/** Main menu on the Spanish pages. */
export const navEs = [
  { href: "/es/servicios", label: "Servicios" },
  { href: "/es/precios", label: "Precios" },
  { href: "/es/contacto", label: "Contacto" },
];
