import { business } from "@config/business";
import type { Translation } from "@/content/i18n";

/**
 * The Spanish About, questions and service areas pages. Jacob's story and
 * promises follow config/business.ts paragraph for paragraph; change both
 * together. Words in {braces} are filled in from config.
 *
 * Draft translation, Dec 8, 2026. Not yet read by a Spanish speaker; see
 * docs/TRANSLATIONS.md.
 */
export const infoPageCopy: Pick<
  Translation["pages"],
  "about" | "faq" | "areas"
> = {
  about: {
    title: "Quiénes somos",
    description: `Conozca ${business.name}, el negocio de ${business.founder?.name ?? business.name}: limpieza de canaletas, ventanas y cuidado del hogar en el Área de la Bahía.`,
    heading: `Sobre ${business.name}`,
    answer: `${business.name} es un negocio local con base en ${business.baseCity}, California, que limpia canaletas y ventanas y ayuda con otros trabajos de la casa en todo el Área de la Bahía de San Francisco.${business.founder ? ` Lo fundó ${business.founder.name}, que hace cada trabajo en persona.` : ""}`,
  },
  faq: {
    title: "Preguntas frecuentes",
    description:
      "Respuestas sobre canaletas, ventanas y el cuidado del hogar en el Área de la Bahía: cada cuánto limpiar, cuándo reservar, protectores de canaleta y más.",
    heading: "Preguntas sobre canaletas, ventanas y el hogar",
    answer:
      "Respuestas claras a lo que más preguntan los dueños de casa del Área de la Bahía: cada cuánto limpiar canaletas, ventanas y paneles solares, cuándo reservar, qué hacen los protectores de canaleta y qué pasa si espera.",
  },
  areas: {
    title: "Zonas de servicio",
    description: `Dónde trabaja ${business.name}: todos los condados del Área de la Bahía de San Francisco, los condados cercanos y sus ciudades.`,
    heading: "Dónde trabajamos",
    answer:
      "Trabajamos en todos los condados del Área de la Bahía de San Francisco y en los condados cercanos. Busque su condado y su ciudad abajo.",
  },
};

export const about: Translation["about"] = {
  storyHeading: "¿Quién está detrás de {name}?",
  story: [
    "Soy Jacob Reynolds, y empecé Gutter Guys en 2024 para ofrecer a los dueños de casa limpieza de canaletas, mantenimiento y reparaciones a buen precio.",
    "Gutter Guys soy solo yo, así que la persona con quien habla por teléfono es la misma que llega y hace el trabajo.",
    "Gutter Guys también es mi manera de devolver algo. Con donaciones y obras de caridad, quiero que el negocio apoye a la comunidad donde trabaja y ayude a encontrar trabajo a personas que pasan por un mal momento.",
  ],
  founderTitle: "fundador y dueño",
  valuesHeading: "¿Qué puede esperar de nosotros?",
  commitments: [
    {
      title: "El precio antes de empezar",
      body: "Usted recibe el precio antes de que empiece cualquier trabajo y decide si seguimos adelante.",
    },
    {
      title: "Fotos al terminar",
      body: "Le enviamos fotos después del trabajo para que vea cómo quedó.",
    },
    {
      title: "Un horario de llegada",
      body: "Le damos un horario de llegada para la visita, y puede llamar o escribir en cualquier momento.",
    },
    {
      title: "Nos llevamos los desechos",
      body: "Nos llevamos los desechos del trabajo.",
    },
    {
      title: "¿Se nos pasó algo? Volvemos",
      body: "Si se nos pasa algo, avísenos dentro de los 30 días después de la limpieza y volvemos a limpiarlo sin costo extra.",
    },
  ],
  nameHeading: "¿Cuál {name} es este?",
  nameBody:
    "Este es {name}, el negocio de limpieza de canaletas y cuidado del hogar con base en {city}, {state}, en el {phone}. Otras empresas del país usan nombres parecidos; si usted está en el Área de la Bahía de San Francisco, está en el lugar correcto.",
  legalName: "Nuestro nombre comercial registrado es {legal}.",
};

