import { business } from "@config/business";
import type { Translation } from "@/content/i18n";
import { infoPageCopy } from "./infoPages";

/**
 * Text for the French pages, in /fr. Prices, the phone number and the email
 * come from config, never typed here. Words in {braces} are filled in from
 * config; keep them as they are.
 *
 * Draft translation, Dec 9, 2026. Not yet read by a French speaker; see
 * docs/TRANSLATIONS.md.
 */
export const pages: Translation["pages"] = {
  ...infoPageCopy,
  home: {
    title: `${business.name}\u00a0: nettoyage de gouttières dans la région de la baie`,
    description:
      "Nettoyage de gouttières, de vitres, d'allées et plus pour les maisons de la région de la baie de San Francisco. Voyez les prix et réservez en ligne.",
    heading:
      "nettoyage de gouttières et entretien de la maison dans la région de la baie",
    answer:
      "Nous nettoyons les gouttières, les vitres, les panneaux solaires et les allées, et faisons d'autres travaux dans toute la région de la baie de San Francisco. Les prix sont sur le site, avant de réserver.",
  },
  services: {
    title: "Services",
    description:
      "Tout ce que nous faisons : gouttières, vitres, conduits de sèche-linge, lavage à pression, jardin, éclairage, réparations et débarras dans la région de la baie.",
    heading: "Nos services",
    answer:
      "Nous commençons par les gouttières et continuons avec le reste de la maison : vitres, panneaux solaires, allées, jardin, illuminations de Noël et petites réparations. Chaque travail a son prix sur la page des prix.",
  },
  pricing: {
    title: "Prix",
    description:
      "Prix du nettoyage de gouttières, de vitres, de panneaux solaires, d'allées et plus dans la région de la baie. Voyez le prix avant de réserver.",
    heading: "Prix",
    answer:
      "Voici nos prix. Le nettoyage des gouttières dépend de la taille de la maison et du nombre de niveaux ; les autres travaux se comptent par vitre, par panneau ou selon la taille. Vous voyez votre prix exact avant de payer quoi que ce soit.",
  },
  contact: {
    title: "Contact",
    description:
      "Appelez Gutter Guys ou envoyez un texto. Service en anglais, 24 h sur 24, 7 jours sur 7. Nous travaillons dans toute la région de la baie de San Francisco.",
    heading: "Contact",
    answer:
      "Appelez-nous ou envoyez-nous un texto à toute heure. Le service est en anglais. Vous pouvez aussi nous écrire un e-mail, ou voir les prix et réserver en ligne.",
  },
  quote: {
    title: "Demander un prix",
    description: `Envoyez votre ville, le travail et quelques photos, et nous vous répondons avec un prix${business.freeQuotes ? " gratuit" : ""}. Partout dans la région de la baie de San Francisco.`,
    heading: "Demandez un prix",
    answer: `Dites-nous quel travail il vous faut et dans quelle ville, ajoutez jusqu'à trois photos, et nous vous répondons avec un prix${business.freeQuotes ? " gratuit" : ""}. Pour les travaux à prix fixe, comme le nettoyage des gouttières, vous pouvez voir le prix et réserver en ligne tout de suite.`,
  },
  book: {
    title: "Réservez en ligne à prix fixe",
    description: `Voyez votre prix et réservez avec ${business.name}\u00a0: gouttières, vitres, conduits de sèche-linge, lavage basse pression, panneaux solaires, allées et jardin.`,
    heading: "Voyez votre prix et réservez",
    answer:
      "Choisissez le travail, indiquez quelques détails comme la taille de votre maison, et votre prix s'affiche tout de suite. Choisissez ensuite un jour et une plage d'arrivée de deux heures. Vous ne payez rien en réservant. Si le travail est comme vous l'avez décrit, c'est ce prix-là ; sinon, nous vous le disons avant de commencer et vous pouvez refuser.",
  },
  bookManage: {
    title: "Votre réservation",
    description: `Voyez ou annulez une réservation avec ${business.name}, ou arrêtez un forfait de visites.`,
    heading: "Votre réservation",
    answer:
      "Ici, vous pouvez voir ou annuler votre réservation, ou arrêter un forfait de visites. Pour changer d'horaire, appelez-nous ou envoyez-nous un texto (en anglais).",
  },
  quoteSent: {
    title: "Demande envoyée",
    description:
      "Nous avons reçu votre demande de prix. Nous vous répondons en anglais par téléphone ou par e-mail. Si c'est urgent, appelez-nous.",
    heading: "Merci, nous avons reçu votre demande",
    answer:
      "Nous vous répondrons en anglais au numéro de téléphone ou à l'adresse e-mail que vous nous avez donnés. Si c'est urgent, appelez-nous ou envoyez-nous un texto.",
  },
};

