import type { BookingWords } from "@/content/bookingForm";
import type { BookPageWords } from "@/content/i18n";
import { quoteForm } from "./quoteForm";

/**
 * The online booking form in Spanish, on /es/reservar: the form, the price
 * box, the "you are booked" screen, the customer's confirmation email and
 * the cancel page. Same keys as the English words in
 * src/content/bookingForm.ts.
 *
 * Draft translation, Dec 8, 2026, made after Jacob said the lawyer said it
 * is OK to translate the booking form. Not yet read by a Spanish speaker;
 * see docs/TRANSLATIONS.md. "Usted" throughout.
 */
export const bookingForm: BookingWords = {
  locale: "es-US",
  required: "(obligatorio)",
  optional: "(opcional)",
  verb: { callOrText: "llame o mande un texto al", call: "llame al" },
  verbYou: { callOrText: "llamará o mandará un texto", call: "llamará" },
  messages: {
    name: "Escriba su nombre.",
    nameLong: "El nombre es demasiado largo.",
    phone: "Escriba un número de teléfono de 10 dígitos.",
    email: "Escriba un correo electrónico válido.",
    emailLong: "El correo electrónico es demasiado largo.",
    street: "Escriba la dirección de la casa (calle y número).",
    streetLong: "La dirección es demasiado larga.",
    city: "Escriba la ciudad.",
    cityLong: "El nombre de la ciudad es demasiado largo.",
    zip: "Escriba un código postal de 5 dígitos.",
    notesLong: "Las notas deben tener menos de 500 caracteres.",
    consent: "Marque la casilla para aceptar las condiciones de reserva.",
    slot: "Elija un día y un horario de llegada.",
    giftLong: "El código del certificado de regalo es demasiado largo.",
  },
  quote: {
    sqft: "{n} pies cuadrados",
    storyOne: "{n} piso",
    storyMany: "{n} pisos",
    hourOne: "{n} hora",
    hourMany: "{n} horas",
    countOne: "{n} {unit}",
    countMany: "{n} {units}",
    minutes: "{n} minutos",
    join: " y ",
    homeSize: "{sqft}, {stories}",
    choiceLine: "{name}: {option}",
    countLine: "{name}, {size}",
    extraCount: "{label} ({count})",
    bundleOff: "{label}, {pct}% de descuento",
    minimum: "El precio mínimo por trabajo es {price}",
    planOff: "{label}: {pct}% de descuento en cada visita",
    planLonger: "{label}: más tiempo entre visitas",
    season: "del {from} al {to}",
  },
  form: {
    previewStrong: "Solo vista previa.",
    previewBody:
      "Los horarios de abajo son ejemplos y no se reserva ni se envía nada. Las reservas empiezan cuando el calendario esté listo (vea docs/BOOKING_SETUP.md).",
    checkOne: "Revise esto:",
    checkMany: "Revise lo siguiente:",
    friendStrong: "Recomendación de un amigo:",
    friendBody:
      "tiene {pct}% de descuento en este trabajo. Se descuenta de su total al reservar.",
    neighborStrong: "Oferta para vecinos:",
    neighborBody:
      "reserve un trabajo para el mismo día que su vecino, en el mismo código postal, y cada uno recibe {amount} de descuento.",
    step1: "1. ¿Qué necesita?",
    serviceLegend: "Servicio",
    from: "Desde {price}",
    fromVisit: "Desde {price} por visita",
    bookedSeason: ". Se reserva {season}",
    notListed:
      "¿Reparación de canaletas, protectores de canaletas u otra cosa? {link}.",
    notListedLink: "Mande fotos para un precio",
    step2: "2. Cuéntenos sobre el trabajo",
    stories: "Pisos",
    homeSize: "Tamaño de la casa en pies cuadrados",
    homeSizeHint:
      "El área habitable. ¿No está seguro? Busque su dirección en Zillow o Redfin, o calcule lo mejor que pueda.",
    countLabel: "{label} ({units})",
    hoursHint: "{rate} por hora, de {min} a {max} horas.",
    eachHint: "{price} por {unit}, de {min} a {max} {units}.",
    firstHint: "{first} por el primer {unit}, {each} por cada uno después.",
    addToJob: "Agregar al trabajo",
    extraPerUnit: "+{price} por {unit}",
    extraEach: "{price} cada uno",
    howMany: "¿Cuántos ({units})?",
    howOften: "¿Cada cuánto?",
    once: "Una sola vez",
    planOff: "{pct}% de descuento en cada visita",
    nearOnly: "Solo para casas cerca de {city}",
    prepay:
      "Pague el primer año por adelantado y ahorre otro {pct}% en cada visita de ese año: {visits} por {total}, que se pagan en la primera visita.",
    visitOne: "visita",
    visitMany: "visitas",
    prepayRefund:
      "Si deja el plan, le devolvemos el dinero de las visitas que no recibió.",
    secondPlan:
      "¿Ya tiene un plan con nosotros en esta dirección? Cada plan cuesta {pct}% menos. Lo verá en su confirmación.",
    zipHome: "Código postal de la casa",
    zipProperty: "Código postal de la propiedad",
    zipHint:
      "Para el cargo por traslado. En casi toda el Área de la Bahía no hay.",
    tripFeeFor: "Cargo por traslado para {zip}: {fee} por visita.",
    noTripFee: "No hay cargo por traslado para {zip}.",
    step3: "3. Elija un día y un horario de llegada",
    arriveWithin:
      "Llegamos dentro del horario de dos horas que elija. El trabajo toma unas {length}.",
    repeatSame:
      " Las siguientes visitas son el mismo día de la semana y en el mismo horario.",
    finding: "Buscando horarios libres…",
    slotsError: "{message} Intente de nuevo, o {verb} {phone}.",
    tryAgain: "Intentar de nuevo",
    noTimesSeason:
      "Reservamos {job} {season}, y no hay horarios libres en esas fechas en los próximos {days} días.",
    noTimes:
      "No hay horarios libres para un trabajo así de largo en los próximos {days} días.",
    noTimesCall: "Por favor, {verb} {phone} y buscamos un horario.",
    day: "Día",
    dayOption: "{day} ({count})",
    timeOne: "{n} horario",
    timeMany: "{n} horarios",
    nearby: " · ya estamos cerca",
    nearbyNote:
      "Los días marcados «ya estamos cerca» son días en que ya tenemos un trabajo en su código postal.",
    arrivalWindow: "Horario de llegada",
    sooner: "¿Lo necesita antes? {link} y le hacemos espacio si podemos.",
    soonerLink: "Mándenos un texto",
    step4Home: "4. ¿Dónde está la casa y cómo nos comunicamos con usted?",
    step4Property:
      "4. ¿Dónde está la propiedad y cómo nos comunicamos con usted?",
    step4Intro:
      "Usamos estos datos para llegar al lugar correcto y comunicarnos con usted sobre el trabajo. Para nada más.",
    name: "Su nombre",
    phone: "Teléfono",
    phoneHint: "Para el día del trabajo.",
    email: "Correo electrónico",
    emailHint: "Para su confirmación y el enlace para cancelar.",
    street: "Dirección (calle y número)",
    city: "Ciudad",
    notes: "¿Algo que debamos saber?",
    notesHint:
      "Por ejemplo: el código de la reja, dónde estacionarnos, mascotas en el patio, cómo entrar si no va a estar en casa, o qué día pasa el camión de la basura. Puede escribir en español.",
    gift: "Código del certificado de regalo",
    giftHint:
      "¿Tiene uno? Su código empieza con GIFT. Lo descontamos de su total al terminar.",
    honeypot: "Empresa (deje esto vacío)",
    chosen: "{job} el {day}, horario de llegada {window}.",
    chosenTotal: "Total {total}",
    chosenRepeat: ", y luego cada visita {total}",
    stop: ".",
    pickTime: "Elija un horario arriba para verlo aquí.",
    nothingToPay:
      "No paga nada ahora. Este es su precio mientras el trabajo sea como lo describió. Si no lo es, le decimos el nuevo precio antes de empezar, y puede decir que no sin ningún cargo.",
    remind:
      "Mándenme un texto cuando toque {job} otra vez, en más o menos {when}.",
    inAboutYear: "un año",
    inAboutYears: "{n} años",
    inAboutMonths: "{n} meses",
    remindHint:
      "Un solo texto con un enlace para reservar, nada más. Para eso solo guardamos su nombre, su teléfono y el trabajo.",
    discount: quoteForm.discount,
    discountHint: quoteForm.discountHint,
    consent:
      "Acepto las {terms} y que {name} se comunique conmigo en inglés por teléfono, mensaje de texto o correo sobre este trabajo.",
    consentTerms: "condiciones de reserva",
    privacy: "Vea nuestra {link} (en inglés) para saber cómo usamos sus datos.",
    privacyLink: "política de privacidad",
    booking: "Reservando…",
    bookFor: "Reservar por {price}",
    book: "Reservar",
    failed: "{message} Por favor, {verb} {phone} y le hacemos la reserva.",
    less: "Menos",
    more: "Más",
  },
  errors: {
    offer: "Elija un servicio.",
    size: "Escriba el tamaño de la casa, entre {min} y {max} pies cuadrados.",
    option: "Elija un tamaño.",
    qty: "Escriba un número dentro del rango indicado.",
    extra: "Revise la cantidad de los extras.",
    plan: "Elija cada cuánto.",
    planZone:
      "Los planes tan seguidos son solo para casas cerca de {city}. Elija una sola vez, o mándenos un texto.",
    zone: "Ese código postal está fuera del área que podemos reservar en línea. Llámenos o mándenos un texto.",
    zipHome: "Escriba el código postal de 5 dígitos de la casa.",
    zipProperty: "Escriba el código postal de 5 dígitos de la propiedad.",
    tooLong:
      "Este trabajo es demasiado grande para un día en línea. Mande fotos para un precio.",
    taken: "Lo sentimos, alguien acaba de tomar ese horario. Elija otro.",
    gift: "No encontramos ese código de certificado de regalo, o ya no tiene saldo. Revise el código, o déjelo en blanco y muéstrenoslo el día del trabajo.",
    rate: "Demasiados intentos en poco tiempo. Espere unos minutos.",
    busy: "Mucha gente está reservando ahora mismo. Intente de nuevo.",
    notBooked: "No se pudo reservar su trabajo en este momento.",
    offline: "No se pudo enviar su reserva. Revise su conexión.",
    slotsFailed: "No se pudieron cargar los horarios libres en este momento.",
    slotsOffline:
      "No se pudieron cargar los horarios libres. Revise su conexión.",
  },
  price: {
    empty: "Su precio aparece aquí en cuanto llene los datos.",
    heading: "Su precio",
    tripFee: "Cargo por traslado",
    firstVisit: "Primera visita",
    eachVisit: "Cada visita",
    total: "Total",
    beforeTrip: " antes del cargo por traslado",
    afterFirst: "Cada visita después de la primera: {price}.",
    about: "Unas {length} de trabajo.",
  },
  savings: {
    secondPlan: "Segundo plan en su casa",
    prepaid: "Año pagado por adelantado",
    promo: "Promoción: {headline}",
    promoPlain: "Promoción",
    neighbor: "Oferta para vecinos",
    friend: "Recomendación de un amigo",
    credit: "Su crédito por recomendación",
    seniorMilitary:
      "Descuento para personas mayores, militares y personal de primera respuesta",
  },
  booked: {
    previewHeading: "Vista previa: esto es lo que ve el cliente",
    heading: "Su reserva está hecha",
    previewNote: "No se reservó nada y no se avisó a nadie.",
    job: "Trabajo",
    jobValue: "{name} ({size}), unas {length}",
    when: "Cuándo",
    whenValue: "{day}, horario de llegada {window}",
    where: "Dónde",
    price: "Precio",
    includesTrip: " (incluye un cargo por traslado de {fee})",
    savingOff: "{label}: {amount} de descuento",
    plan: "Plan",
    planValue:
      "{label}, {price} cada visita, el mismo día de la semana y en el mismo horario",
    firstYear: "Primer año",
    firstYearValue:
      "{visits} visitas por {total}, que se pagan en la primera visita. Si deja el plan, le devolvemos el dinero de las visitas que no recibió.",
    gift: "Certificado de regalo",
    giftValue:
      "{code}: le quedan {balance}. Lo descontamos de su total al terminar.",
    nothingNow: "No paga nada ahora. Le mandamos fotos cuando terminemos.",
    before: "Antes de que lleguemos:",
    reminderStrong: "Recordatorio:",
    reminder:
      "le mandaremos un texto alrededor de {month}, cuando normalmente le toca {job} otra vez.",
    emailed: "Le mandamos estos datos por correo, con un enlace para cancelar.",
    save: "Guarde estos datos: agregue el trabajo a su calendario y guarde el enlace para cancelar de abajo.",
    addCalendar: "Agregar a mi calendario",
    cancelPlan: "Cancelar o dejar mi plan",
    cancelBooking: "Cancelar esta reserva",
    neighborHeading: "Ahorre {amount} con un vecino",
    neighborBody:
      "Mande este enlace a un vecino de su código postal. Si reserva un trabajo para el {day}, cada uno recibe {amount} de descuento.",
    textNeighbor: "Mandárselo a un vecino por texto",
    copied: "Enlace copiado",
    copyLink: "Copiar el enlace",
    referHeading: "Regale {friend}%, reciba {referrer}%",
    referBody:
      "Mande su enlace a un amigo. Su amigo recibe {friend}% de descuento en su primer trabajo, y usted recibe {referrer}% en el siguiente por cada amigo que reserve.",
    textFriend: "Mandárselo a un amigo por texto",
    copyMine: "Copiar mi enlace",
    change: "Para cambiar el horario, {verb} {phone}.",
    shareNeighbor:
      "Reservé a {name} para el {day}. Si reservas un trabajo el mismo día, cada uno recibe {amount} de descuento: {url}",
    shareFriend:
      "Yo uso a {name} para mi casa. Si reservas con mi enlace, tienes {pct}% de descuento en tu primer trabajo: {url}",
    icsSummary: "{job} con {name}",
    icsDescription:
      "{name} llega en este horario. {job}, {total}. Preguntas: {phone}.",
  },
  savePrice: {
    summary: "¿Todavía no quiere elegir horario? Guarde este precio",
    intro:
      "Deje su nombre y un teléfono o correo, y {name} le {verb} en inglés sobre este precio. No se reserva nada.",
    name: "Su nombre",
    phone: "Teléfono",
    email: "Correo electrónico",
    contactHint: "Basta con un teléfono o un correo.",
    consent:
      "{name} puede comunicarse conmigo en inglés por teléfono, mensaje de texto o correo sobre este precio.",
    privacy: "Política de privacidad (en inglés)",
    saving: "Guardando…",
    save: "Guardar mi precio",
    failed:
      "No se pudo guardar el precio en este momento. Por favor, {verb} {phone}.",
    sent: "Guardado. {name} le {verb} en inglés sobre este precio. Todavía no hay nada reservado; puede volver y reservar cuando quiera.",
    previewSent:
      "Solo vista previa: no se envió nada. En el sitio real, el precio le llega al dueño por correo.",
  },
  email: {
    subject: "Reservado: {job} con {name}, {day}, {window}",
    hi: "Hola, {name}:",
    booked: "Su reserva de {job} con {name} está hecha.",
    when: "Cuándo",
    where: "Dónde",
    what: "Qué",
    plan: "Plan",
    whatValue: "{job} ({size})",
    planValue:
      "{label}, {price} cada visita, el mismo día de la semana y en el mismo horario",
    yourPrice: "Su precio:",
    tripFee: "Cargo por traslado",
    total: "Total",
    prepaidLine:
      "Se paga en esta visita por el primer año del plan: {visits} visitas, {total}",
    priceNote:
      "Este es el precio mientras el trabajo sea como lo describió. Si no lo es, le decimos el nuevo precio antes de empezar, y puede decir que no sin ningún cargo.",
    prepaid:
      "Primer año pagado por adelantado: {visits} visitas hasta el {until}, {total} en total, que se pagan en la primera visita. Si deja el plan, le devolvemos el dinero de las visitas que no recibió.",
    gift: "Certificado de regalo {code}: le quedan {balance}, y lo descontamos de su total al terminar.",
    before: "Antes de que lleguemos: {prep}",
    reminder:
      "Recordatorio: pidió un texto cuando le toque {job} otra vez. Se lo mandaremos alrededor de {month}. Si cambia de opinión, solo díganos.",
    neighbor:
      "Oferta para vecinos: mande este enlace a un vecino de su código postal. Si reserva un trabajo para el mismo día, cada uno recibe {amount} de descuento: {url}",
    refer:
      "Recomiende a un amigo: mándele este enlace. Su amigo recibe {friend}% de descuento en su primer trabajo, y usted recibe {referrer}% en el siguiente: {url}",
    cancel: "Para cancelar, use este enlace: {url}",
    cancelPlan: "Para cancelar o dejar su plan, use este enlace: {url}",
    change: "Para cambiar el horario, {verb} {phone}.",
    translated:
      "Este correo es una traducción. Las llamadas, los mensajes de texto y la visita son en inglés. Si algo no coincide, vale lo que dicen nuestras condiciones en inglés.",
  },
  manage: {
    loading: "Cargando su reserva…",
    errorHeading: "No pudimos abrir esta reserva",
    errorBody: "{message} También puede {verb} {phone}.",
    missing:
      "A este enlace le falta el código de la reserva. Use el enlace completo de su confirmación.",
    tooLate: "Esta visita ya empezó, así que ya no se puede cancelar en línea.",
    notFound:
      "Esta reserva no está en nuestro calendario. Puede que se haya cancelado o cambiado.",
    rate: "Demasiados intentos en poco tiempo. Espere unos minutos.",
    failed: "No se pudo cargar su reserva en este momento.",
    offline: "Revise su conexión e intente de nuevo.",
    planStopped: "Su plan está cancelado",
    cancelled: "Su reserva está cancelada",
    previewNothing: "Solo vista previa: no se canceló nada. ",
    again: "¿Quiere otro horario? {link} o {verb} {phone}.",
    againLink: "Reserve de nuevo",
    quoteVisit: "Visita gratis para cotizar",
    previewSample: "(ejemplo de vista previa)",
    cancelAndStop: "Cancelar esta visita y dejar mi plan",
    cancelBooking: "Cancelar esta reserva",
    cancelVisit: "Cancelar esta visita",
    stopPlan: "Dejar mi plan",
    planHeading: "Su plan de visitas",
    heading: "Su reserva: {what}",
    for: "Para",
    when: "Cuándo",
    whenValue: "{day}, horario de llegada {window}",
    price: "Precio",
    plan: "Plan",
    planValue: "{name}, {label}",
    over: "Esta visita ya empezó o ya pasó, así que no se puede cancelar en línea. Por favor, {verb} {phone}.",
    confirm: "¿{action}? Esto no se puede deshacer en línea.",
    working: "Un momento…",
    yes: "Sí, adelante",
    no: "No, mantenerla",
    move: "Para cambiarla a otro horario, {verb} {phone}.",
  },
};

