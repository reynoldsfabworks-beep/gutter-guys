import { business } from "@config/business";
import type { Translation } from "@/content/i18n";
import { infoPageCopy } from "./infoPages";

/**
 * Text for the Spanish pages, in /es. Prices, the phone number and the email
 * come from config, never typed here. Words in {braces} are filled in from
 * config; keep them as they are.
 *
 * Draft translation, Dec 8, 2026. Not yet read by a Spanish speaker; see
 * docs/TRANSLATIONS.md.
 */
export const pages: Translation["pages"] = {
  ...infoPageCopy,
  home: {
    title: `${business.name}: limpieza de canaletas en el Área de la Bahía`,
    description:
      "Limpieza de canaletas, ventanas, entradas de auto y más para casas del Área de la Bahía de San Francisco. Vea los precios y reserve en línea.",
    heading: "limpieza de canaletas y cuidado del hogar en el Área de la Bahía",
    answer:
      "Limpiamos canaletas, ventanas, paneles solares y entradas de auto, y hacemos otros trabajos de la casa en todo el Área de la Bahía de San Francisco. Los precios están en el sitio, antes de reservar.",
  },
  services: {
    title: "Servicios",
    description:
      "Todo lo que hacemos: canaletas, ventanas, ductos de secadora, lavado a presión, jardín, luces, reparaciones y retiro de cosas viejas en el Área de la Bahía.",
    heading: "Nuestros servicios",
    answer:
      "Empezamos con las canaletas y seguimos con el resto de la casa: ventanas, paneles solares, entradas de auto, jardín, luces navideñas y reparaciones pequeñas. Cada trabajo tiene su precio en la página de precios.",
  },
  pricing: {
    title: "Precios",
    description:
      "Precios de limpieza de canaletas, ventanas, paneles solares, entradas de auto y más en el Área de la Bahía. Vea el precio antes de reservar.",
    heading: "Precios",
    answer:
      "Estos son nuestros precios. La limpieza de canaletas depende del tamaño de la casa y de los pisos; otros trabajos se cobran por ventana, por panel o por tamaño. Usted ve su precio exacto antes de pagar nada.",
  },
  contact: {
    title: "Contacto",
    description:
      "Llame o mande un texto a Gutter Guys. Atendemos en inglés las 24 horas, los 7 días. Trabajamos en todo el Área de la Bahía de San Francisco.",
    heading: "Contacto",
    answer:
      "Llámenos o mándenos un texto a cualquier hora. Atendemos en inglés. También puede escribirnos un correo o ver precios y reservar en línea.",
  },
  quote: {
    title: "Pedir un precio",
    description: `Mande su ciudad, el trabajo que necesita y unas fotos, y le respondemos con un precio${business.freeQuotes ? " sin costo" : ""}. En todo el Área de la Bahía de San Francisco.`,
    heading: "Pida un precio",
    answer: `Díganos qué trabajo necesita y en qué ciudad, agregue hasta tres fotos y le respondemos con un precio${business.freeQuotes ? " sin costo" : ""}. Para trabajos con precio fijo, como la limpieza de canaletas, puede ver el precio y reservar en línea al momento.`,
  },
  book: {
    title: "Reserve en línea a precio fijo",
    description: `Vea su precio y reserve en línea con ${business.name}: canaletas, ventanas, ductos de secadora, lavado a baja presión, paneles solares, entradas y jardín.`,
    heading: "Vea su precio y reserve",
    answer:
      "Elija el trabajo, escriba unos datos como el tamaño de su casa y vea su precio al momento. Luego elija un día y un horario de llegada de dos horas. No paga nada al reservar. Si el trabajo es como lo describió, ese es el precio; si no, se lo decimos antes de empezar y puede decir que no.",
  },
  bookManage: {
    title: "Su reserva",
    description: `Vea o cancele una reserva con ${business.name}, o deje un plan de visitas.`,
    heading: "Su reserva",
    answer:
      "Aquí puede ver o cancelar su reserva, o dejar un plan de visitas. Para cambiarla a otro horario, llámenos o mándenos un texto (en inglés).",
  },
  quoteSent: {
    title: "Solicitud enviada",
    description:
      "Recibimos su solicitud de precio. Le respondemos en inglés por teléfono o por correo. Si es urgente, llámenos.",
    heading: "Gracias, recibimos su solicitud",
    answer:
      "Le responderemos en inglés al teléfono o al correo que nos dio. Si es urgente, llámenos o mándenos un texto.",
  },
};

