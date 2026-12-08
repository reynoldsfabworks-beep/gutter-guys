import type { Translation } from "@/content/i18n";

/**
 * The rest of each job's words on the Spanish booking form, besides its
 * name and blurb (offers.ts), keyed like config/offers.ts. Prices and times
 * always come from config/offers.ts; {amount} in a hint is filled in from
 * the English hint. Jobs kept off the lists (`quiet`) are booked on the
 * English form.
 *
 * Draft translation, Dec 8, 2026. Not yet read by a Spanish speaker; see
 * docs/TRANSLATIONS.md.
 */
const sameVisitCans = {
  label: "Lavado de botes de basura, en la misma visita",
  hint: "En vez de {amount} por bote por separado.",
  unit: "bote",
  units: "botes",
};
const windows = { label: "Ventanas", unit: "ventana", units: "ventanas" };
const windowExtras = {
  screens: {
    label: "Lavar los mosquiteros",
    unit: "mosquitero",
    units: "mosquiteros",
  },
  "upper-story": {
    label: "Ventanas del segundo piso o más arriba",
    hint: "Los vidrios de afuera en lo alto necesitan una escalera más alta.",
    unit: "ventana",
    units: "ventanas",
  },
  skylights: { label: "Tragaluces", unit: "tragaluz", units: "tragaluces" },
};
const windowPlans = {
  "twice-a-year": "Dos veces al año",
  "every-3-months": "Cada 3 meses",
};
const driveway = {
  label: "Tamaño de la entrada",
  options: {
    "one-car": "De un carro de ancho (unos 300 pies cuadrados)",
    "two-car": "De dos carros de ancho (unos 600 pies cuadrados)",
    "three-car":
      "De tres carros de ancho o extra larga (unos 900 pies cuadrados)",
  },
};
const roofline = {
  label: "Largo del borde del techo",
  unit: "pie",
  units: "pies",
  hint: "Mida a lo largo del borde del techo donde van las luces, o cuente los pasos en el suelo debajo.",
};
const gatesAndPets =
  "Deje abiertas las rejas laterales y mantenga a sus mascotas adentro mientras trabajamos.";

