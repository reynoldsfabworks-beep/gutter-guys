import type { BookingWords } from "@/content/bookingForm";
import type { BookPageWords } from "@/content/i18n";
import { quoteForm } from "./quoteForm";

/**
 * The online booking form in French, on /fr/book: the form, the price box,
 * the "you are booked" screen, the customer's confirmation email and the
 * cancel page. Same keys as the English words in src/content/bookingForm.ts.
 *
 * Draft translation, Dec 9, 2026, with the same translated booking terms as
 * the other languages. Not yet read by a French speaker; see
 * docs/TRANSLATIONS.md. "Vous" throughout.
 */
export const bookingForm: BookingWords = {
  locale: "fr",
  required: "(obligatoire)",
  optional: "(facultatif)",
  verb: { callOrText: "appelez ou envoyez un texto au", call: "appelez le" },
  verbYou: {
    callOrText: "appellera ou enverra un texto",
    call: "appellera",
  },
  messages: {
    name: "Indiquez votre nom.",
    nameLong: "Le nom est trop long.",
    phone: "Indiquez un numéro de téléphone à 10 chiffres.",
    email: "Indiquez une adresse e-mail valide.",
    emailLong: "L'adresse e-mail est trop longue.",
    street: "Indiquez l'adresse de la maison (numéro et rue).",
    streetLong: "L'adresse est trop longue.",
    city: "Indiquez la ville.",
    cityLong: "Le nom de la ville est trop long.",
    zip: "Indiquez un code postal à 5 chiffres.",
    notesLong: "Les notes doivent faire moins de 500 caractères.",
    consent: "Cochez la case pour accepter les conditions de réservation.",
    slot: "Choisissez un jour et une plage d'arrivée.",
    giftLong: "Le code du chèque-cadeau est trop long.",
  },
  quote: {
    sqft: "{n} pieds carrés",
    storyOne: "{n} niveau",
    storyMany: "{n} niveaux",
    hourOne: "{n} heure",
    hourMany: "{n} heures",
    countOne: "{n} {unit}",
    countMany: "{n} {units}",
    minutes: "{n} minutes",
    join: " et ",
    homeSize: "{sqft}, {stories}",
    choiceLine: "{name} : {option}",
    countLine: "{name}, {size}",
    extraCount: "{label} ({count})",
    bundleOff: "{label}, {pct} % de réduction",
    minimum: "Le prix minimum par travail est de {price}",
    planOff: "{label} : {pct} % de réduction à chaque visite",
    planLonger: "{label} : plus de temps entre les visites",
    season: "du {from} au {to}",
  },
  form: {
    previewStrong: "Aperçu seulement.",
    previewBody:
      "Les horaires ci-dessous sont des exemples, et rien n'est réservé ni envoyé. Les réservations commencent quand le calendrier est prêt (voir docs/BOOKING_SETUP.md).",
    checkOne: "Vérifiez ceci :",
    checkMany: "Vérifiez ce qui suit :",
    friendStrong: "Recommandation d'un ami :",
    friendBody:
      "vous avez {pct} % de réduction sur ce travail. Elle est déduite de votre total quand vous réservez.",
    neighborStrong: "Offre voisins :",
    neighborBody:
      "réservez un travail le même jour que votre voisin, dans le même code postal, et chacun reçoit {amount} de réduction.",
    step1: "1. De quoi avez-vous besoin ?",
    serviceLegend: "Service",
    from: "À partir de {price}",
    fromVisit: "À partir de {price} par visite",
    bookedSeason: ". Se réserve {season}",
    notListed:
      "Réparation de gouttières, protège-gouttières ou autre chose ? {link}.",
    notListedLink: "Envoyez des photos pour un prix",
    step2: "2. Parlez-nous du travail",
    stories: "Niveaux",
    homeSize: "Taille de la maison en pieds carrés",
    homeSizeHint:
      "La surface habitable. Vous ne savez pas ? Cherchez votre adresse sur Zillow ou Redfin, ou faites votre meilleure estimation.",
    countLabel: "{label} ({units})",
    hoursHint: "{rate} de l'heure, de {min} à {max} heures.",
    eachHint: "{price} par {unit}, de {min} à {max} {units}.",
    firstHint: "{first} pour le premier {unit}, {each} pour chaque suivant.",
    addToJob: "Ajouter au travail",
    extraPerUnit: "+{price} par {unit}",
    extraEach: "{price} chacun",
    howMany: "Combien ({units}) ?",
    howOften: "À quelle fréquence ?",
    once: "Une seule fois",
    planOff: "{pct} % de réduction à chaque visite",
    nearOnly: "Seulement pour les maisons près de {city}",
    prepay:
      "Payez la première année d'avance et économisez encore {pct} % à chaque visite de cette année : {visits} pour {total}, payés à la première visite.",
    visitOne: "visite",
    visitMany: "visites",
    prepayRefund:
      "Si vous arrêtez le forfait, nous vous remboursons les visites non faites.",
    secondPlan:
      "Vous avez déjà un forfait avec nous à cette adresse ? Chaque forfait coûte {pct} % de moins. Vous le verrez sur votre confirmation.",
    zipHome: "Code postal de la maison",
    zipProperty: "Code postal de la propriété",
    zipHint:
      "Pour les frais de déplacement. Dans presque toute la région de la baie, il n'y en a pas.",
    tripFeeFor: "Frais de déplacement pour {zip} : {fee} par visite.",
    noTripFee: "Pas de frais de déplacement pour {zip}.",
    step3: "3. Choisissez un jour et une plage d'arrivée",
    arriveWithin:
      "Nous arrivons pendant la plage de deux heures que vous choisissez. Le travail prend environ {length}.",
    repeatSame:
      " Les visites suivantes ont lieu le même jour de la semaine, dans la même plage horaire.",
    finding: "Recherche des horaires libres…",
    slotsError: "{message} Réessayez, ou {verb} {phone}.",
    tryAgain: "Réessayer",
    noTimesSeason:
      "Nous réservons {job} {season}, et il n'y a pas d'horaire libre à ces dates dans les {days} prochains jours.",
    noTimes:
      "Il n'y a pas d'horaire libre pour un travail aussi long dans les {days} prochains jours.",
    noTimesCall: "Merci, {verb} {phone} et nous trouverons un horaire.",
    day: "Jour",
    dayOption: "{day} ({count})",
    timeOne: "{n} horaire",
    timeMany: "{n} horaires",
    nearby: " · déjà dans le coin",
    nearbyNote:
      "Les jours marqués « déjà dans le coin » sont des jours où nous avons déjà un travail dans votre code postal.",
    arrivalWindow: "Plage d'arrivée",
    sooner:
      "Vous en avez besoin plus tôt ? {link} et nous vous ferons une place si possible.",
    soonerLink: "Envoyez-nous un texto",
    step4Home: "4. Où est la maison et comment vous joindre ?",
    step4Property: "4. Où est la propriété et comment vous joindre ?",
    step4Intro:
      "Nous utilisons ces informations pour venir au bon endroit et vous contacter au sujet du travail. Pour rien d'autre.",
    name: "Votre nom",
    phone: "Téléphone",
    phoneHint: "Pour le jour du travail.",
    email: "E-mail",
    emailHint: "Pour votre confirmation et le lien d'annulation.",
    street: "Adresse (numéro et rue)",
    city: "Ville",
    notes: "Quelque chose à savoir ?",
    notesHint:
      "Par exemple : le code du portail, où se garer, des animaux dans le jardin, comment entrer si vous n'êtes pas là, ou le jour du ramassage des poubelles. Vous pouvez écrire en français.",
    gift: "Code du chèque-cadeau",
    giftHint:
      "Vous en avez un ? Son code commence par GIFT. Nous le déduisons de votre total à la fin.",
    honeypot: "Entreprise (laissez vide)",
    chosen: "{job} le {day}, plage d'arrivée {window}.",
    chosenTotal: "Total {total}",
    chosenRepeat: ", puis chaque visite {total}",
    stop: ".",
    pickTime: "Choisissez un horaire ci-dessus pour le voir ici.",
    nothingToPay:
      "Vous ne payez rien maintenant. C'est votre prix tant que le travail est comme vous l'avez décrit. Sinon, nous vous donnons le nouveau prix avant de commencer, et vous pouvez refuser sans aucuns frais.",
    remind:
      "Envoyez-moi un texto quand il sera temps de refaire {job}, dans environ {when}.",
    inAboutYear: "un an",
    inAboutYears: "{n} ans",
    inAboutMonths: "{n} mois",
    remindHint:
      "Un seul texto avec un lien pour réserver, rien d'autre. Pour cela, nous gardons seulement votre nom, votre téléphone et le travail.",
    discount: quoteForm.discount,
    discountHint: quoteForm.discountHint,
    consent:
      "J'accepte les {terms} et que {name} me contacte en anglais par téléphone, texto ou e-mail au sujet de ce travail.",
    consentTerms: "conditions de réservation",
    privacy:
      "Voir notre {link} (en anglais) pour savoir comment nous utilisons vos informations.",
    privacyLink: "politique de confidentialité",
    booking: "Réservation…",
    bookFor: "Réserver pour {price}",
    book: "Réserver",
    failed: "{message} Merci, {verb} {phone} et nous ferons la réservation.",
    less: "Moins",
    more: "Plus",
  },
  errors: {
    offer: "Choisissez un service.",
    size: "Indiquez la taille de la maison, entre {min} et {max} pieds carrés.",
    option: "Choisissez une taille.",
    qty: "Indiquez un nombre dans la plage indiquée.",
    extra: "Vérifiez la quantité des options.",
    plan: "Choisissez la fréquence.",
    planZone:
      "Des forfaits aussi fréquents sont seulement pour les maisons près de {city}. Choisissez une seule fois, ou envoyez-nous un texto.",
    zone: "Ce code postal est hors de la zone que nous pouvons réserver en ligne. Appelez-nous ou envoyez-nous un texto.",
    zipHome: "Indiquez le code postal à 5 chiffres de la maison.",
    zipProperty: "Indiquez le code postal à 5 chiffres de la propriété.",
    tooLong:
      "Ce travail est trop grand pour une journée réservée en ligne. Envoyez des photos pour un prix.",
    taken:
      "Désolé, quelqu'un vient de prendre cet horaire. Choisissez-en un autre.",
    gift: "Nous ne trouvons pas ce code de chèque-cadeau, ou il n'a plus de solde. Vérifiez le code, ou laissez-le vide et montrez-le-nous le jour du travail.",
    rate: "Trop d'essais en peu de temps. Attendez quelques minutes.",
    busy: "Beaucoup de gens réservent en ce moment. Réessayez.",
    notBooked: "Votre travail n'a pas pu être réservé pour le moment.",
    offline:
      "Votre réservation n'a pas pu être envoyée. Vérifiez votre connexion.",
    slotsFailed:
      "Les horaires libres n'ont pas pu être chargés pour le moment.",
    slotsOffline:
      "Les horaires libres n'ont pas pu être chargés. Vérifiez votre connexion.",
  },
  price: {
    empty: "Votre prix s'affiche ici dès que les informations sont remplies.",
    heading: "Votre prix",
    tripFee: "Frais de déplacement",
    firstVisit: "Première visite",
    eachVisit: "Chaque visite",
    total: "Total",
    beforeTrip: " avant les frais de déplacement",
    afterFirst: "Chaque visite après la première : {price}.",
    about: "Environ {length} de travail.",
  },
  savings: {
    secondPlan: "Deuxième forfait chez vous",
    prepaid: "Année payée d'avance",
    promo: "Promotion : {headline}",
    promoPlain: "Promotion",
    neighbor: "Offre voisins",
    friend: "Recommandation d'un ami",
    credit: "Votre crédit de parrainage",
    seniorMilitary:
      "Réduction personnes âgées, militaires et premiers intervenants",
  },
  booked: {
    previewHeading: "Aperçu : voici ce que voit le client",
    heading: "Votre réservation est faite",
    previewNote: "Rien n'a été réservé et personne n'a été prévenu.",
    job: "Travail",
    jobValue: "{name} ({size}), environ {length}",
    when: "Quand",
    whenValue: "{day}, plage d'arrivée {window}",
    where: "Où",
    price: "Prix",
    includesTrip: " (frais de déplacement de {fee} compris)",
    savingOff: "{label} : {amount} de réduction",
    plan: "Forfait",
    planValue:
      "{label}, {price} chaque visite, le même jour de la semaine et dans la même plage horaire",
    firstYear: "Première année",
    firstYearValue:
      "{visits} visites pour {total}, payées à la première visite. Si vous arrêtez le forfait, nous vous remboursons les visites non faites.",
    gift: "Chèque-cadeau",
    giftValue:
      "{code} : il vous reste {balance}. Nous le déduisons de votre total à la fin.",
    nothingNow:
      "Vous ne payez rien maintenant. Nous vous envoyons des photos une fois terminé.",
    before: "Avant notre arrivée :",
    reminderStrong: "Rappel :",
    reminder:
      "nous vous enverrons un texto vers {month}, quand il est en général temps de refaire {job}.",
    emailed:
      "Nous vous avons envoyé ces informations par e-mail, avec un lien d'annulation.",
    save: "Gardez ces informations : ajoutez le travail à votre calendrier et gardez le lien d'annulation ci-dessous.",
    addCalendar: "Ajouter à mon calendrier",
    cancelPlan: "Annuler ou arrêter mon forfait",
    cancelBooking: "Annuler cette réservation",
    neighborHeading: "Économisez {amount} avec un voisin",
    neighborBody:
      "Envoyez ce lien à un voisin de votre code postal. S'il réserve un travail pour le {day}, chacun reçoit {amount} de réduction.",
    textNeighbor: "L'envoyer à un voisin par texto",
    copied: "Lien copié",
    copyLink: "Copier le lien",
    referHeading: "Offrez {friend} %, recevez {referrer} %",
    referBody:
      "Envoyez votre lien à un ami. Votre ami reçoit {friend} % de réduction sur son premier travail, et vous recevez {referrer} % sur le suivant pour chaque ami qui réserve.",
    textFriend: "L'envoyer à un ami par texto",
    copyMine: "Copier mon lien",
    change: "Pour changer d'horaire, {verb} {phone}.",
    shareNeighbor:
      "J'ai réservé {name} pour le {day}. Si tu réserves un travail le même jour, on reçoit chacun {amount} de réduction : {url}",
    shareFriend:
      "J'utilise {name} pour ma maison. Si tu réserves avec mon lien, tu as {pct} % de réduction sur ton premier travail : {url}",
    icsSummary: "{job} avec {name}",
    icsDescription:
      "{name} arrive pendant cette plage. {job}, {total}. Questions : {phone}.",
  },
  savePrice: {
    summary: "Pas encore prêt à choisir un horaire ? Gardez ce prix",
    intro:
      "Laissez votre nom et un téléphone ou un e-mail, et {name} vous {verb} en anglais au sujet de ce prix. Rien n'est réservé.",
    name: "Votre nom",
    phone: "Téléphone",
    email: "E-mail",
    contactHint: "Un téléphone ou un e-mail suffit.",
    consent:
      "{name} peut me contacter en anglais par téléphone, texto ou e-mail au sujet de ce prix.",
    privacy: "Politique de confidentialité (en anglais)",
    saving: "Enregistrement…",
    save: "Garder mon prix",
    failed:
      "Le prix n'a pas pu être enregistré pour le moment. Merci, {verb} {phone}.",
    sent: "Enregistré. {name} vous {verb} en anglais au sujet de ce prix. Rien n'est encore réservé ; vous pouvez revenir et réserver quand vous voulez.",
    previewSent:
      "Aperçu seulement : rien n'a été envoyé. Sur le vrai site, le prix est envoyé par e-mail au propriétaire.",
  },
  email: {
    subject: "Réservé : {job} avec {name}, {day}, {window}",
    hi: "Bonjour {name},",
    booked: "Votre réservation de {job} avec {name} est faite.",
    when: "Quand",
    where: "Où",
    what: "Quoi",
    plan: "Forfait",
    whatValue: "{job} ({size})",
    planValue:
      "{label}, {price} chaque visite, le même jour de la semaine et dans la même plage horaire",
    yourPrice: "Votre prix :",
    tripFee: "Frais de déplacement",
    total: "Total",
    prepaidLine:
      "Payé à cette visite pour la première année du forfait : {visits} visites, {total}",
    priceNote:
      "C'est le prix tant que le travail est comme vous l'avez décrit. Sinon, nous vous donnons le nouveau prix avant de commencer, et vous pouvez refuser sans aucuns frais.",
    prepaid:
      "Première année payée d'avance : {visits} visites jusqu'au {until}, {total} au total, payés à la première visite. Si vous arrêtez le forfait, nous vous remboursons les visites non faites.",
    gift: "Chèque-cadeau {code} : il vous reste {balance}, et nous le déduisons de votre total à la fin.",
    before: "Avant notre arrivée : {prep}",
    reminder:
      "Rappel : vous avez demandé un texto quand il sera temps de refaire {job}. Nous vous l'enverrons vers {month}. Si vous changez d'avis, dites-le-nous.",
    neighbor:
      "Offre voisins : envoyez ce lien à un voisin de votre code postal. S'il réserve un travail le même jour, chacun reçoit {amount} de réduction : {url}",
    refer:
      "Recommandez-nous à un ami : envoyez-lui ce lien. Votre ami reçoit {friend} % de réduction sur son premier travail, et vous recevez {referrer} % sur le suivant : {url}",
    cancel: "Pour annuler, utilisez ce lien : {url}",
    cancelPlan:
      "Pour annuler ou arrêter votre forfait, utilisez ce lien : {url}",
    change: "Pour changer d'horaire, {verb} {phone}.",
    translated:
      "Cet e-mail est une traduction. Les appels, les textos et la visite se font en anglais. En cas de différence, ce sont nos conditions en anglais qui comptent.",
  },
  manage: {
    loading: "Chargement de votre réservation…",
    errorHeading: "Nous n'avons pas pu ouvrir cette réservation",
    errorBody: "{message} Vous pouvez aussi nous joindre : {verb} {phone}.",
    missing:
      "Il manque le code de réservation dans ce lien. Utilisez le lien complet de votre confirmation.",
    tooLate:
      "Cette visite a déjà commencé, elle ne peut donc plus être annulée en ligne.",
    notFound:
      "Cette réservation n'est pas dans notre calendrier. Elle a peut-être été annulée ou modifiée.",
    rate: "Trop d'essais en peu de temps. Attendez quelques minutes.",
    failed: "Votre réservation n'a pas pu être chargée pour le moment.",
    offline: "Vérifiez votre connexion et réessayez.",
    planStopped: "Votre forfait est arrêté",
    cancelled: "Votre réservation est annulée",
    previewNothing: "Aperçu seulement : rien n'a été annulé. ",
    again: "Vous voulez un autre horaire ? {link} ou {verb} {phone}.",
    againLink: "Réservez à nouveau",
    quoteVisit: "Visite gratuite pour un devis",
    previewSample: "(exemple d'aperçu)",
    cancelAndStop: "Annuler cette visite et arrêter mon forfait",
    cancelBooking: "Annuler cette réservation",
    cancelVisit: "Annuler cette visite",
    stopPlan: "Arrêter mon forfait",
    planHeading: "Votre forfait de visites",
    heading: "Votre réservation : {what}",
    for: "Pour",
    when: "Quand",
    whenValue: "{day}, plage d'arrivée {window}",
    price: "Prix",
    plan: "Forfait",
    planValue: "{name}, {label}",
    over: "Cette visite a déjà commencé ou est passée, elle ne peut donc pas être annulée en ligne. Merci, {verb} {phone}.",
    confirm: "{action} ? Cela ne peut pas être annulé en ligne.",
    working: "Un instant…",
    yes: "Oui, continuer",
    no: "Non, la garder",
    move: "Pour la déplacer à un autre horaire, {verb} {phone}.",
  },
};