export const eyebrow = `${business.name}, gouttières et entretien de la maison dans la région de la baie`;

/** "Alameda County" → "comté d'Alameda". */
export const county = (name: string): string => {
  if (!name.endsWith(" County")) return name;
  const place = name.slice(0, -7);
  return /^[AEIOUÉ]/i.test(place) ? `comté d'${place}` : `comté de ${place}`;
};

export const home: Translation["home"] = {
  servicesHeading: "Que faisons-nous ?",
  servicesIntro:
    "Les mêmes prix que sur notre site en anglais. Voyez le vôtre avant de réserver.",
  allServices: "Voir tous les services",
  howHeading: "Comment ça marche ?",
  steps: [
    {
      title: "Voyez votre prix",
      body: "Choisissez le travail, indiquez la taille de votre maison ou quelques détails, et le prix s'affiche tout de suite. Ou envoyez-nous des photos par texto.",
    },
    {
      title: "Choisissez le jour",
      body: "Choisissez un jour et une plage d'arrivée de {hours} heures. Seuls les horaires libres s'affichent, et vous ne payez rien en réservant.",
    },
    {
      title: "Nous faisons le travail",
      body: "Nous faisons le travail au prix réservé, emportons les déchets et vous envoyons des photos une fois terminé.",
    },
  ],
  whyHeading: "Pourquoi nous choisir ?",
  freeQuotes: "Les devis sont gratuits.",
  alwaysOpen:
    "Ouvert 24 h sur 24, 7 jours sur 7. Appelez ou envoyez un texto à toute heure.",
  whereHeading: "Où travaillons-nous ?",
  where:
    "Nous sommes basés à {city}, {state}, et venons chez vous dans toute la région de la baie de San Francisco : {counties}.",
  whereRadius: "Nous travaillons aussi dans les villes {radius}.",
  noOffice: "Nous n'avons ni bureau ni boutique à visiter.",
  allCities: "Voir toutes les villes",
  ctaHeading: "Demandez votre prix aujourd'hui",
  ctaBody:
    "Voyez votre prix en ligne, ou appelez-nous ou envoyez-nous un texto. Le service est en anglais.",
};

export const servicesPage: Translation["servicesPage"] = {
  ctaHeading: "Demandez votre prix aujourd'hui",
  ctaBody:
    "Voyez votre prix en ligne, ou appelez-nous ou envoyez-nous un texto. Le service est en anglais.",
};

