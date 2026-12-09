import type { Translation } from "@/content/i18n";

/**
 * French names and one-line summaries for the services in
 * config/services.ts, keyed by slug. A service that is turned on must have
 * an entry here (tests/languages.test.ts checks), so a new service never shows
 * up in English on the French pages.
 *
 * Draft translation, Dec 9, 2026. Not yet read by a French speaker; see
 * docs/TRANSLATIONS.md.
 */
export const services: Translation["services"] = {
  "gutter-cleaning": {
    name: "Nettoyage de gouttières",
    summary:
      "Nous enlevons les feuilles, les aiguilles de pin et la terre pour que la pluie s'écoule vers les descentes.",
  },
  "downspout-flushing": {
    name: "Débouchage des descentes pluviales",
    summary:
      "Nous trouvons et enlevons ce qui bouche les descentes et leurs coudes.",
  },
  "gutter-repair": {
    name: "Réparation de gouttières",
    summary:
      "Nous réparons les gouttières qui pendent, les joints qui fuient et les descentes qui se détachent.",
  },
  "gutter-guard-installation": {
    name: "Pose de protège-gouttières",
    summary:
      "Des grilles qui empêchent les grosses feuilles d'entrer dans les gouttières.",
  },
  "roof-edge-debris-removal": {
    name: "Nettoyage du bord du toit",
    summary:
      "Nous enlevons les débris des bords et des noues du toit avant qu'ils ne tombent dans la gouttière.",
  },
  "window-cleaning": {
    name: "Nettoyage de vitres",
    summary:
      "Vitres, cadres et rebords propres à l'intérieur et à l'extérieur, et si vous le souhaitez, les moustiquaires et les rails aussi.",
  },
  "dryer-vent-cleaning": {
    name: "Nettoyage du conduit de sèche-linge",
    summary:
      "Nous enlevons les peluches du conduit d'évacuation pour que le sèche-linge respire.",
  },
  "soft-washing": {
    name: "Lavage basse pression",
    summary:
      "Un lavage doux pour les bardages, le stuc et les clôtures en bois.",
  },
  "solar-panel-cleaning": {
    name: "Nettoyage de panneaux solaires",
    summary:
      "Nous enlevons la poussière, le pollen et les fientes d'oiseaux de vos panneaux.",
  },
  "driveway-and-concrete-cleaning": {
    name: "Nettoyage d'allées et de béton",
    summary:
      "Lavage à pression, taches d'huile et de rouille, et imperméabilisation des allées, trottoirs et terrasses.",
  },
  "yard-care-and-landscaping": {
    name: "Entretien du jardin",
    summary:
      "Tonte de la pelouse, taille, désherbage, paillis neuf et ramassage des feuilles.",
  },
  "artificial-turf-cleaning": {
    name: "Nettoyage de gazon synthétique",
    summary:
      "Nous enlevons les feuilles et les débris, traitons les odeurs d'animaux et brossons le gazon pour le redresser.",
  },
  "bbq-grill-cleaning": {
    name: "Nettoyage de barbecue",
    summary:
      "Nous grattons, dégraissons et frottons les grilles, les brûleurs et l'intérieur du barbecue, puis nous le remontons et l'allumons.",
  },
  "dumpster-area-cleaning": {
    name: "Nettoyage des aires de conteneurs",
    summary:
      "Lavage à pression des conteneurs et de leurs aires, pour les commerces, les copropriétés (HOA) et les immeubles.",
  },
  "holiday-light-installation": {
    name: "Pose d'illuminations de Noël",
    summary:
      "Nous accrochons vos guirlandes le long du toit, puis après les fêtes nous les enlevons et les rangeons.",
  },
  "permanent-lighting-installation": {
    name: "Pose d'éclairage permanent",
    summary:
      "Des LED qui se branchent et restent au bord du toit toute l'année, pour chaque fête et chaque soir.",
  },
  "gate-and-garage-door-repair": {
    name: "Réparation de portails et portes de garage",
    summary:
      "Nous réparons portails, moteurs de portail et portes de garage qui s'affaissent, se coincent ou ne ferment plus.",
  },
  "mailbox-repair-and-replacement": {
    name: "Réparation et remplacement de boîtes aux lettres",
    summary:
      "Nous redressons les poteaux, réparons les portes et les drapeaux cassés, et remplaçons les boîtes usées.",
  },
  "welding-repairs": {
    name: "Réparations par soudure",
    summary:
      "Nous soudons les portails, rambardes, supports et autres pièces en métal cassées de la maison et du jardin.",
  },
  "stump-grinding": {
    name: "Rognage de souches",
    summary:
      "Nous broyons les souches d'arbre sous le niveau du sol pour que vous puissiez planter ou tondre par-dessus.",
  },
  "junk-removal": {
    name: "Débarras",
    summary:
      "Nous chargeons et emportons les vieux meubles, les déchets de jardin et ce qui encombre le garage.",
  },
  handyman: {
    name: "Petits travaux",
    summary:
      "Poubelles, trottoirs, graffitis, mousse sur le toit et autres petits travaux.",
  },
};

/** French headings for the service groups on the services page. */
export const groups: Translation["groups"] = {
  gutters: "Gouttières",
  home: "Nettoyage de la maison",
  concrete: "Allées et béton",
  yard: "Jardin",
  lighting: "Éclairage",
  repairs: "Réparations et débarras",
};