export const eyebrow = `${business.name}, canaletas y cuidado del hogar en el Área de la Bahía`;

/** "Alameda County" → "Condado de Alameda". */
export const county = (name: string): string =>
  name.endsWith(" County") ? `Condado de ${name.slice(0, -7)}` : name;

export const home: Translation["home"] = {
  servicesHeading: "¿Qué hacemos?",
  servicesIntro:
    "Los mismos precios que en nuestro sitio en inglés. Vea el suyo antes de reservar.",
  allServices: "Ver todos los servicios",
  howHeading: "¿Cómo funciona?",
  steps: [
    {
      title: "Vea su precio",
      body: "Elija el trabajo y ponga el tamaño de su casa o unos datos, y el precio aparece al momento. O mándenos fotos por texto.",
    },
    {
      title: "Escoja el día",
      body: "Escoja un día y un horario de llegada de {hours} horas. Solo se muestran los horarios libres, y no se paga nada al reservar.",
    },
    {
      title: "Nosotros hacemos el trabajo",
      body: "Hacemos el trabajo al precio que reservó, nos llevamos la basura y le mandamos fotos cuando terminamos.",
    },
  ],
  whyHeading: "¿Por qué elegirnos?",
  freeQuotes: "Los presupuestos son gratis.",
  alwaysOpen:
    "Abierto las 24 horas, los 7 días. Llame o mande un texto a cualquier hora.",
  whereHeading: "¿Dónde trabajamos?",
  where:
    "Tenemos base en {city}, {state}, y vamos a su casa en todo el Área de la Bahía de San Francisco: {counties}.",
  whereRadius: "También trabajamos en ciudades {radius}.",
  noOffice: "No tenemos oficina ni tienda para visitar.",
  allCities: "Ver todas las ciudades",
  ctaHeading: "Pida su precio hoy",
  ctaBody:
    "Vea su precio en línea, o llámenos o mándenos un texto. Atendemos en inglés.",
};

export const servicesPage: Translation["servicesPage"] = {
  ctaHeading: "Pida su precio hoy",
  ctaBody:
    "Vea su precio en línea, o llámenos o mándenos un texto. Atendemos en inglés.",
};