export const pricing: Translation["pricing"] = {
  startingHeading: "Prix de départ",
  startingIntroOnline:
    "Le prix le plus bas de chaque travail. Votre prix exact s'affiche quand vous réservez, avant de payer quoi que ce soit.",
  startingIntroOffline:
    "Le prix le plus bas de chaque travail. Nous vous confirmons votre prix exact avant de commencer.",
  startingLabel: "Prix de départ de chaque travail",
  startingCaption: "Prix de départ de chaque service",
  colService: "Service",
  colFrom: "À partir de",
  colHow: "Comment c'est calculé",
  guardsHow:
    "Selon la taille de la maison et le nombre de niveaux, nettoyage compris.",
  quotedMinHow:
    "Le prix est donné par travail après l'avoir vu, en photos ou sur place, avec un minimum de {min}.",
  quotedHow:
    "Le prix est donné après avoir vu le travail, en photos ou sur place.",
  linksOpenBooking:
    "Les liens ouvrent le formulaire de réservation, en français.",
  gutterHeading: "Combien coûte le nettoyage des gouttières ?",
  gutterIntroOnline:
    "Totaux habituels d'un nettoyage selon la taille de la maison, sans options. Indiquez la taille de votre maison en réservant pour voir votre prix exact.",
  gutterIntroOffline:
    "Fourchettes habituelles d'un nettoyage normal. Votre prix peut être plus haut ou plus bas une fois la maison vue.",
  gutterLabel: "Prix habituels du nettoyage de gouttières",
  gutterCaption:
    "Prix habituels du nettoyage de gouttières selon la taille de la maison",
  colHomeSize: "Taille de la maison",
  oneStory: "1 niveau",
  twoStories: "2 niveaux",
  threeStories: "3 niveaux ou plus",
  sizeUnder: "Moins de {n} pieds carrés",
  sizeOver: "Plus de {n} pieds carrés",
  sizeBetween: "De {a} à {b} pieds carrés",
  range: "{low} à {high}",
  callForPrice: "Appelez",
  minimumJob: "Travail minimum : {min}.",
  tripHeading: "Y a-t-il des frais de déplacement ?",
  tripIntro:
    "Seulement pour les maisons à plus de {miles} miles de {city}, en ligne droite jusqu'à votre code postal. {how} Ils sont comptés une fois par visite.",
  tripOnline: "La page de réservation les ajoute pour vous.",
  tripOffline: "Nous les incluons dans votre prix.",
  tripLabel: "Frais de déplacement",
  tripCaption: "Frais de déplacement depuis {city}",
  colDistance: "Distance depuis {city}",
  colFee: "Frais",
  zoneUpTo: "Jusqu'à {miles} miles",
  zoneBetween: "De {a} à {b} miles",
  noFee: "Aucuns frais",
  farFee: "Indiqués avec le devis",
  ctaHeading: "Voyez votre prix exact",
  ctaBody:
    "Choisissez le travail et voyez votre prix avant de réserver, ou appelez-nous ou envoyez-nous un texto. Le service est en anglais.",
};

export const contact: Translation["contact"] = {
  heading: "Comment nous joindre ?",
  legalName: "Nom légal",
  operatingAs: "{legal}, exerçant sous le nom {name}",
  callOrText: "Appelez ou envoyez un texto",
  phone: "Téléphone",
  email: "E-mail",
  hours: "Horaires",
  where: "Où nous travaillons",
  writeHeading: "Vous préférez écrire ?",
  writeBody:
    "Envoyez le formulaire avec votre ville, le travail dont vous avez besoin et quelques photos si vous en avez, ou écrivez à {email}. Nous vous répondons avec un prix, en anglais.",
  writeBodyNoEmail:
    "Envoyez le formulaire avec votre ville, le travail dont vous avez besoin et quelques photos si vous en avez. Nous vous répondons avec un prix, en anglais.",
  openForm: "Ouvrir le formulaire",
  findUs: {
    heading: "Retrouvez-nous en ligne",
    intro:
      "Lisez nos avis, voyez des photos de notre travail ou suivez-nous. Chaque lien ouvre notre propre page.",
    google: "Voir notre fiche Google",
    review: "Laisser un avis sur Google",
    qrHeading: "Scannez avec votre téléphone",
    qrBody:
      "Pointez l'appareil photo de votre téléphone vers le code pour ouvrir tous nos liens sur votre téléphone : appel, texto, e-mail, avis et réseaux sociaux.",
    qrAlt: "Code QR qui ouvre thegutter-guys.com/links",
    qrSave: "Enregistrer le code QR",
  },
};

export const quotePage: Translation["quotePage"] = {
  fasterHeading: "Vous voulez le prix tout de suite ?",
  fasterBody:
    "Beaucoup de travaux, comme le nettoyage des gouttières et des vitres, ont un prix fixe.",
  fasterLink: "Voyez votre prix et réservez",
  tipsHeading: "Conseils pour un prix exact",
  tips: [
    "La ville ou le code postal suffit pour vous donner un prix. Nous ne demandons l'adresse qu'au moment de réserver.",
    "Les photos prises depuis le sol aident : les gouttières, ce qui est tombé et les arbres au-dessus du toit.",
    "Dites-nous combien de niveaux a la maison et si un endroit est difficile d'accès.",
    "Pour une réparation, dites ce qu'il faut réparer et ajoutez une photo si possible.",
  ],
  talkHeading: "Vous préférez parler ?",
  talkBody:
    "Appelez {name} ou envoyez un texto, et nous vous donnons un prix par téléphone, en anglais.",
  talkBodyNoText:
    "Appelez {name} et nous vous donnons un prix par téléphone, en anglais.",
};

export const quoteSent: Translation["quoteSent"] = {
  servicesLink: "Voir nos services",
};
