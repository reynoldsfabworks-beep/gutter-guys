import type { Translation } from "@/content/i18n";

/**
 * Spanish names and one-line descriptions for the jobs in config/offers.ts,
 * keyed by offer id. Prices always come from config/offers.ts, so they never
 * drift from the English pages. Every offer must have an entry here
 * (tests/languages.test.ts checks).
 *
 * Draft translation, Dec 8, 2026. Not yet read by a Spanish speaker; see
 * docs/TRANSLATIONS.md.
 */
export const offers: Translation["offers"] = {
  "gutter-cleaning": {
    name: "Limpieza de canaletas",
    blurb: "El precio depende del tamaño de su casa y de cuántos pisos tiene.",
  },
  "window-cleaning": {
    name: "Limpieza de ventanas, por dentro y por fuera",
    blurb:
      "Precio por ventana, los dos lados. Cuente cada marco una vez; una puerta corrediza cuenta como una.",
  },
  "window-cleaning-outside": {
    name: "Limpieza de ventanas, solo por fuera",
    blurb:
      "Precio por ventana, solo el vidrio de afuera. Buena entre limpiezas completas, o junto con una limpieza de canaletas.",
  },
  "dryer-vent-cleaning": {
    name: "Limpieza del ducto de la secadora",
    blurb: "Un precio fijo por cada ducto de secadora.",
  },
  "house-soft-wash": {
    name: "Lavado de la casa a baja presión",
    blurb: "El precio depende del tamaño de su casa y de cuántos pisos tiene.",
  },
  "fence-soft-wash": {
    name: "Lavado de cercas a baja presión",
    blurb:
      "El precio depende del largo de la cerca, de madera o vinilo, de hasta 6 pies de alto.",
  },
  "solar-panel-cleaning": {
    name: "Limpieza de paneles solares",
    blurb:
      "Precio por panel. Cuéntelos en la aplicación de su sistema solar o desde la calle.",
  },
  "driveway-cleaning": {
    name: "Limpieza de entradas y concreto",
    blurb:
      "El precio depende del tamaño de la entrada, más banquetas, patios o manchas.",
  },
  "asphalt-sealcoating": {
    name: "Sellado de entradas de asfalto",
    blurb:
      "El precio depende del tamaño de la entrada. Se hace en un día seco; si viene lluvia, cambiamos el día.",
  },
  "concrete-sealing": {
    name: "Sellado de entradas de concreto",
    blurb:
      "El precio depende del tamaño de la entrada. El concreto debe estar limpio y seco.",
  },
  "dumpster-area-cleaning": {
    name: "Limpieza del área de contenedores",
    blurb:
      "El precio depende de cuántos contenedores caben en el área. Para áreas más grandes, mande fotos para un precio.",
  },
  "lawn-mowing": {
    name: "Corte de césped",
    blurb:
      "El precio depende del tamaño del césped. Ahorra con un horario fijo.",
  },
  "yard-work": {
    name: "Trabajo de jardín por hora",
    blurb:
      "Limpieza de hojas, deshierbe, poda y mantillo. Usted elige las horas.",
  },
  "artificial-turf-cleaning": {
    name: "Limpieza de pasto artificial",
    blurb:
      "El precio depende del tamaño del pasto, con el tratamiento contra olores de mascotas incluido. Ahorra con un horario fijo.",
  },
  "bbq-grill-cleaning": {
    name: "Limpieza de asador (BBQ)",
    blurb: "El precio depende del tamaño del asador, de gas o de carbón.",
  },
  "trash-can-cleaning": {
    name: "Lavado de botes de basura",
    blurb:
      "Lavados y desodorizados en la banqueta. Resérvelo para el día que pasa la basura.",
  },
  "dog-waste-cleanup": {
    name: "Limpieza de excremento de perro, una vez",
    blurb:
      "Limpiamos todo el jardín una vez. Bueno antes de una fiesta o una mudanza.",
  },
  "dog-waste-pickup": {
    name: "Plan de recoger excremento de perro",
    blurb: "Venimos cada semana o cada 2 semanas, el mismo día.",
  },
  "move-in-special": {
    name: "Especial de mudanza",
    blurb:
      "Canaletas, 20 ventanas por dentro y por fuera, el ducto de la secadora, una entrada para dos autos y 3 botes de basura, en una sola visita. Cuesta menos que reservar cada trabajo por separado.",
  },
  "holiday-light-hanging": {
    name: "Colgar luces navideñas",
    blurb:
      "Colgamos sus propias luces en el borde del techo, con precio por pie.",
  },
  "holiday-light-takedown": {
    name: "Quitar luces navideñas",
    blurb: "Después de las fiestas, quitamos sus luces y las guardamos.",
  },
  "window-screens": {
    name: "Reparación de mosquiteros",
    blurb:
      "Mosquiteros rotos o gastados con malla nueva, y marcos doblados o perdidos hechos de nuevo.",
  },
  "downspout-extensions": {
    name: "Extensiones de bajantes",
    blurb:
      "Una extensión y un bloque de desagüe en cada bajante, para alejar la lluvia de la casa.",
  },
  "fence-staining": {
    name: "Teñido de cercas",
    blurb:
      "El precio depende del largo de la cerca, de madera, de hasta 6 pies de alto. Incluye el tinte.",
  },
  "deck-staining": {
    name: "Teñido de terrazas de madera",
    blurb:
      "El precio depende del tamaño de la terraza, de madera y a nivel del suelo. Incluye el tinte.",
  },
  "tv-mounting": {
    name: "Instalación de televisores",
    blurb:
      "Su televisor colgado en la pared, derecho y fijo en las vigas. Usted pone el soporte.",
  },
  "handyman-hours": {
    name: "Ayuda de mantenimiento por hora",
    blurb:
      "Armado de muebles, focos altos, baterías de alarmas de humo y otros trabajos pequeños. Usted elige las horas.",
  },
  "trash-can-valet": {
    name: "Sacar y meter los botes de basura",
    blurb:
      "Sacamos sus botes a la calle y los metemos de nuevo, cada semana. Resérvelo para el día antes de que pase la basura.",
  },
  "solar-bird-proofing": {
    name: "Protección de paneles solares contra pájaros",
    blurb:
      "Malla alrededor del borde de sus paneles para que las palomas no hagan nido debajo.",
  },
};
