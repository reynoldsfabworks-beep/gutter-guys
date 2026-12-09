import type { Translation } from "@/content/i18n";

/**
 * The rest of each job's words on the French booking form, besides its name
 * and blurb (offers.ts), keyed like config/offers.ts. Prices and times
 * always come from config/offers.ts; {amount} in a hint is filled in from
 * the English hint. Jobs kept off the lists (`quiet`) are booked on the
 * English form.
 *
 * Draft translation, Dec 9, 2026. Not yet read by a French speaker; see
 * docs/TRANSLATIONS.md.
 */
const sameVisitCans = {
  label: "Lavage de poubelles, pendant la même visite",
  hint: "Au lieu de {amount} par poubelle séparément.",
  unit: "poubelle",
  units: "poubelles",
};
const windows = { label: "Fenêtres", unit: "fenêtre", units: "fenêtres" };
const windowExtras = {
  screens: {
    label: "Laver les moustiquaires",
    unit: "moustiquaire",
    units: "moustiquaires",
  },
  "upper-story": {
    label: "Fenêtres du deuxième niveau ou plus haut",
    hint: "Les vitres extérieures en hauteur demandent une plus grande échelle.",
    unit: "fenêtre",
    units: "fenêtres",
  },
  skylights: {
    label: "Puits de lumière",
    unit: "puits de lumière",
    units: "puits de lumière",
  },
};
const windowPlans = {
  "twice-a-year": "Deux fois par an",
  "every-3-months": "Tous les 3 mois",
};
const driveway = {
  label: "Taille de l'allée",
  options: {
    "one-car": "Largeur d'une voiture (environ 300 pieds carrés)",
    "two-car": "Largeur de deux voitures (environ 600 pieds carrés)",
    "three-car":
      "Largeur de trois voitures ou très longue (environ 900 pieds carrés)",
  },
};
const roofline = {
  label: "Longueur du bord du toit",
  unit: "pied",
  units: "pieds",
  hint: "Mesurez le long du bord du toit où vont les guirlandes, ou comptez vos pas au sol en dessous.",
};
const gatesAndPets =
  "Laissez les portillons latéraux ouverts et gardez vos animaux à l'intérieur pendant que nous travaillons.";

