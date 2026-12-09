import type { Translation } from "@/content/i18n";

/**
 * Words used across the French pages: header, menu, footer, buttons, the
 * phone bar, the analytics choice panel and the no-JavaScript form replies.
 * Page text is in src/content/fr/pages.ts.
 *
 * Draft translation, Dec 9, 2026. Not yet read by a French speaker; see
 * docs/TRANSLATIONS.md. "Vous" throughout, standard international French
 * (gouttières, descentes pluviales, poubelles).
 */
export const ui: Translation["ui"] = {
  skipLink: "Aller au contenu principal",
  homeLabel: "page d'accueil",
  tagline: "Gouttières et entretien de la maison",
  menu: "Menu",
  mainNavLabel: "Principal",
  newTab: "(s'ouvre dans un nouvel onglet)",
  nav: { services: "Services", pricing: "Prix", contact: "Contact" },
  englishOnly: {
    short: "Service en anglais",
    full: "Nous parlons anglais. Les appels, les textos et les visites se font en anglais.",
    detail:
      "Vous pouvez voir les prix sur ces pages. Si vous nous envoyez un texto, le message est déjà écrit en anglais pour que nous puissions le lire.",
  },
  translationNote:
    "Ces pages sont une traduction de notre site en anglais. En cas de différence, c'est la page en anglais qui compte.",
  call: "Appeler",
  callUs: "Appelez le",
  text: "Texto",
  textPhotos: "Envoyez-nous des photos par texto",
  seePrice: "Voir le prix",
  seeMyPrice: "Voir mon prix",
  bookOnline: "Voir les prix et réserver",
  getQuote: "Demander un prix",
  sendPhotos: "Envoyer des photos pour un prix",
  inEnglish: "(en anglais)",
  from: "À partir de",
  quoted: "Sur devis",
  moreInfo: "En savoir plus",
  textBodyNote:
    "Le message est déjà écrit en anglais : « Bonjour, je voudrais un prix. Voici des photos du travail. » Ajoutez simplement les photos et envoyez-le.",
  openAlways: "Ouvert 24 h sur 24, 7 jours sur 7",
  callBarLabel: "Appeler, envoyer un texto ou voir le prix",
  breadcrumbHome: "Accueil",
  otherLanguages: "Autres langues",
};

export const footer: Translation["footer"] = {
  based:
    "Basés à {city}, {state}. Nous travaillons dans la région de la baie de San Francisco et dans les villes {radius}.",
  basedNoRadius:
    "Basés à {city}, {state}. Nous travaillons dans la région de la baie de San Francisco et les comtés voisins.",
  textAt: "Envoyez un texto au",
  pages: "Pages en français",
  english: "Pages en anglais",
  englishLinks: [
    { href: "/privacy", label: "Politique de confidentialité" },
    { href: "/terms", label: "Conditions" },
    { href: "/cookies", label: "Politique relative aux cookies" },
    { href: "/accessibility", label: "Accessibilité" },
  ],
  findUs: "Retrouvez-nous en ligne",
  rights:
    "Nettoyage de gouttières et de vitres et entretien de la maison dans la région de la baie de San Francisco.",
  cookieSettings: "Paramètres des cookies",
};

export const consent: Translation["consent"] = {
  heading: "Pouvons-nous compter votre visite ?",
  body: "Nous utilisons Vercel Web Analytics pour savoir quelles pages sont utiles. Pas de cookies, pas de suivi d'un site à l'autre, et l'outil ne voit jamais ce que vous écrivez.",
  countedNow: " En ce moment, vos visites sont comptées.",
  notCountedNow: " En ce moment, vos visites ne sont pas comptées.",
  policy: "Lire la politique relative aux cookies (en anglais)",
  yes: "Compter ma visite",
  no: "Ne pas compter ma visite",
};

export const server: Translation["server"] = {
  notSent: "Votre demande n'a pas été envoyée",
  fix: "Certaines informations sont à corriger",
  back: "Retour au formulaire",
  or: "ou appelez le",
  unavailable: "Les demandes en ligne ne sont pas disponibles pour le moment.",
};
