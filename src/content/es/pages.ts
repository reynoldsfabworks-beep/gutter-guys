import { business } from "@config/business";

/**
 * Text for the Spanish pages, in /es. Prices, the phone number and the email
 * come from config, never typed here.
 *
 * Draft translation, Dec 8, 2026. Not yet read by a Spanish speaker; see
 * docs/TRANSLATIONS.md.
 */
export type PaginaEs = {
  path: string;
  title: string;
  description: string;
  heading: string;
  answer: string;
};

/** The small line above each page heading. */
export const eyebrowEs = `${business.name}, canaletas y cuidado del hogar en el Área de la Bahía`;

export const paginasEs = {
  inicio: {
    path: "/es",
    title: `${business.name}: limpieza de canaletas en el Área de la Bahía`,
    description:
      "Limpieza de canaletas, ventanas, entradas de auto y más para casas del Área de la Bahía de San Francisco. Vea los precios y reserve en línea.",
    heading: "limpieza de canaletas y cuidado del hogar en el Área de la Bahía",
    answer:
      "Limpiamos canaletas, ventanas, paneles solares y entradas de auto, y hacemos otros trabajos de la casa en todo el Área de la Bahía de San Francisco. Los precios están en el sitio, antes de reservar.",
  },
  servicios: {
    path: "/es/servicios",
    title: "Servicios",
    description:
      "Todo lo que hacemos: canaletas, ventanas, ductos de secadora, lavado a presión, jardín, luces, reparaciones y retiro de cosas viejas en el Área de la Bahía.",
    heading: "Nuestros servicios",
    answer:
      "Empezamos con las canaletas y seguimos con el resto de la casa: ventanas, paneles solares, entradas de auto, jardín, luces navideñas y reparaciones pequeñas. Cada trabajo tiene su precio en la página de precios.",
  },
  precios: {
    path: "/es/precios",
    title: "Precios",
    description:
      "Precios de limpieza de canaletas, ventanas, paneles solares, entradas de auto y más en el Área de la Bahía. Vea el precio antes de reservar.",
    heading: "Precios",
    answer:
      "Estos son nuestros precios. La limpieza de canaletas depende del tamaño de la casa y de los pisos; otros trabajos se cobran por ventana, por panel o por tamaño. Usted ve su precio exacto antes de pagar nada.",
  },
  contacto: {
    path: "/es/contacto",
    title: "Contacto",
    description:
      "Llame o mande un texto a Gutter Guys. Atendemos en inglés las 24 horas, los 7 días. Trabajamos en todo el Área de la Bahía de San Francisco.",
    heading: "Contacto",
    answer:
      "Llámenos o mándenos un texto a cualquier hora. Atendemos en inglés. También puede escribirnos un correo o ver precios y reservar en línea.",
  },
  reservar: {
    path: "/es/reservar",
    title: "Ver precios y reservar",
    description:
      "Elija el trabajo, ponga unos datos como el tamaño de su casa y vea su precio y los horarios libres. No se paga nada al reservar.",
    heading: "Vea su precio y reserve",
    answer:
      "Elija el trabajo, ponga unos datos como el tamaño de su casa y vea su precio al momento. Luego escoja un día y una hora de llegada. No se paga nada al reservar. Si el trabajo es como lo describió, ese es el precio; si no, le avisamos antes de empezar y usted puede decir que no.",
  },
  cotizacion: {
    path: "/es/cotizacion",
    title: "Pedir un precio",
    description: `Mande su ciudad, el trabajo que necesita y unas fotos, y le respondemos con un precio${business.freeQuotes ? " sin costo" : ""}. En todo el Área de la Bahía de San Francisco.`,
    heading: "Pida un precio",
    answer: `Díganos qué trabajo necesita y en qué ciudad, agregue hasta tres fotos y le respondemos con un precio${business.freeQuotes ? " sin costo" : ""}. Para trabajos con precio fijo, como la limpieza de canaletas, puede ver el precio y reservar en línea al momento.`,
  },
  cotizacionEnviada: {
    path: "/es/cotizacion/enviada",
    title: "Solicitud enviada",
    description:
      "Recibimos su solicitud de precio. Le respondemos en inglés por teléfono o por correo. Si es urgente, llámenos.",
    heading: "Gracias, recibimos su solicitud",
    answer:
      "Le responderemos en inglés al teléfono o al correo que nos dio. Si es urgente, llámenos o mándenos un texto.",
  },
} satisfies Record<string, PaginaEs>;

/** "2 horas": the arrival window from config/business.ts. */
const ventana = `${(business.booking?.arrivalWindowMinutes ?? 120) / 60} horas`;

/** The three steps on the Spanish home page, when booking online is on. */
export const pasosEs = [
  {
    title: "Vea su precio",
    body: "Elija el trabajo y ponga el tamaño de su casa o unos datos, y el precio aparece al momento. O mándenos fotos por texto.",
  },
  {
    title: "Escoja el día",
    body: `Escoja un día y un horario de llegada de ${ventana}. Solo se muestran los horarios libres, y no se paga nada al reservar.`,
  },
  {
    title: "Nosotros hacemos el trabajo",
    body: "Hacemos el trabajo al precio que reservó, nos llevamos la basura y le mandamos fotos cuando terminamos.",
  },
];

/** Shown when business.freeQuotes is on. */
export const cotizacionGratis = "Los presupuestos son gratis.";

/** "Alameda County" → "Condado de Alameda". */
export const condado = (name: string): string =>
  name.endsWith(" County") ? `Condado de ${name.slice(0, -7)}` : name;