export const bookingOffers: Translation["bookingOffers"] = {
  "gutter-cleaning": {
    includes:
      "Toutes les gouttières nettoyées à la main, les descentes vérifiées, les débris mis en sacs et emportés, et des photos à la fin.",
    prep: gatesAndPets,
    extras: {
      "downspout-flushing": {
        label: "Rinçage des descentes pluviales",
        hint: "La plupart des maisons en ont de 4 à 6.",
        unit: "descente",
        units: "descentes",
      },
      "roof-edge-debris-removal": {
        label: "Nettoyage du bord du toit",
        hint: "Feuilles et aiguilles enlevées du bord du toit et des noues.",
      },
      "dryer-vent-same-visit": {
        label: "Nettoyage du conduit de sèche-linge, pendant la même visite",
        hint: "{amount} de moins que de le réserver séparément.",
      },
      "windows-outside-same-visit": {
        label: "Nettoyage des vitres à l'extérieur, pendant la même visite",
        hint: "Au lieu de {amount} par fenêtre séparément. Comptez chaque cadre une fois.",
        unit: "fenêtre",
        units: "fenêtres",
      },
      "downspout-extensions": {
        label: "Rallonges de descentes et blocs d'écoulement",
        hint: "Une rallonge et un bloc d'écoulement à chaque descente, pièces comprises.",
        unit: "descente",
        units: "descentes",
      },
    },
    plans: { "twice-a-year": "Deux fois par an, au printemps et à l'automne" },
    bundle: "Forfait saison des pluies",
  },
  "window-cleaning": {
    includes:
      "Les vitres lavées à l'intérieur et à l'extérieur, les cadres et les rebords essuyés, et des photos à la fin.",
    prep: "Dégagez les rebords des fenêtres, éloignez les objets fragiles des fenêtres et gardez vos animaux à l'intérieur. Vous ne serez pas là ? Dites-nous simplement comment entrer.",
    measure: windows,
    extras: {
      ...windowExtras,
      tracks: {
        label: "Nettoyer les rails des fenêtres",
        hint: "Nous aspirons la terre et les insectes morts et essuyons les rails.",
        unit: "rail",
        units: "rails",
      },
    },
    plans: windowPlans,
  },
  "window-cleaning-outside": {
    includes:
      "Les vitres extérieures lavées, les cadres et les rebords essuyés, et des photos à la fin.",
    prep: "Laissez les portillons latéraux ouverts, coupez les arroseurs qui mouillent les fenêtres et gardez vos animaux à l'intérieur pendant que nous travaillons.",
    measure: windows,
    extras: windowExtras,
    plans: windowPlans,
  },
  "dryer-vent-cleaning": {
    includes:
      "Les peluches enlevées du conduit, de l'arrière du sèche-linge jusqu'au mur extérieur, la grille extérieure nettoyée, et le conduit vérifié : parties écrasées ou déboîtées.",
    prep: "Assurez-vous que nous pouvons accéder au sèche-linge et à la sortie extérieure, et laissez le sèche-linge vide. Vous ne serez pas là ? Dites-nous simplement comment entrer.",
    measure: {
      label: "Conduits de sèche-linge",
      unit: "conduit",
      units: "conduits",
    },
    extras: { "roof-exit": { label: "Le conduit sort par le toit" } },
    plans: { yearly: "Une fois par an" },
  },
  "house-soft-wash": {
    includes:
      "Tous les murs extérieurs, les avant-toits et les boiseries lavés à basse pression, et les plantes rincées avant et après.",
    prep: "Fermez les fenêtres et les portes, éloignez les objets des murs et coupez les arroseurs.",
    extras: {
      "gutter-faces": { label: "Laver la face avant des gouttières" },
      "trash-cans-same-visit": sameVisitCans,
    },
  },
  "fence-soft-wash": {
    includes:
      "Le voile gris de l'usure et la mousse verte lavés à basse pression, et les plantes rincées avant et après.",
    prep: "Éloignez les objets de la clôture, laissez les portillons ouverts et coupez les arroseurs.",
    measure: { label: "Longueur de la clôture", unit: "pied", units: "pieds" },
    extras: {
      "both-sides": { label: "Laver les deux côtés" },
      "trash-cans-same-visit": sameVisitCans,
    },
  },
  "solar-panel-cleaning": {
    includes:
      "Chaque panneau lavé avec une brosse douce et de l'eau, jamais au nettoyeur haute pression, et des photos à la fin.",
    prep: gatesAndPets,
    measure: { label: "Panneaux solaires", unit: "panneau", units: "panneaux" },
    extras: {
      "second-story": {
        label: "Les panneaux sont sur un toit à deux niveaux",
      },
    },
    plans: { "twice-a-year": "Deux fois par an" },
  },
  "driveway-cleaning": {
    includes:
      "Le béton lavé à pression et rincé, avec la saleté enlevée des fissures et des joints.",
    prep: "Déplacez les voitures et tout le reste des zones à laver.",
    measure: driveway,
    extras: {
      walkway: { label: "Allée d'entrée et marches" },
      patio: {
        label:
          "Terrasse ou dalle à l'arrière, jusqu'à environ 300 pieds carrés",
      },
      "oil-stains": {
        label: "Traitement des taches d'huile",
        hint: "La plupart des taches s'éclaircissent beaucoup ; les très anciennes peuvent ne pas partir complètement.",
        unit: "tache",
        units: "taches",
      },
      "trash-cans-same-visit": sameVisitCans,
    },
  },
  "asphalt-sealcoating": {
    includes:
      "L'allée balayée et soufflée, puis une couche de scellant pour asphalte, avec les bords faits à la main.",
    prep: "Ne roulez pas sur l'allée de la veille au soir jusqu'à 48 heures après, et coupez les arroseurs qui mouillent l'allée.",
    measure: driveway,
    extras: {
      "oil-primer": {
        label: "Apprêt pour les taches d'huile",
        hint: "Sans lui, le scellant n'adhère pas aux taches d'huile.",
      },
      "crack-filling": {
        label: "Remplir les fissures avant de sceller",
        hint: "Fissures jusqu'à un demi-pouce de large, environ 25 pieds au total.",
      },
    },
  },
  "concrete-sealing": {
    includes:
      "Une couche d'imperméabilisant transparent pour béton, pour que l'huile et l'eau ne pénètrent pas.",
    prep: "Le béton doit être propre et sec : réservez un nettoyage de l'allée au moins un jour avant. Ne roulez pas sur l'allée pendant 24 heures après.",
    measure: driveway,
  },
  "dumpster-area-cleaning": {
    includes:
      "Le sol, les murs et les grilles de l'aire lavés à pression, et les taches traitées.",
    prep: "Réservez un jour juste après le passage du camion des ordures, et dites-nous comment entrer dans l'aire si elle est fermée à clé.",
    measure: {
      label: "Taille de l'aire",
      options: {
        "one-or-two": "1 ou 2 conteneurs",
        "three-or-four": "3 ou 4 conteneurs",
      },
    },
    extras: {
      "wash-out": {
        label: "Laver les conteneurs, à l'intérieur et à l'extérieur",
        hint: "Se fait quand ils sont vides, juste après le passage du camion des ordures.",
        unit: "conteneur",
        units: "conteneurs",
      },
      "heavy-grease": {
        label: "Beaucoup de graisse, comme derrière un restaurant",
        hint: "Un dégraissant en plus sur le sol avant de laver.",
      },
    },
    plans: { "every-4-weeks": "Toutes les 4 semaines" },
  },
  "lawn-mowing": {
    includes:
      "Tonte, bordures et finitions, et l'herbe coupée soufflée des trottoirs et de l'allée.",
    prep: "Laissez les portillons latéraux ouverts et enlevez les jouets, les tuyaux et les crottes de chien de la pelouse.",
    measure: {
      label: "Taille de la pelouse",
      options: {
        small: "Petite (jusqu'à environ 2 500 pieds carrés)",
        medium: "Moyenne (d'environ 2 500 à 5 000 pieds carrés)",
        large: "Grande (d'environ 5 000 à 8 000 pieds carrés)",
      },
    },
    plans: {
      weekly: "Chaque semaine",
      "every-2-weeks": "Toutes les 2 semaines",
    },
  },
  "yard-work": {
    includes:
      "Ce que vous voulez dans le temps réservé : feuilles, mauvaises herbes, taille, soufflage et nettoyage.",
    prep: "Laissez les portillons latéraux ouverts. Montrez-nous ce qu'il ne faut pas toucher, comme vos plantes préférées.",
    measure: { label: "Heures de travail" },
    extras: {
      mulch: {
        label: "Paillis d'écorce, livré et étalé",
        hint: "Un yard cube couvre environ 100 pieds carrés, sur 3 pouces d'épaisseur.",
        unit: "yard cube",
        units: "yards cubes",
      },
      "haul-away": {
        label: "Emporter les déchets de jardin",
        hint: "Gratuit si cela tient dans votre bac vert.",
        unit: "chargement de camionnette",
        units: "chargements de camionnette",
      },
    },
    plans: {
      "every-2-weeks": "Toutes les 2 semaines",
      "every-4-weeks": "Toutes les 4 semaines",
    },
  },
  "artificial-turf-cleaning": {
    includes:
      "Les feuilles et les déjections enlevées, le gazon rincé, les zones des animaux traitées contre les odeurs et les fibres brossées pour les redresser.",
    prep: "Enlevez les jouets et les meubles du gazon, laissez les portillons latéraux ouverts et gardez vos animaux à l'intérieur pendant que nous travaillons.",
    measure: {
      label: "Surface du gazon",
      unit: "pied carré",
      units: "pieds carrés",
      hint: "Longueur fois largeur, en pieds. Une cour de 20 pieds sur 20 fait 400 pieds carrés.",
    },
    plans: {
      "every-3-months": "Tous les 3 mois",
      "every-4-weeks": "Toutes les 4 semaines, pour les cours avec des chiens",
    },
  },
  "bbq-grill-cleaning": {
    includes:
      "Les grilles, les brûleurs, les barres de saveur et l'intérieur de la cuve grattés, dégraissés et frottés, l'extérieur essuyé, et le barbecue remonté et allumé pour vérifier la flamme.",
    prep: "Laissez refroidir le barbecue, vérifiez que la bouteille a du gaz et videz les cendres si c'est un barbecue au charbon.",
    measure: {
      label: "Taille du barbecue",
      options: {
        small: "Petit : jusqu'à 3 brûleurs, ou un barbecue rond au charbon",
        medium: "Moyen : 4 ou 5 brûleurs",
        large:
          "Grand : 6 brûleurs ou plus, ou encastré dans une cuisine extérieure",
      },
    },
    plans: { "twice-a-year": "Deux fois par an" },
  },
  "trash-can-cleaning": {
    includes:
      "Chaque poubelle lavée à l'intérieur et à l'extérieur, désodorisée et retournée pour sécher.",
    prep: "Laissez les poubelles vides là où nous pouvons les atteindre, par exemple au bord du trottoir après le passage du camion.",
    measure: { label: "Poubelles", unit: "poubelle", units: "poubelles" },
    plans: { "every-4-weeks": "Toutes les 4 semaines" },
  },
  "move-in-special": {
    includes:
      "Les gouttières nettoyées et les descentes vérifiées, 20 fenêtres lavées à l'intérieur et à l'extérieur, un conduit de sèche-linge nettoyé, une allée pour deux voitures lavée à pression et 3 poubelles lavées, avec des photos à la fin.",
    prep: "Laissez les portillons latéraux ouverts, gardez vos animaux à l'intérieur et laissez les poubelles vides. Pour les vitres côté intérieur et le conduit de sèche-linge, laissez-nous entrer ou mettez le code d'une boîte à clés dans les notes.",
    extras: {
      "more-windows": {
        label: "Plus de fenêtres, intérieur et extérieur",
        hint: "20 comprises. Comptez chaque cadre une fois.",
        unit: "fenêtre",
        units: "fenêtres",
      },
      "three-car-driveway": {
        label: "Allée pour trois voitures au lieu de deux",
      },
      "more-cans": {
        label: "Plus de poubelles",
        hint: "3 comprises.",
        unit: "poubelle",
        units: "poubelles",
      },
    },
  },
  "holiday-light-hanging": {
    includes:
      "Vos guirlandes testées, accrochées le long du toit avec des clips en plastique (sans clous ni agrafes), branchées et vérifiées.",
    prep: "Laissez vos guirlandes, rallonges et minuterie près de la porte d'entrée, et vérifiez qu'une prise extérieure fonctionne. Laissez les portillons latéraux ouverts.",
    measure: roofline,
  },
  "holiday-light-takedown": {
    includes:
      "Vos guirlandes et clips enlevés, enroulés, emballés et laissés où vous le dites.",
    prep: "Laissez une boîte ou un bac pour les guirlandes, et dites dans les notes où les laisser.",
    measure: roofline,
  },
};