export const pricing: Translation["pricing"] = {
  startingHeading: "Precios iniciales",
  startingIntroOnline:
    "El precio más bajo de cada trabajo. Su precio exacto aparece al reservar, antes de pagar nada.",
  startingIntroOffline:
    "El precio más bajo de cada trabajo. Le confirmamos su precio exacto antes de empezar.",
  startingLabel: "Precio inicial de cada trabajo",
  startingCaption: "Precio inicial de cada servicio",
  colService: "Servicio",
  colFrom: "Desde",
  colHow: "Cómo se cobra",
  guardsHow:
    "Según el tamaño de la casa y los pisos, con la limpieza incluida.",
  quotedMinHow:
    "El precio se da por trabajo después de verlo, en fotos o en persona, con un mínimo de {min}.",
  quotedHow:
    "El precio se da después de ver el trabajo, en fotos o en persona.",
  linksOpenBooking: "Los enlaces abren el formulario de reserva, en español.",
  gutterHeading: "¿Cuánto cuesta limpiar las canaletas?",
  gutterIntroOnline:
    "Totales típicos de una limpieza según el tamaño de la casa, sin extras. Ponga el tamaño de su casa al reservar para ver su precio exacto.",
  gutterIntroOffline:
    "Rangos típicos de una limpieza normal. Su precio puede ser más alto o más bajo después de ver la casa.",
  gutterLabel: "Precios típicos de limpieza de canaletas",
  gutterCaption:
    "Precios típicos de limpieza de canaletas según el tamaño de la casa",
  colHomeSize: "Tamaño de la casa",
  oneStory: "1 piso",
  twoStories: "2 pisos",
  threeStories: "3 pisos o más",
  sizeUnder: "Menos de {n} pies cuadrados",
  sizeOver: "Más de {n} pies cuadrados",
  sizeBetween: "De {a} a {b} pies cuadrados",
  range: "{low} a {high}",
  callForPrice: "Llame",
  minimumJob: "Trabajo mínimo: {min}.",
  tripHeading: "¿Hay cargo por distancia?",
  tripIntro:
    "Solo para casas a más de {miles} millas de {city}, en línea recta hasta su código postal. {how} Se cobra una vez por visita.",
  tripOnline: "La página de reservas lo suma por usted.",
  tripOffline: "Lo incluimos en su precio.",
  tripLabel: "Cargo por distancia",
  tripCaption: "Cargo por distancia desde {city}",
  colDistance: "Distancia desde {city}",
  colFee: "Cargo",
  zoneUpTo: "Hasta {miles} millas",
  zoneBetween: "De {a} a {b} millas",
  noFee: "Sin cargo",
  farFee: "Se cotiza con su trabajo",
  ctaHeading: "Vea su precio exacto",
  ctaBody:
    "Elija el trabajo y vea su precio antes de reservar, o llámenos o mándenos un texto. Atendemos en inglés.",
};

export const contact: Translation["contact"] = {
  heading: "¿Cómo nos encuentra?",
  legalName: "Nombre legal",
  operatingAs: "{legal}, que opera como {name}",
  callOrText: "Llame o mande un texto",
  phone: "Teléfono",
  email: "Correo",
  hours: "Horario",
  where: "Dónde trabajamos",
  writeHeading: "¿Prefiere escribir?",
  writeBody:
    "Mande el formulario con su ciudad, el trabajo que necesita y unas fotos si las tiene, o escriba a {email}. Le respondemos con un precio, en inglés.",
  writeBodyNoEmail:
    "Mande el formulario con su ciudad, el trabajo que necesita y unas fotos si las tiene. Le respondemos con un precio, en inglés.",
  openForm: "Abrir el formulario",
  findUs: {
    heading: "Encuéntrenos en internet",
    intro:
      "Lea nuestras reseñas, vea fotos de nuestro trabajo o síganos. Cada enlace abre nuestra propia página.",
    google: "Véanos en Google",
    review: "Deje una reseña en Google",
    qrHeading: "Escanee con su teléfono",
    qrBody:
      "Apunte la cámara de su teléfono al código para abrir todos nuestros enlaces en su teléfono: llamar, mandar un texto, correo, reseñas y redes sociales.",
    qrAlt: "Código QR que abre thegutter-guys.com/links",
    qrSave: "Guardar el código QR",
  },
};

export const quotePage: Translation["quotePage"] = {
  fasterHeading: "¿Quiere el precio ya?",
  fasterBody:
    "Muchos trabajos, como la limpieza de canaletas y de ventanas, tienen precio fijo.",
  fasterLink: "Vea su precio y reserve",
  tipsHeading: "Consejos para un precio exacto",
  tips: [
    "Con la ciudad o el código postal basta para darle un precio. La dirección se la pedimos solo al reservar.",
    "Las fotos desde el suelo ayudan: las canaletas, lo que esté caído y los árboles sobre el techo.",
    "Díganos cuántos pisos tiene la casa y si es difícil llegar a alguna parte.",
    "Para un arreglo, cuente qué hay que arreglar y agregue una foto si puede.",
  ],
  talkHeading: "¿Prefiere hablar?",
  talkBody:
    "Llame o mande un texto a {name} y le damos un precio por teléfono, en inglés.",
  talkBodyNoText:
    "Llame a {name} y le damos un precio por teléfono, en inglés.",
};

export const quoteSent: Translation["quoteSent"] = {
  servicesLink: "Ver nuestros servicios",
};
