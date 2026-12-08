import type { Translation } from "@/content/i18n";

/**
 * Spanish words for each service's own page (/es/servicios/<slug>): the
 * opening answer and what is and is not included, from the English pages in
 * src/content/services.ts. A service that is turned on must have an entry
 * (tests/languages.test.ts checks).
 *
 * Draft translation, Dec 8, 2026. Not yet read by a Spanish speaker; see
 * docs/TRANSLATIONS.md.
 */
export const serviceDetails: Translation["serviceDetails"] = {
  "gutter-cleaning": {
    answer:
      "Limpiar las canaletas es sacar las hojas, agujas de pino, semillas y tierra que se juntan en ellas, para que la lluvia corra hacia los bajantes. La mayoría de las casas del Área de la Bahía lo necesitan al menos una vez al año, mejor a fines del otoño, antes de las tormentas. Las casas con árboles grandes, a menudo dos veces.",
    includes: [
      "Sacar hojas, agujas de pino, semillas y tierra de cada tramo de canaleta",
      "Revisar que cada bajante drene, y destapar lo que esté cerca de la boca",
      "Recoger lo que cae al suelo durante el trabajo",
      "Avisarle si vemos soportes sueltos, uniones que gotean o tramos caídos",
    ],
  },
  "downspout-flushing": {
    answer:
      "Destapar los bajantes es quitar lo que los tapa por dentro y en los codos, donde se atoran hojas y semillas. Si sus canaletas están limpias pero igual se desbordan con la lluvia, muchas veces la causa es un bajante tapado. Pasamos agua por cada bajante para encontrar el tapón y quitarlo.",
    includes: [
      "Pasar agua por cada bajante para encontrar lo que lo tapa",
      "Destapar la boca de arriba, los codos y la salida de abajo",
      "Revisar que el agua salga bien por abajo",
      "Anotar los bajantes que drenan a tubos bajo tierra",
    ],
  },
  "gutter-repair": {
    answer:
      "Reparar canaletas es arreglar lo que no las deja funcionar: soportes sueltos o rotos, uniones y tapas que gotean, tramos caídos que juntan agua y bajantes que se separaron de la pared. Casi siempre son arreglos más chicos y rápidos que cambiar todas las canaletas.",
    includes: [
      "Volver a fijar o cambiar soportes y ganchos sueltos",
      "Sellar uniones, esquinas y tapas que gotean",
      "Corregir la inclinación de tramos caídos para que el agua corra al bajante",
      "Volver a fijar o cambiar bajantes, codos y abrazaderas sueltos",
      "Cambiar tramos cortos de canaleta dañada",
    ],
  },
  "gutter-guard-installation": {
    answer:
      "Los protectores de canaletas son cubiertas o rejillas que no dejan entrar las hojas pero sí la lluvia. Pueden hacer que las canaletas necesiten limpieza menos seguido, sobre todo bajo árboles de hoja grande. Pero ningún protector elimina el mantenimiento: las agujas finas, el polen y la arenilla del techo igual hay que sacarlos de vez en cuando.",
    includes: [
      "Ver sus árboles y su techo para recomendar el tipo de protector",
      "Limpiar las canaletas antes de poner los protectores",
      "Colocar los protectores en cada tramo y en las esquinas",
      "Revisar que el agua siga llegando a cada bajante",
    ],
  },
  "roof-edge-debris-removal": {
    answer:
      "Limpiar el borde del techo es sacar hojas, agujas y ramitas de la parte baja del techo, de los valles y de los rincones detrás de chimeneas y tragaluces, para que la próxima lluvia no las lleve a las canaletas. Es una limpieza ligera, no una limpieza completa del techo ni un tratamiento contra el musgo.",
    includes: [
      "Sacar lo acumulado en los valles del techo, donde se juntan dos caídas",
      "Quitar hojas y agujas detrás de chimeneas, tragaluces y ventilas",
      "Limpiar los últimos pies del techo, justo arriba de la canaleta",
      "Quitar ramitas caídas",
    ],
    excludes: [
      "Lavado a presión",
      "Tratamiento de musgo o algas",
      "Reparaciones del techo o cambio de tejas",
    ],
  },
  "window-cleaning": {
    answer:
      "Limpiar ventanas es lavar el vidrio, los marcos y los alféizares, por dentro, por fuera o los dos, para quitar polvo, polen, la película del tráfico y excremento de pájaros. En el Área de la Bahía las ventanas juntan mugre en la temporada seca y las primeras lluvias la dejan en rayas. La mayoría de las casas lo hacen una o dos veces al año.",
    includes: [
      "Lavar el vidrio de cada ventana que reserve, por dentro y por fuera o solo por fuera",
      "Limpiar marcos y alféizares, y secar los bordes para que no queden manchas de gotas",
      "Mosquiteros lavados y rieles aspirados y limpiados, si los agrega",
      "Toallas en el piso bajo las ventanas de adentro para las gotas",
      "Avisarle si vemos vidrios rotos, mosquiteros rasgados o vidrios dobles empañados",
    ],
    excludes: [
      "Manchas de agua dura grabadas en el vidrio, pintura rociada y calcomanías viejas (pregúntenos; algunas necesitan un tratamiento especial)",
      "Niebla o humedad entre los vidrios de una ventana doble, que solo se arregla con un sello o vidrio nuevo",
      "Ventanas a las que no podemos llegar de forma segura, como algunas sobre pendientes empinadas",
    ],
  },
  "dryer-vent-cleaning": {
    answer:
      "Limpiar el ducto de la secadora es sacar la pelusa que se junta dentro del ducto, entre la secadora y la pared de afuera. Un ducto tapado hace que la ropa tarde más en secarse y que se acumule calor. Según la Administración de Bomberos de EE. UU., no limpiarlo es la causa principal de incendios de secadoras en casas.",
    includes: [
      "Sacar la pelusa del ducto, desde atrás de la secadora hasta la pared de afuera",
      "Limpiar la tapa de afuera y revisar que su aleta abra y cierre",
      "Revisar el ducto detrás de la secadora por partes aplastadas, dobladas o sueltas",
      "Recoger la pelusa y el polvo del trabajo",
    ],
    excludes: [
      "Reparaciones de la secadora",
      "Mover o rehacer un ducto a través de paredes, pisos o el techo",
    ],
  },
  "soft-washing": {
    answer:
      "El lavado a baja presión limpia una casa o una cerca con poca presión de agua y una solución limpiadora, en vez de un chorro fuerte. Quita tierra, moho, algas y la capa gris del desgaste de revestimientos, estuco, molduras pintadas y cercas de madera, con menos riesgo de pelar la pintura, marcar la madera o meter agua detrás del revestimiento.",
    includes: [
      "Mojar y proteger las plantas cerca de las paredes antes de empezar",
      "Lavar revestimiento, estuco, molduras y aleros con baja presión",
      "Enjuagar tierra, moho, algas y telarañas",
      "En cercas de madera: quitar la capa gris del desgaste y lo verde",
      "Enjuagar plantas, caminos y ventanas al terminar",
    ],
  },
  "solar-panel-cleaning": {
    answer:
      "Limpiar paneles solares es lavar con cuidado el polvo, el polen, las hojas y el excremento de pájaros de los paneles de su techo. La larga temporada seca del Área de la Bahía deja que la mugre se acumule entre lluvias, y los paneles sucios producen menos energía. La mayoría de las casas lo hacen una o dos veces al año.",
    includes: [
      "Enjuagar el polvo y las hojas sueltas",
      "Lavar cada panel con un cepillo suave y agua, nunca con una hidrolavadora",
      "Sacar hojas y basura de los bordes de los paneles donde lleguemos",
      "Avisarle si vemos paneles rotos o nidos de pájaros",
    ],
    excludes: [
      "Trabajo eléctrico, de cables o del inversor (llame a su instalador solar)",
    ],
  },
  "driveway-and-concrete-cleaning": {
    answer:
      "Limpiar entradas y concreto es lavar a presión la tierra, el musgo y la mugre de entradas de carro, caminos, patios y escalones, y tratar manchas de aceite, óxido y llantas. Una superficie limpia se ve más nueva y resbala menos mojada, y sellarla después ayuda a que el próximo derrame no la manche tanto.",
    includes: [
      "Lavar a presión entradas de carro, caminos, patios y escalones",
      "Tratar manchas de aceite, óxido y llantas",
      "Sacar musgo y mugre de grietas y juntas",
      "Sellar una entrada de concreto o de asfalto, si lo desea",
    ],
    excludes: [
      "Reparar o cambiar concreto agrietado",
      "Poner concreto o asfalto nuevo",
    ],
  },
  "yard-care-and-landscaping": {
    answer:
      "El cuidado del jardín cubre los trabajos de siempre que lo mantienen ordenado: cortar el pasto, recortar, arrancar maleza, poner mantillo nuevo y soplar, triturar o llevarse las hojas caídas. En el Área de la Bahía, una limpieza de hojas en otoño combina bien con una limpieza de canaletas, porque los mismos árboles llenan las dos cosas.",
    includes: [
      "Cortar el pasto y recortar las orillas",
      "Recortar arbustos, setos y bordes crecidos",
      "Arrancar maleza a mano en jardineras, caminos y grava",
      "Poner mantillo nuevo en las jardineras",
      "Soplar las hojas de pasto, jardineras, patios y entradas",
      "Triturar las hojas en el pasto, o embolsarlas y llevárnoslas",
    ],
    excludes: [
      "Rociar herbicida u otros pesticidas",
      "Quitar árboles o podar árboles altos",
      "Diseños nuevos de jardín, riego y obras de piedra o concreto",
    ],
  },
  "artificial-turf-cleaning": {
    answer:
      "Limpiar pasto artificial es sacar hojas y basura de entre las fibras, tratar los lugares donde van las mascotas para que dejen de oler y cepillar las fibras para que se levanten y el pasto se vea parejo otra vez. El calor del verano en el Área de la Bahía hace que el olor de mascotas se pegue, así que los patios con perros lo necesitan más.",
    includes: [
      "Soplar hojas, agujas y basura del pasto",
      "Recoger el excremento de las mascotas",
      "Enjuagar el pasto con agua",
      "Un tratamiento con enzimas en las zonas de mascotas para deshacer el olor a orina",
      "Cepillar las fibras para que se levanten",
      "Avisarle si vemos uniones sueltas, poco relleno o charcos",
    ],
    excludes: [
      "Reparar uniones, relleno nuevo o pasto nuevo (pídanos un precio)",
    ],
  },
  "bbq-grill-cleaning": {
    answer:
      "Limpiar un asador es desarmarlo, raspar y desengrasar las parrillas, los quemadores, las barras y el interior de la caja de fuego, y volver a armarlo. La grasa acumulada es lo que causa llamaradas y calor disparejo, así que un asador limpio cocina mejor y es menos probable que se prenda fuego.",
    includes: [
      "Sacar las parrillas, las barras o placas de calor y la bandeja de grasa",
      "Raspar y desengrasar las parrillas",
      "Cepillar los quemadores y destapar sus orificios de gas",
      "Raspar la grasa y el carbón de la caja de fuego y la tapa",
      "Vaciar y limpiar la bandeja de grasa",
      "Limpiar por fuera, las perillas y las repisas",
      "Volver a armarlo y prenderlo para revisar la llama",
    ],
    excludes: [
      "Reparaciones de líneas de gas, válvulas o la conexión de gas",
      "Cambiar quemadores, encendedores o parrillas (le decimos qué se ve gastado)",
      "Ahumadores, hornos de pizza y otros equipos (pídanos un precio)",
    ],
  },
  "dumpster-area-cleaning": {
    answer:
      "Limpiar el área de contenedores es lavar a presión los contenedores, el piso, las paredes y las puertas del cuarto de basura y el suelo alrededor, para quitar grasa, comida derramada, manchas y el olor que atrae moscas y plagas. Restaurantes, tiendas, asociaciones de vecinos y edificios de apartamentos pueden pedirlo una vez o con horario fijo.",
    includes: [
      "Tratar las manchas de grasa y comida del piso antes de lavar",
      "Lavar a presión el piso de los contenedores y el suelo alrededor",
      "Lavar las paredes y puertas del cuarto de basura",
      "Lavar los contenedores por dentro y por fuera, justo después de que pase el camión de basura",
      "Limpiar carritos y botes de basura en la misma visita, si lo desea",
    ],
  },
  "holiday-light-installation": {
    answer:
      "Instalar luces navideñas es colgar sus luces a lo largo del techo con ganchos de plástico, probar cada tira y programar el temporizador, y después de las fiestas bajarlas y guardarlas para el año siguiente. El precio depende del largo del techo. Se cuelgan en noviembre y diciembre, y se bajan después de las fiestas.",
    includes: [
      "Probar sus luces antes de colgarlas",
      "Colgarlas a lo largo del techo con ganchos de plástico, sin clavos ni grapas",
      "Conectarlas, programar su temporizador y revisar que prenda cada tira",
      "Bajarlas después de las fiestas, enrolladas y guardadas para el año siguiente",
      "Luces nuevas que ponemos nosotros, si las necesita, con precio por fotos",
    ],
    excludes: ["Enchufes exteriores nuevos, cableado u otro trabajo eléctrico"],
  },
  "permanent-lighting-installation": {
    answer:
      "Las luces permanentes son una fila de luces LED en un riel delgado bajo los aleros o a lo largo del techo, donde se quedan todo el año. Usted elige colores y diseños para cada fiesta, días de partido o luz blanca de noche. Instalamos sistemas que se enchufan a un tomacorriente exterior que ya tiene.",
    includes: [
      "Planear con usted qué lados de la casa llevan luces y dónde va el control",
      "Montar el riel y las luces LED bajo los aleros o en la moldura",
      "Pasar el cable de bajo voltaje en orden a lo largo de la moldura",
      "Enchufar el sistema a un tomacorriente exterior que ya tiene",
      "Configurar el control y enseñarle a cambiar colores y diseños",
    ],
    excludes: [
      "Enchufes, circuitos o conexiones nuevas, u otro trabajo dentro del sistema eléctrico",
    ],
  },
  "gate-and-garage-door-repair": {
    answer:
      "Reparar portones y puertas de garaje cubre los problemas de todos los días: portones caídos, que arrastran o que no cierran con el pestillo, motores de portón que se detienen y puertas de garaje que se traban, tiemblan o no cierran del todo. Trabajamos con portones y motores de todo tipo, con capacitación de Encon Electronics.",
    includes: [
      "Volver a colgar portones caídos y ajustar bisagras, pestillos y cierres",
      "Arreglar portones que arrastran, se traban o se abren solos",
      "Reparación y mantenimiento de motores de portón: brazos, sensores, controles y teclados",
      "Puertas de garaje que se traban, tiemblan o hacen ruido: rodillos, bisagras y rieles ajustados y lubricados",
      "Revisión del motor de la puerta de garaje, alineación de los sensores de seguridad y programación de controles",
    ],
    excludes: ["Circuitos o enchufes eléctricos nuevos para un motor"],
  },
  "mailbox-repair-and-replacement": {
    answer:
      "Reparar y cambiar buzones cubre postes inclinados o podridos, puertas que no cierran, banderas y bisagras rotas, y buzones demasiado oxidados o golpeados para arreglar. Un buzón nuevo junto a la calle se pone a la altura y distancia de la orilla que pide el Servicio Postal, para que el cartero llegue desde su camioneta.",
    includes: [
      "Enderezar o volver a fijar postes inclinados",
      "Cambiar postes podridos o rotos",
      "Arreglar puertas, bisagras, pestillos y banderas",
      "Cambiar buzones gastados, incluidos buzones con llave",
      "Poner buzones nuevos junto a la calle a la altura que pide el Servicio Postal",
    ],
    excludes: [
      "Cerraduras de buzones comunitarios que son del Servicio Postal",
    ],
  },
  "welding-repairs": {
    answer:
      "Las reparaciones con soldadura arreglan metal roto en la casa y el patio: marcos y bisagras de portones agrietados, barandales sueltos, soportes de cerca rotos, y carretillas, estantes y otro equipo del patio. Casi siempre es una o dos soldaduras y luego pulir, y muchas veces cuesta menos que cambiar la pieza entera. Con fotos podemos dar precio en la mayoría de los trabajos.",
    includes: [
      "Soldar marcos, bisagras y pestillos de portones agrietados o rotos",
      "Volver a fijar barandales y pasamanos sueltos",
      "Reparar paneles, postes y soportes de cercas de metal",
      "Reparar carretillas, estantes y otro equipo del patio",
      "Pulir las soldaduras para dejarlas lisas",
    ],
    excludes: [
      "Acero que sostiene parte de una casa o una terraza",
      "Tanques, líneas de gas o cualquier cosa que haya tenido combustible",
    ],
  },
  "stump-grinding": {
    answer:
      "Triturar un tocón es desgastarlo con una máquina hasta debajo del suelo, para que el lugar se pueda plantar, cortar con la podadora o cubrir. Es más rápido y menos trabajo que sacar el tocón entero, y deja que las raíces profundas se deshagan solas. Las astillas pueden rellenar el hoyo o nos las llevamos.",
    includes: [
      "Triturar el tocón hasta debajo del suelo",
      "Triturar las raíces de la superficie cerca del tocón",
      "Rastrillar las astillas en el hoyo, o llevárnoslas",
      "Soplar las astillas del pasto, jardineras y caminos cercanos",
      "Pedir que marquen las líneas subterráneas con el 811 antes de triturar",
    ],
    excludes: [
      "Cortar árboles que están en pie",
      "Sacar raíces lejos del tocón",
    ],
  },
  "junk-removal": {
    answer:
      "Retirar cosas viejas es cargar lo que ya no quiere, desde muebles viejos hasta ramas y lo que sobra en el garaje, y llevárnoslo. Lo que está en buen estado se puede donar o reciclar en vez de tirarlo, y lo demás va a un centro de transferencia. El precio depende de cuánto hay y cuánto pesa.",
    includes: [
      "Muebles viejos, colchones y cajas",
      "Ramas, basura del jardín y cercas viejas",
      "Vaciar garajes, bodegas y patios laterales",
      "Cargar desde cualquier parte de la propiedad, para que usted no levante nada",
      "Barrer el lugar donde estaba el montón",
    ],
    excludes: [
      "Desechos peligrosos: pintura, solventes, aceite de motor, pesticidas, tanques de propano, baterías y asbesto",
      "La basura de la casa que recoge su servicio de basura",
    ],
  },
};

export const serviceDetail: Translation["serviceDetail"] = {
  title: "{name} en el Área de la Bahía",
  description: "{name}: {summary}",
  includesHeading: "¿Qué incluye?",
  excludesHeading: "¿Qué no incluye?",
  priceHeading: "¿Cuánto cuesta?",
  perDownspout: "{price} por bajante",
  perHome: "{price} por casa",
  addOnNote: "Se agrega a una limpieza de canaletas, en la misma visita.",
  englishHeading: "Más detalles en inglés",
  englishBody:
    "La página en inglés de este servicio tiene más: cómo trabajamos paso a paso y respuestas a preguntas frecuentes.",
  englishLink: "Ver la página en inglés",
  relatedHeading: "Otros servicios",
};