export const faq: Translation["faq"] = {
  items: {
    "how-often": {
      question:
        "¿Cada cuánto hay que limpiar las canaletas en el Área de la Bahía?",
      answer:
        "Al menos una vez al año en la mayoría de las casas, a fines del otoño, después de que caen las hojas y antes de las grandes tormentas de invierno. Las casas bajo pinos, robles, secuoyas o eucaliptos suelen necesitar una segunda limpieza a fines del invierno o en primavera, y a las casas cerca de zonas silvestres les conviene una antes de la temporada de incendios.",
    },
    "best-time": {
      question:
        "¿Cuál es el mejor momento para reservar una limpieza de canaletas?",
      answer:
        "A fines del otoño, cuando ya cayó la mayoría de las hojas y antes de las tormentas más fuertes, de diciembre a febrero. El otoño es cuando más gente quiere limpiar sus canaletas, así que reservar temprano le da más fechas para elegir. Si los árboles cerca de su casa sueltan las hojas tarde, programe la limpieza cuando ya haya caído la mayoría.",
    },
    signs: {
      question: "¿Cómo sé si mis canaletas están tapadas?",
      answer:
        "Fíjese si el agua se desborda por el borde cuando llueve, si crecen plantas en la canaleta, si hay tramos caídos, bajantes que siguen secas durante una tormenta, manchas en la pared de abajo, o charcos y tierra lavada junto a los cimientos.",
    },
    "if-not-cleaned": {
      question: "¿Qué pasa si no se limpian las canaletas?",
      answer:
        "El agua se desborda por el borde en vez de llegar a las bajantes. En un invierno lluvioso eso puede pudrir las tablas del alero, dañar las paredes, lavar la tierra junto a los cimientos y meter agua debajo de la casa. Las canaletas pesadas y llenas de agua también pueden caerse y separarse de la casa.",
    },
    diy: {
      question: "¿Es seguro limpiar mis propias canaletas?",
      answer:
        "En una casa de un piso, con una escalera firme sobre suelo parejo y sólido, mucha gente lo hace. No use la escalera con lluvia o viento, nunca la apoye en la canaleta y pida ayuda para casas de dos pisos, techos empinados y terrenos en pendiente. Las caídas de escalera son una causa común de lesiones graves en casa.",
    },
    "be-home": {
      question: "¿Tengo que estar en casa?",
      answer:
        "No. La mayoría de los trabajos son afuera, así que solo deje los portones sin llave o anote el código del portón al reservar. Para trabajos adentro, como ductos de secadora o ventanas por dentro, díganos en sus notas cómo podemos entrar. Le enviamos fotos al terminar.",
    },
    "gutter-guards": {
      question: "¿Con protectores de canaleta ya no hay que limpiarlas nunca?",
      answer:
        "No. Los protectores dejan fuera la mayoría de las hojas, pero las agujas finas, el polen y la arenilla del techo se acumulan encima o se cuelan. Las canaletas con protector igual necesitan una revisión y un cepillado más o menos una vez al año, y una limpieza completa cuando el agua deja de correr bien.",
    },
    "downspout-flushing": {
      question: "¿Qué es destapar las bajantes con agua?",
      answer:
        "Es pasar agua por cada bajante para encontrar y quitar los tapones, que casi siempre se forman en los codos donde el tubo se dobla. Una bajante tapada hace que hasta una canaleta limpia se desborde, por eso se suele hacer justo después de limpiar las canaletas.",
    },
    "window-how-often": {
      question:
        "¿Cada cuánto hay que limpiar las ventanas en el Área de la Bahía?",
      answer:
        "Dos veces al año le sirve a la mayoría de las casas: en primavera, cuando ya pasaron las lluvias y lo peor del polen, y a principios del otoño, antes de las fiestas y las primeras tormentas. Las casas cerca de la bahía, de calles con mucho tráfico, de obras o de árboles grandes quizás quieran limpiar el exterior cada tres meses. El vidrio por dentro suele necesitarlo una vez al año.",
    },
    "dryer-vent-signs": {
      question: "¿Cómo sé si el ducto de mi secadora está tapado?",
      answer:
        "La ropa tarda más en secarse, sale caliente pero húmeda, la secadora o el cuarto de lavado se calientan mucho, o se junta pelusa alrededor de la salida afuera. Si huele a quemado, deje de usar la secadora hasta revisar el ducto. A la mayoría de las casas les conviene limpiar el ducto más o menos una vez al año.",
    },
    "soft-washing-plants": {
      question: "¿El lavado suave daña mis plantas?",
      answer:
        "Las plantas cerca de la casa se mojan antes de lavar y se enjuagan después, para que la solución de limpieza no las empape. Díganos qué plantas le preocupan, como huertos o arbustos jóvenes, y las cubrimos o trabajamos alrededor.",
    },
    "solar-how-often": {
      question:
        "¿Cada cuánto hay que limpiar los paneles solares en el Área de la Bahía?",
      answer:
        "Una o dos veces al año en la mayoría de las casas: a fines de la primavera, después de la temporada de polen, y a fines del verano o principios del otoño, después de la larga temporada seca y antes de las lluvias. Las casas cerca de autopistas, granjas, obras o árboles grandes pueden necesitarlo más seguido.",
    },
    "driveway-how-often": {
      question: "¿Cada cuánto hay que lavar a presión la entrada de auto?",
      answer:
        "Más o menos una vez al año en la mayoría de las entradas del Área de la Bahía, muchas veces en primavera, cuando la temporada de lluvias deja musgo y mugre. Los lugares con sombra, bajo árboles o donde los autos gotean aceite pueden necesitarlo más seguido. Sellar después de limpiar ayuda a que se mantenga limpia por más tiempo.",
    },
    "yard-waste": {
      question: "¿Qué pasa con las hojas y los recortes?",
      answer:
        "Usted elige. Podemos triturar las hojas sobre el césped, embolsar todo para su bote de desechos verdes o llevárnoslo. Díganos qué prefiere al reservar.",
    },
  },
  moreHeading: "Precios, planes y reservas",
  moreBody:
    "Los precios, el cargo por distancia, los planes repetidos y cómo reservar están en nuestra página de precios. La página de preguntas en inglés tiene algunas respuestas más.",
  pricesLink: "Ver precios",
  englishLink: "Todas las preguntas",
};

