import type { Translation } from "@/content/i18n";

/**
 * Spanish names and one-line summaries for the services in
 * config/services.ts, keyed by slug. A service that is turned on must have
 * an entry here (tests/languages.test.ts checks), so a new service never shows
 * up in English on the Spanish pages.
 *
 * Draft translation, Dec 8, 2026. Not yet read by a Spanish speaker; see
 * docs/TRANSLATIONS.md.
 */
export const services: Translation["services"] = {
  "gutter-cleaning": {
    name: "Limpieza de canaletas",
    summary:
      "Sacamos hojas, agujas de pino y tierra para que la lluvia corra hacia los bajantes.",
  },
  "downspout-flushing": {
    name: "Destape de bajantes",
    summary: "Buscamos y quitamos lo que tapa los bajantes y sus codos.",
  },
  "gutter-repair": {
    name: "Reparación de canaletas",
    summary:
      "Arreglamos canaletas caídas, uniones que gotean y bajantes sueltos.",
  },
  "gutter-guard-installation": {
    name: "Instalación de protectores de canaletas",
    summary: "Cubiertas que no dejan entrar las hojas grandes a las canaletas.",
  },
  "roof-edge-debris-removal": {
    name: "Limpieza del borde del techo",
    summary:
      "Quitamos la basura de los bordes y los valles del techo antes de que caiga a la canaleta.",
  },
  "window-cleaning": {
    name: "Limpieza de ventanas",
    summary:
      "Vidrios, marcos y repisas limpios por dentro y por fuera, y si quiere también los mosquiteros y los rieles.",
  },
  "dryer-vent-cleaning": {
    name: "Limpieza del ducto de la secadora",
    summary:
      "Sacamos la pelusa del ducto de ventilación para que la secadora respire.",
  },
  "soft-washing": {
    name: "Lavado a baja presión",
    summary: "Lavado suave para revestimientos, estuco y cercas de madera.",
  },
  "solar-panel-cleaning": {
    name: "Limpieza de paneles solares",
    summary:
      "Quitamos el polvo, el polen y el excremento de pájaros de sus paneles.",
  },
  "driveway-and-concrete-cleaning": {
    name: "Limpieza de entradas y concreto",
    summary:
      "Lavado a presión, manchas de aceite y óxido, y sellado de entradas de auto, banquetas y patios.",
  },
  "yard-care-and-landscaping": {
    name: "Cuidado del jardín",
    summary:
      "Corte de césped, poda, deshierbe, mantillo nuevo y limpieza de hojas.",
  },
  "artificial-turf-cleaning": {
    name: "Limpieza de pasto artificial",
    summary:
      "Quitamos hojas y basura, tratamos los olores de mascotas y cepillamos el pasto para que se levante de nuevo.",
  },
  "bbq-grill-cleaning": {
    name: "Limpieza de asadores (BBQ)",
    summary:
      "Raspamos, desengrasamos y tallamos las parrillas, los quemadores y el interior del asador, y luego lo armamos y lo encendemos.",
  },
  "dumpster-area-cleaning": {
    name: "Limpieza del área de contenedores",
    summary:
      "Lavado a presión de contenedores de basura y sus áreas, para negocios, asociaciones de vecinos (HOA) y apartamentos.",
  },
  "holiday-light-installation": {
    name: "Instalación de luces navideñas",
    summary:
      "Colgamos sus luces a lo largo del techo y después de las fiestas las quitamos y las guardamos.",
  },
  "permanent-lighting-installation": {
    name: "Instalación de luces permanentes",
    summary:
      "Luces LED que se enchufan y se quedan en el borde del techo todo el año, para cada fiesta y cada noche.",
  },
  "gate-and-garage-door-repair": {
    name: "Reparación de portones y puertas de garaje",
    summary:
      "Arreglamos portones, motores de portón y puertas de garaje que se caen, se atoran o no cierran.",
  },
  "mailbox-repair-and-replacement": {
    name: "Reparación y cambio de buzones",
    summary:
      "Enderezamos postes, arreglamos puertas y banderitas rotas, y cambiamos buzones gastados.",
  },
  "welding-repairs": {
    name: "Reparaciones con soldadura",
    summary:
      "Soldamos portones, barandales, soportes y otras piezas de metal rotas de la casa y el jardín.",
  },
  "stump-grinding": {
    name: "Triturado de tocones",
    summary:
      "Molemos los tocones de árbol por debajo del suelo para que pueda sembrar o cortar el césped encima.",
  },
  "junk-removal": {
    name: "Retiro de cosas viejas",
    summary:
      "Cargamos y nos llevamos muebles viejos, basura del jardín y cosas del garaje.",
  },
  handyman: {
    name: "Trabajos de mantenimiento",
    summary:
      "Botes de basura, banquetas, grafiti, musgo en el techo y otros trabajos.",
  },
};

/** Spanish headings for the service groups on the services page. */
export const groups: Translation["groups"] = {
  gutters: "Canaletas",
  home: "Limpieza de la casa",
  concrete: "Entradas y concreto",
  yard: "Jardín",
  lighting: "Luces",
  repairs: "Reparaciones y retiro",
};