export const bookingOffers: Translation["bookingOffers"] = {
  "gutter-cleaning": {
    includes:
      "Todas las canaletas limpiadas a mano, los bajantes revisados, la basura embolsada y retirada, y fotos al terminar.",
    prep: gatesAndPets,
    extras: {
      "downspout-flushing": {
        label: "Limpieza de bajantes con agua",
        hint: "La mayoría de las casas tienen de 4 a 6.",
        unit: "bajante",
        units: "bajantes",
      },
      "roof-edge-debris-removal": {
        label: "Retiro de hojas del borde del techo",
        hint: "Hojas y agujas retiradas del borde del techo y de los valles.",
      },
      "dryer-vent-same-visit": {
        label: "Limpieza del ducto de la secadora, en la misma visita",
        hint: "{amount} menos que reservarla por separado.",
      },
      "windows-outside-same-visit": {
        label: "Limpieza de ventanas por fuera, en la misma visita",
        hint: "En vez de {amount} por ventana por separado. Cuente cada marco una vez.",
        unit: "ventana",
        units: "ventanas",
      },
      "downspout-extensions": {
        label: "Extensiones de bajantes y bloques de salpicadura",
        hint: "Una extensión y un bloque de salpicadura en cada bajante, con las piezas incluidas.",
        unit: "bajante",
        units: "bajantes",
      },
    },
    plans: { "twice-a-year": "Dos veces al año, en primavera y otoño" },
    bundle: "Paquete para la temporada de lluvias",
  },
  "window-cleaning": {
    includes:
      "Los vidrios lavados por dentro y por fuera, los marcos y las repisas limpiados, y fotos al terminar.",
    prep: "Despeje las repisas de las ventanas, aleje las cosas frágiles de las ventanas y mantenga a sus mascotas adentro. ¿No va a estar en casa? Solo díganos cómo entrar.",
    measure: windows,
    extras: {
      ...windowExtras,
      tracks: {
        label: "Limpiar los rieles de las ventanas",
        hint: "Aspiramos la tierra y los insectos muertos y limpiamos los rieles.",
        unit: "riel",
        units: "rieles",
      },
    },
    plans: windowPlans,
  },
  "window-cleaning-outside": {
    includes:
      "Los vidrios de afuera lavados, los marcos y las repisas limpiados, y fotos al terminar.",
    prep: "Deje abiertas las rejas laterales, apague los aspersores que mojan las ventanas y mantenga a sus mascotas adentro mientras trabajamos.",
    measure: windows,
    extras: windowExtras,
    plans: windowPlans,
  },
  "dryer-vent-cleaning": {
    includes:
      "La pelusa retirada del ducto, desde la parte de atrás de la secadora hasta la pared de afuera, la tapa de afuera limpiada, y el ducto revisado por partes aplastadas o sueltas.",
    prep: "Asegúrese de que podamos llegar a la secadora y a la salida de afuera, y deje la secadora vacía. ¿No va a estar en casa? Solo díganos cómo entrar.",
    measure: { label: "Ductos de secadora", unit: "ducto", units: "ductos" },
    extras: { "roof-exit": { label: "El ducto sale por el techo" } },
    plans: { yearly: "Una vez al año" },
  },
  "house-soft-wash": {
    includes:
      "Todas las paredes de afuera, los aleros y las molduras lavados a baja presión, y las plantas enjuagadas antes y después.",
    prep: "Cierre las ventanas y las puertas, aleje las cosas de las paredes y apague los aspersores.",
    extras: {
      "gutter-faces": { label: "Lavar la parte de afuera de las canaletas" },
      "trash-cans-same-visit": sameVisitCans,
    },
  },
  "fence-soft-wash": {
    includes:
      "La capa gris y desgastada y el moho verde lavados a baja presión, y las plantas enjuagadas antes y después.",
    prep: "Aleje las cosas de la cerca, deje abiertas las rejas y apague los aspersores.",
    measure: { label: "Largo de la cerca", unit: "pie", units: "pies" },
    extras: {
      "both-sides": { label: "Lavar los dos lados" },
      "trash-cans-same-visit": sameVisitCans,
    },
  },
  "solar-panel-cleaning": {
    includes:
      "Cada panel lavado con un cepillo suave y agua, nunca con hidrolavadora, y fotos al terminar.",
    prep: gatesAndPets,
    measure: { label: "Paneles solares", unit: "panel", units: "paneles" },
    extras: {
      "second-story": { label: "Los paneles están en un techo de dos pisos" },
    },
    plans: { "twice-a-year": "Dos veces al año" },
  },
  "driveway-cleaning": {
    includes:
      "El concreto lavado a presión y enjuagado, con la suciedad sacada de las grietas y las juntas.",
    prep: "Mueva los carros y todo lo demás de las áreas que vamos a lavar.",
    measure: driveway,
    extras: {
      walkway: { label: "Andador del frente y escalones" },
      patio: {
        label: "Patio o losa de atrás, de hasta unos 300 pies cuadrados",
      },
      "oil-stains": {
        label: "Tratamiento de manchas de aceite",
        hint: "La mayoría de las manchas se aclaran mucho; las muy viejas puede que no salgan por completo.",
        unit: "mancha",
        units: "manchas",
      },
      "trash-cans-same-visit": sameVisitCans,
    },
  },
  "asphalt-sealcoating": {
    includes:
      "La entrada barrida y sopleteada, y luego una capa de sellador de asfalto, con las orillas hechas a mano.",
    prep: "No use la entrada con carros desde la noche anterior hasta 48 horas después, y apague los aspersores que mojan la entrada.",
    measure: driveway,
    extras: {
      "oil-primer": {
        label: "Imprimador para manchas de aceite",
        hint: "Sin él, el sellador no se pega a las manchas de aceite.",
      },
      "crack-filling": {
        label: "Rellenar grietas antes de sellar",
        hint: "Grietas de hasta media pulgada de ancho, unos 25 pies en total.",
      },
    },
  },
  "concrete-sealing": {
    includes:
      "Una capa de sellador transparente para concreto, para que el aceite y el agua no se absorban.",
    prep: "El concreto debe estar limpio y seco: reserve una limpieza de la entrada un día o más antes. No use la entrada con carros durante 24 horas después.",
    measure: driveway,
  },
  "dumpster-area-cleaning": {
    includes:
      "El piso, las paredes y las rejas del área lavados a presión, y las manchas tratadas.",
    prep: "Reserve un día justo después de que pase el camión de la basura, y díganos cómo entrar al área si tiene llave.",
    measure: {
      label: "Tamaño del área",
      options: {
        "one-or-two": "1 o 2 contenedores",
        "three-or-four": "3 o 4 contenedores",
      },
    },
    extras: {
      "wash-out": {
        label: "Lavar los contenedores, por dentro y por fuera",
        hint: "Se hace cuando están vacíos, justo después de que pase el camión de la basura.",
        unit: "contenedor",
        units: "contenedores",
      },
      "heavy-grease": {
        label: "Mucha grasa, como detrás de un restaurante",
        hint: "Un desengrasante extra en el piso antes de lavar.",
      },
    },
    plans: { "every-4-weeks": "Cada 4 semanas" },
  },
  "lawn-mowing": {
    includes:
      "Corte, orillado y recorte, y el pasto cortado soplado de las banquetas y la entrada.",
    prep: "Deje abiertas las rejas laterales y recoja juguetes, mangueras y desechos de perro del césped.",
    measure: {
      label: "Tamaño del césped",
      options: {
        small: "Chico (hasta unos 2,500 pies cuadrados)",
        medium: "Mediano (de unos 2,500 a 5,000 pies cuadrados)",
        large: "Grande (de unos 5,000 a 8,000 pies cuadrados)",
      },
    },
    plans: { weekly: "Cada semana", "every-2-weeks": "Cada 2 semanas" },
  },
  "yard-work": {
    includes:
      "Lo que usted quiera en el tiempo que reserve: hojas, hierbas, poda, soplado y limpieza.",
    prep: "Deje abiertas las rejas laterales. Muéstrenos lo que no debemos tocar, como sus plantas favoritas.",
    measure: { label: "Horas de trabajo" },
    extras: {
      mulch: {
        label: "Mantillo de corteza, entregado y esparcido",
        hint: "Una yarda cúbica cubre unos 100 pies cuadrados, a 3 pulgadas de grosor.",
        unit: "yarda cúbica",
        units: "yardas cúbicas",
      },
      "haul-away": {
        label: "Llevarnos los desechos del jardín",
        hint: "Gratis si caben en su bote verde.",
        unit: "carga de camioneta",
        units: "cargas de camioneta",
      },
    },
    plans: {
      "every-2-weeks": "Cada 2 semanas",
      "every-4-weeks": "Cada 4 semanas",
    },
  },
  "artificial-turf-cleaning": {
    includes:
      "Hojas y desechos de mascotas retirados, el pasto enjuagado, las áreas de mascotas tratadas contra olores y las hojas cepilladas hacia arriba.",
    prep: "Quite los juguetes y los muebles del pasto, deje abiertas las rejas laterales y mantenga a sus mascotas adentro mientras trabajamos.",
    measure: {
      label: "Tamaño del pasto",
      unit: "pie cuadrado",
      units: "pies cuadrados",
      hint: "Largo por ancho, en pies. Un patio de 20 por 20 pies mide 400 pies cuadrados.",
    },
    plans: {
      "every-3-months": "Cada 3 meses",
      "every-4-weeks": "Cada 4 semanas, para patios con perros",
    },
  },
  "bbq-grill-cleaning": {
    includes:
      "Las parrillas, los quemadores, las barras de sabor y el interior de la caja raspados, desengrasados y tallados, el exterior limpiado, y el asador armado de nuevo y encendido para revisar la llama.",
    prep: "Deje que el asador se enfríe, asegúrese de que el tanque tenga gas y vacíe la ceniza si es de carbón.",
    measure: {
      label: "Tamaño del asador",
      options: {
        small: "Chico: hasta 3 quemadores, o un asador de carbón redondo",
        medium: "Mediano: 4 o 5 quemadores",
        large: "Grande: 6 quemadores o más, o empotrado en una cocina exterior",
      },
    },
    plans: { "twice-a-year": "Dos veces al año" },
  },
  "trash-can-cleaning": {
    includes:
      "Cada bote lavado por dentro y por fuera, desodorizado y puesto boca abajo para que se seque.",
    prep: "Deje los botes vacíos donde podamos alcanzarlos, por ejemplo en la banqueta después de que pase el camión.",
    measure: { label: "Botes", unit: "bote", units: "botes" },
    plans: { "every-4-weeks": "Cada 4 semanas" },
  },
  "move-in-special": {
    includes:
      "Canaletas limpiadas y bajantes revisados, 20 ventanas lavadas por dentro y por fuera, un ducto de secadora limpiado, una entrada de dos carros lavada a presión y 3 botes de basura lavados, con fotos al terminar.",
    prep: "Deje abiertas las rejas laterales, mantenga a sus mascotas adentro y deje los botes vacíos. Para las ventanas por dentro y el ducto de la secadora, déjenos entrar o ponga el código de una caja de llaves en las notas.",
    extras: {
      "more-windows": {
        label: "Más ventanas, por dentro y por fuera",
        hint: "Incluye 20. Cuente cada marco una vez.",
        unit: "ventana",
        units: "ventanas",
      },
      "three-car-driveway": { label: "Entrada de tres carros en vez de dos" },
      "more-cans": {
        label: "Más botes de basura",
        hint: "Incluye 3.",
        unit: "bote",
        units: "botes",
      },
    },
  },
  "holiday-light-hanging": {
    includes:
      "Sus luces probadas, colgadas a lo largo del techo con ganchos de plástico (sin clavos ni grapas), conectadas y revisadas.",
    prep: "Deje sus luces, extensiones y temporizador junto a la puerta de enfrente, y revise que funcione un enchufe de afuera. Deje abiertas las rejas laterales.",
    measure: roofline,
  },
  "holiday-light-takedown": {
    includes:
      "Sus luces y ganchos quitados, enrollados, empacados y dejados donde usted diga.",
    prep: "Deje una caja o un bote para las luces, y diga en las notas dónde dejarlas.",
    measure: roofline,
  },
};