/** The booking page around the form, with the booking terms in French. */
export const bookPage: BookPageWords = {
  trail: "Réserver en ligne",
  howHeading: "Comment se passe la réservation",
  points: [
    "Vous voyez votre prix avant de réserver, avec chaque ligne expliquée",
    "Choisissez un jour et une plage d'arrivée de {hours} heures. Seuls les horaires libres s'affichent",
    "Vous ne payez rien en réservant, et vous pouvez annuler avec votre lien",
    "Si le travail n'est pas comme vous l'avez décrit, nous vous donnons le nouveau prix avant de commencer, et vous pouvez refuser sans aucuns frais",
  ],
  tripPoint:
    "Pas de frais de déplacement à moins de {near} miles de {city}. Plus loin : {fees}",
  tripFee: "{fee} jusqu'à {miles} miles",
  termsHeading: "Conditions de réservation",
  termsIntro:
    "En réservant, vous acceptez ces conditions. Elles sont la traduction de la partie sur les réservations de nos conditions d'utilisation en anglais.",
  terms: [
    "Quand vous réservez un travail, nous faisons le travail réservé au prix affiché, tant que le travail est comme vous l'avez décrit.",
    "Lors d'une visite pour un devis, nous venons chez vous, voyons le travail et vous donnons un prix.{free} Vous décidez ensuite si vous réservez le travail. Les visites pour un devis sont pour les maisons à moins d'environ {miles} miles de {city}.",
    "Rien n'est facturé à la réservation.",
    "Vous choisissez une plage d'arrivée de {hours} heures, et nous arrivons pendant cette plage. Si quelque chose doit nous retarder, nous vous contactons.",
    "Vous pouvez annuler à tout moment avant le début de votre plage d'arrivée, avec le lien de votre confirmation ou {verbing}. L'annulation est gratuite.",
    "Il se peut que nous devions déplacer une visite à cause de la pluie, du vent ou d'autres raisons de sécurité, ou la refuser si la maison est hors de notre zone ou si le travail n'est pas un de ceux que nous faisons. Dans ce cas, nous vous contactons pour trouver un autre horaire.",
    "Vous n'avez pas besoin d'être là. Assurez-vous que nous pouvons accéder aux gouttières ou au travail ce jour-là, par exemple en laissant un portail ouvert ou en ajoutant le code du portail dans vos notes. Pour les travaux à l'intérieur, comme les conduits de sèche-linge ou les vitres côté intérieur, dites-nous dans vos notes comment entrer.",
  ],
  termsFree: " La visite est gratuite.",
  termsVerbing: {
    callOrText: "en nous appelant ou en nous envoyant un texto",
    call: "en nous appelant",
  },
  termsFull: "Lire toutes les conditions d'utilisation (en anglais)",
  notListedHeading: "Vous ne voyez pas votre travail ?",
  notListed: "{link}, ou envoyez-les par texto au {phone}.",
  notListedNoText: "{link}, ou appelez le {phone}.",
  notListedLink: "Envoyez des photos pour un prix",
};
