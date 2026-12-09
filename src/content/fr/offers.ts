import type { Translation } from "@/content/i18n";

/**
 * French names and one-line descriptions for the jobs in config/offers.ts,
 * keyed by offer id. Prices always come from config/offers.ts, so they never
 * drift from the English pages. Every offer must have an entry here
 * (tests/languages.test.ts checks).
 *
 * Draft translation, Dec 9, 2026. Not yet read by a French speaker; see
 * docs/TRANSLATIONS.md.
 */
export const offers: Translation["offers"] = {
  "gutter-cleaning": {
    name: "Nettoyage de gouttières",
    blurb:
      "Le prix dépend de la taille de votre maison et du nombre de niveaux.",
  },
  "window-cleaning": {
    name: "Nettoyage de vitres, intérieur et extérieur",
    blurb:
      "Prix par fenêtre, les deux côtés. Comptez chaque cadre une fois ; une porte coulissante compte pour une.",
  },
  "window-cleaning-outside": {
    name: "Nettoyage de vitres, extérieur seulement",
    blurb:
      "Prix par fenêtre, seulement la vitre extérieure. Pratique entre deux nettoyages complets, ou avec un nettoyage de gouttières.",
  },
  "dryer-vent-cleaning": {
    name: "Nettoyage du conduit de sèche-linge",
    blurb: "Un prix fixe par conduit de sèche-linge.",
  },
  "house-soft-wash": {
    name: "Lavage basse pression de la maison",
    blurb:
      "Le prix dépend de la taille de votre maison et du nombre de niveaux.",
  },
  "fence-soft-wash": {
    name: "Lavage basse pression de clôture",
    blurb:
      "Le prix dépend de la longueur de la clôture, en bois ou en vinyle, jusqu'à 6 pieds de haut.",
  },
  "solar-panel-cleaning": {
    name: "Nettoyage de panneaux solaires",
    blurb:
      "Prix par panneau. Comptez-les dans l'application de votre installation solaire ou depuis la rue.",
  },
  "driveway-cleaning": {
    name: "Nettoyage d'allées et de béton",
    blurb:
      "Le prix dépend de la taille de l'allée, plus les trottoirs, les terrasses ou les taches.",
  },
  "asphalt-sealcoating": {
    name: "Scellement d'allées en asphalte",
    blurb:
      "Le prix dépend de la taille de l'allée. Cela se fait par temps sec ; si la pluie arrive, nous changeons le jour.",
  },
  "concrete-sealing": {
    name: "Imperméabilisation d'allées en béton",
    blurb:
      "Le prix dépend de la taille de l'allée. Le béton doit être propre et sec.",
  },
  "dumpster-area-cleaning": {
    name: "Nettoyage des aires de conteneurs",
    blurb:
      "Le prix dépend du nombre de conteneurs que contient l'aire. Pour les aires plus grandes, envoyez des photos pour un prix.",
  },
  "lawn-mowing": {
    name: "Tonte de pelouse",
    blurb:
      "Le prix dépend de la taille de la pelouse. Économisez avec un passage régulier.",
  },
  "yard-work": {
    name: "Travaux de jardin à l'heure",
    blurb:
      "Ramassage des feuilles, désherbage, taille et paillis. Vous choisissez le nombre d'heures.",
  },
  "artificial-turf-cleaning": {
    name: "Nettoyage de gazon synthétique",
    blurb:
      "Le prix dépend de la surface du gazon, traitement contre les odeurs d'animaux compris. Économisez avec un passage régulier.",
  },
  "bbq-grill-cleaning": {
    name: "Nettoyage de barbecue",
    blurb: "Le prix dépend de la taille du barbecue, au gaz ou au charbon.",
  },
  "trash-can-cleaning": {
    name: "Lavage de poubelles",
    blurb:
      "Lavées et désodorisées au bord du trottoir. Réservez pour le jour du ramassage.",
  },
  "dog-waste-cleanup": {
    name: "Ramassage des crottes de chien, une fois",
    blurb:
      "Nous nettoyons tout le jardin une fois. Pratique avant une fête ou un déménagement.",
  },
  "dog-waste-pickup": {
    name: "Forfait de ramassage des crottes de chien",
    blurb: "Nous venons chaque semaine ou toutes les 2 semaines, le même jour.",
  },
  "move-in-special": {
    name: "Offre emménagement",
    blurb:
      "Les gouttières, 20 fenêtres à l'intérieur et à l'extérieur, le conduit de sèche-linge, une allée pour deux voitures et 3 poubelles, en une seule visite. Cela coûte moins cher que de réserver chaque travail séparément.",
  },
  "holiday-light-hanging": {
    name: "Pose des illuminations de Noël",
    blurb:
      "Nous accrochons vos propres guirlandes au bord du toit, avec un prix au pied.",
  },
  "holiday-light-takedown": {
    name: "Dépose des illuminations de Noël",
    blurb: "Après les fêtes, nous enlevons vos guirlandes et les rangeons.",
  },
  "window-screens": {
    name: "Réparation de moustiquaires",
    blurb:
      "Moustiquaires déchirées ou usées avec une toile neuve, et cadres tordus ou perdus refaits.",
  },
  "downspout-extensions": {
    name: "Rallonges de descentes pluviales",
    blurb:
      "Une rallonge et un bloc d'écoulement à chaque descente, pour éloigner la pluie de la maison.",
  },
  "fence-staining": {
    name: "Teinture de clôture",
    blurb:
      "Le prix dépend de la longueur de la clôture, en bois, jusqu'à 6 pieds de haut. Teinture comprise.",
  },
  "deck-staining": {
    name: "Teinture de terrasse en bois",
    blurb:
      "Le prix dépend de la taille de la terrasse, en bois et au niveau du sol. Teinture comprise.",
  },
  "tv-mounting": {
    name: "Fixation de téléviseur",
    blurb:
      "Votre téléviseur accroché au mur, droit et fixé dans les montants. Vous fournissez le support.",
  },
  "handyman-hours": {
    name: "Petits travaux à l'heure",
    blurb:
      "Montage de meubles, ampoules en hauteur, piles des détecteurs de fumée et autres petits travaux. Vous choisissez le nombre d'heures.",
  },
  "trash-can-valet": {
    name: "Sortie et rentrée des poubelles",
    blurb:
      "Nous sortons vos poubelles dans la rue et les rentrons, chaque semaine. Réservez pour la veille du ramassage.",
  },
  "solar-bird-proofing": {
    name: "Protection des panneaux solaires contre les oiseaux",
    blurb:
      "Un grillage autour du bord de vos panneaux pour que les pigeons ne nichent pas dessous.",
  },
};