export const areas: Translation["areas"] = {
  findHeading: "¿En qué condados y ciudades trabajamos?",
  findIntro:
    "Elija su condado o su ciudad. Las páginas de cada condado y ciudad están en inglés.",
  core: "Condados del Área de la Bahía",
  nearby: "Condados cercanos",
  notListedHeading: "¿No ve su ciudad?",
  notListed:
    "Las ciudades de arriba son las que tienen su propia página, no los únicos lugares donde trabajamos.",
  radius: "Trabajamos en ciudades {radius}, como {cities}.",
  notSure: "¿No sabe si llegamos hasta su casa? Llámenos y le decimos.",
};

/** The senior, military and first responder discount, on the prices page. */
export const discount: Translation["discount"] = {
  heading:
    "{percent}% de descuento para personas mayores, militares y personal de primera respuesta",
  who: "Para personas de {age} años o más, militares en servicio activo (incluidas la Guardia Nacional y la Reserva) y veteranos, y personal de primera respuesta: policías, bomberos, técnicos en emergencias médicas (EMT) y paramédicos.",
  how: "Díganos cuando pida una cotización o reserve, y le descontamos el {percent}% de un trabajo de una sola vez. Es un descuento por trabajo: no se combina con otros descuentos ni promociones, y usted recibe el que le ahorre más. Los planes de visitas repetidas ya tienen sus propios precios más bajos. Podemos pedirle una identificación en la visita.",
};