/** The booking page around the form, with the booking terms in Spanish. */
export const bookPage: BookPageWords = {
  trail: "Reservar en línea",
  howHeading: "Cómo funciona la reserva",
  points: [
    "Ve su precio antes de reservar, con cada línea explicada",
    "Elija un día y un horario de llegada de {hours} horas. Solo se muestran los horarios libres",
    "No paga nada al reservar, y puede cancelar con su enlace",
    "Si el trabajo no es como lo describió, le decimos el nuevo precio antes de empezar, y puede decir que no sin ningún cargo",
  ],
  tripPoint:
    "Sin cargo por traslado a menos de {near} millas de {city}. Más lejos: {fees}",
  tripFee: "{fee} hasta {miles} millas",
  termsHeading: "Condiciones de reserva",
  termsIntro:
    "Al reservar, acepta estas condiciones. Son la traducción de la sección de reservas de nuestras condiciones de uso en inglés.",
  terms: [
    "Cuando reserva un trabajo, hacemos el trabajo que reservó al precio que se muestra, mientras el trabajo sea como lo describió.",
    "En una visita para cotizar, vamos a su casa, vemos el trabajo y le damos un precio.{free} Usted decide después si reserva el trabajo. Las visitas para cotizar son para casas a menos de unas {miles} millas de {city}.",
    "No se cobra nada al reservar.",
    "Usted elige un horario de llegada de {hours} horas, y llegamos dentro de ese horario. Si algo nos va a retrasar, nos comunicamos con usted.",
    "Puede cancelar en cualquier momento antes de que empiece su horario de llegada, con el enlace de su confirmación o {verbing}. Cancelar no tiene costo.",
    "Puede que tengamos que cambiar una visita por lluvia, viento u otras razones de seguridad, o rechazarla si la casa está fuera de nuestra área de servicio o el trabajo no es uno que hacemos. Si es así, nos comunicamos con usted para buscar otro horario.",
    "No necesita estar en casa. Asegúrese de que podamos llegar a las canaletas o al trabajo ese día, por ejemplo dejando una reja sin llave o agregando el código de la reja en sus notas. Para trabajos dentro de la casa, como ductos de secadora o ventanas por dentro, díganos en sus notas cómo podemos entrar.",
  ],
  termsFree: " La visita es gratis.",
  termsVerbing: {
    callOrText: "llamándonos o mandándonos un texto",
    call: "llamándonos",
  },
  termsFull: "Leer todas las condiciones de uso (en inglés)",
  notListedHeading: "¿No ve su trabajo?",
  notListed: "{link}, o mándelas por texto al {phone}.",
  notListedNoText: "{link}, o llame al {phone}.",
  notListedLink: "Mande fotos para un precio",
};
