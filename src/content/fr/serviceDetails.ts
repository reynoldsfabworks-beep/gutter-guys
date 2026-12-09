import type { Translation } from "@/content/i18n";

/**
 * French words for each service's own page (/fr/services/<slug>): the
 * opening answer and what is and is not included, from the English pages in
 * src/content/services.ts. A service that is turned on must have an entry
 * (tests/languages.test.ts checks).
 *
 * Draft translation, Dec 9, 2026. Not yet read by a French speaker; see
 * docs/TRANSLATIONS.md.
 */
export const serviceDetails: Translation["serviceDetails"] = {
  "gutter-cleaning": {
    answer:
      "Nettoyer les gouttières, c'est enlever les feuilles, les aiguilles de pin, les graines et la terre qui s'y accumulent, pour que la pluie s'écoule vers les descentes. La plupart des maisons de la région de la baie en ont besoin au moins une fois par an, idéalement à la fin de l'automne, avant les tempêtes. Les maisons entourées de grands arbres, souvent deux fois.",
    includes: [
      "Enlever les feuilles, les aiguilles de pin, les graines et la terre de chaque section de gouttière",
      "Vérifier que chaque descente s'écoule, et déboucher ce qui se trouve près de l'entrée",
      "Ramasser ce qui tombe au sol pendant le travail",
      "Vous prévenir si nous voyons des supports desserrés, des joints qui fuient ou des sections qui pendent",
    ],
  },
  "downspout-flushing": {
    answer:
      "Déboucher les descentes pluviales, c'est enlever ce qui les bouche à l'intérieur et dans les coudes, où se coincent les feuilles et les graines. Si vos gouttières sont propres mais débordent quand même sous la pluie, la cause est souvent une descente bouchée. Nous faisons passer de l'eau dans chaque descente pour trouver le bouchon et l'enlever.",
    includes: [
      "Faire passer de l'eau dans chaque descente pour trouver ce qui la bouche",
      "Déboucher l'entrée du haut, les coudes et la sortie du bas",
      "Vérifier que l'eau sort bien en bas",
      "Noter les descentes qui se vident dans des tuyaux enterrés",
    ],
  },
  "gutter-repair": {
    answer:
      "Réparer les gouttières, c'est corriger ce qui les empêche de fonctionner : supports desserrés ou cassés, joints et embouts qui fuient, sections affaissées qui retiennent l'eau et descentes qui se sont détachées du mur. Ce sont presque toujours des réparations plus petites et plus rapides que de remplacer toutes les gouttières.",
    includes: [
      "Refixer ou remplacer les supports et les crochets desserrés",
      "Rendre étanches les joints, les angles et les embouts qui fuient",
      "Corriger la pente des sections affaissées pour que l'eau aille vers la descente",
      "Refixer ou remplacer les descentes, les coudes et les colliers desserrés",
      "Remplacer de courtes sections de gouttière abîmées",
    ],
  },
  "gutter-guard-installation": {
    answer:
      "Les protège-gouttières sont des couvercles ou des grilles qui laissent passer la pluie mais pas les feuilles. Ils peuvent espacer les nettoyages, surtout sous des arbres à grandes feuilles. Mais aucun protège-gouttière ne supprime l'entretien : les fines aiguilles, le pollen et les granulés du toit doivent quand même être enlevés de temps en temps.",
    includes: [
      "Regarder vos arbres et votre toit pour recommander le type de protection",
      "Nettoyer les gouttières avant de poser les protections",
      "Poser les protections sur chaque section et dans les angles",
      "Vérifier que l'eau arrive toujours à chaque descente",
    ],
  },
  "roof-edge-debris-removal": {
    answer:
      "Nettoyer le bord du toit, c'est enlever les feuilles, les aiguilles et les brindilles du bas du toit, des noues et des recoins derrière les cheminées et les puits de lumière, pour que la prochaine pluie ne les emporte pas dans les gouttières. C'est un nettoyage léger, pas un nettoyage complet du toit ni un traitement contre la mousse.",
    includes: [
      "Enlever ce qui s'accumule dans les noues, là où deux pans du toit se rejoignent",
      "Enlever les feuilles et les aiguilles derrière les cheminées, les puits de lumière et les aérations",
      "Nettoyer les derniers pieds du toit, juste au-dessus de la gouttière",
      "Enlever les brindilles tombées",
    ],
    excludes: [
      "Lavage à pression",
      "Traitement contre la mousse ou les algues",
      "Réparations du toit ou remplacement de bardeaux",
    ],
  },
  "window-cleaning": {
    answer:
      "Nettoyer les vitres, c'est laver le verre, les cadres et les rebords, à l'intérieur, à l'extérieur ou les deux, pour enlever la poussière, le pollen, le film de la circulation et les fientes d'oiseaux. Dans la région de la baie, les vitres se salissent pendant la saison sèche et les premières pluies laissent des traînées. La plupart des maisons le font une ou deux fois par an.",
    includes: [
      "Laver le verre de chaque fenêtre réservée, intérieur et extérieur ou extérieur seulement",
      "Essuyer les cadres et les rebords, et sécher les bords pour éviter les traces de gouttes",
      "Moustiquaires lavées et rails aspirés et essuyés, si vous les ajoutez",
      "Serviettes au sol sous les fenêtres intérieures pour les gouttes",
      "Vous prévenir si nous voyons des vitres cassées, des moustiquaires déchirées ou du double vitrage embué",
    ],
    excludes: [
      "Taches de calcaire incrustées dans le verre, peinture projetée et vieux autocollants (demandez-nous ; certains demandent un traitement spécial)",
      "Buée ou humidité entre les deux vitres d'un double vitrage, qui ne se règle qu'avec un nouveau joint ou une nouvelle vitre",
      "Fenêtres que nous ne pouvons pas atteindre en sécurité, comme certaines au-dessus de pentes raides",
    ],
  },
  "dryer-vent-cleaning": {
    answer:
      "Nettoyer le conduit de sèche-linge, c'est enlever les peluches qui s'accumulent dans le conduit, entre le sèche-linge et le mur extérieur. Un conduit bouché fait sécher le linge plus lentement et fait monter la chaleur. Selon l'U.S. Fire Administration, le manque de nettoyage est la première cause des incendies de sèche-linge dans les maisons.",
    includes: [
      "Enlever les peluches du conduit, de l'arrière du sèche-linge jusqu'au mur extérieur",
      "Nettoyer la grille extérieure et vérifier que son clapet s'ouvre et se ferme",
      "Vérifier le conduit derrière le sèche-linge : parties écrasées, pliées ou déboîtées",
      "Ramasser les peluches et la poussière du travail",
    ],
    excludes: [
      "Réparations du sèche-linge",
      "Déplacer ou refaire un conduit à travers les murs, les planchers ou le toit",
    ],
  },
  "soft-washing": {
    answer:
      "Le lavage basse pression nettoie une maison ou une clôture avec peu de pression d'eau et une solution nettoyante, plutôt qu'avec un jet puissant. Il enlève la saleté, les moisissures, les algues et le voile gris de l'usure sur les bardages, le stuc, les boiseries peintes et les clôtures en bois, avec moins de risque d'écailler la peinture, de marquer le bois ou de faire passer de l'eau derrière le bardage.",
    includes: [
      "Mouiller et protéger les plantes près des murs avant de commencer",
      "Laver à basse pression le bardage, le stuc, les boiseries et les avant-toits",
      "Rincer la saleté, les moisissures, les algues et les toiles d'araignée",
      "Sur les clôtures en bois : enlever le voile gris et le vert",
      "Rincer les plantes, les allées et les fenêtres à la fin",
    ],
  },
  "solar-panel-cleaning": {
    answer:
      "Nettoyer les panneaux solaires, c'est laver avec soin la poussière, le pollen, les feuilles et les fientes d'oiseaux des panneaux de votre toit. La longue saison sèche de la région de la baie laisse la saleté s'accumuler entre les pluies, et des panneaux sales produisent moins d'énergie. La plupart des maisons le font une ou deux fois par an.",
    includes: [
      "Rincer la poussière et les feuilles libres",
      "Laver chaque panneau avec une brosse douce et de l'eau, jamais avec un nettoyeur haute pression",
      "Enlever les feuilles et les débris au bord des panneaux, là où nous pouvons les atteindre",
      "Vous prévenir si nous voyons des panneaux cassés ou des nids d'oiseaux",
    ],
    excludes: [
      "Travaux électriques, de câblage ou sur l'onduleur (appelez votre installateur solaire)",
    ],
  },
  "driveway-and-concrete-cleaning": {
    answer:
      "Nettoyer les allées et le béton, c'est laver à pression la saleté, la mousse et la crasse des allées, des chemins, des terrasses et des marches, et traiter les taches d'huile, de rouille et de pneus. Une surface propre paraît plus neuve et glisse moins quand elle est mouillée, et l'imperméabiliser ensuite aide à ce que la prochaine tache marque moins.",
    includes: [
      "Laver à pression les allées, les chemins, les terrasses et les marches",
      "Traiter les taches d'huile, de rouille et de pneus",
      "Enlever la mousse et la crasse des fissures et des joints",
      "Imperméabiliser une allée en béton ou en asphalte, si vous le souhaitez",
    ],
    excludes: [
      "Réparer ou remplacer du béton fissuré",
      "Couler du béton ou de l'asphalte neuf",
    ],
  },
  "yard-care-and-landscaping": {
    answer:
      "L'entretien du jardin couvre les travaux réguliers qui le gardent net : tondre la pelouse, tailler, désherber, mettre du paillis neuf et souffler, broyer ou emporter les feuilles tombées. Dans la région de la baie, un ramassage des feuilles à l'automne va bien avec un nettoyage de gouttières, parce que ce sont les mêmes arbres qui remplissent les deux.",
    includes: [
      "Tondre la pelouse et faire les bordures",
      "Tailler les arbustes, les haies et les bordures qui ont poussé",
      "Désherber à la main les massifs, les allées et le gravier",
      "Mettre du paillis neuf dans les massifs",
      "Souffler les feuilles de la pelouse, des massifs, des terrasses et des allées",
      "Broyer les feuilles sur la pelouse, ou les mettre en sacs et les emporter",
    ],
    excludes: [
      "Pulvériser des désherbants ou d'autres pesticides",
      "Abattre des arbres ou élaguer de grands arbres",
      "Nouveaux aménagements, arrosage et travaux de pierre ou de béton",
    ],
  },
  "artificial-turf-cleaning": {
    answer:
      "Nettoyer un gazon synthétique, c'est enlever les feuilles et les débris d'entre les fibres, traiter les endroits où vont les animaux pour qu'ils ne sentent plus, et brosser les fibres pour qu'elles se redressent et que le gazon paraisse de nouveau uniforme. La chaleur de l'été dans la région de la baie fait que l'odeur des animaux reste, donc les jardins avec des chiens en ont plus besoin.",
    includes: [
      "Souffler les feuilles, les aiguilles et les débris du gazon",
      "Ramasser les déjections des animaux",
      "Rincer le gazon à l'eau",
      "Un traitement aux enzymes sur les zones des animaux pour éliminer l'odeur d'urine",
      "Brosser les fibres pour les redresser",
      "Vous prévenir si nous voyons des joints décollés, un manque de remplissage ou des flaques",
    ],
    excludes: [
      "Réparer les joints, ajouter du remplissage ou poser du gazon neuf (demandez-nous un prix)",
    ],
  },
  "bbq-grill-cleaning": {
    answer:
      "Nettoyer un barbecue, c'est le démonter, gratter et dégraisser les grilles, les brûleurs, les barres et l'intérieur de la cuve, puis le remonter. La graisse accumulée provoque les flambées et une chaleur inégale, donc un barbecue propre cuit mieux et risque moins de prendre feu.",
    includes: [
      "Sortir les grilles, les barres ou plaques de chaleur et le bac à graisse",
      "Gratter et dégraisser les grilles",
      "Brosser les brûleurs et déboucher leurs trous de gaz",
      "Gratter la graisse et le carbone de la cuve et du couvercle",
      "Vider et nettoyer le bac à graisse",
      "Essuyer l'extérieur, les boutons et les tablettes",
      "Le remonter et l'allumer pour vérifier la flamme",
    ],
    excludes: [
      "Réparations des conduites de gaz, des vannes ou du raccord de gaz",
      "Remplacer les brûleurs, les allumeurs ou les grilles (nous vous disons ce qui paraît usé)",
      "Fumoirs, fours à pizza et autres appareils (demandez-nous un prix)",
    ],
  },
  "dumpster-area-cleaning": {
    answer:
      "Nettoyer une aire de conteneurs, c'est laver à pression les conteneurs, le sol, les murs et les portes du local à poubelles et le sol autour, pour enlever la graisse, la nourriture renversée, les taches et l'odeur qui attire les mouches et les nuisibles. Les restaurants, les commerces, les associations de propriétaires et les immeubles peuvent le demander une fois ou régulièrement.",
    includes: [
      "Traiter les taches de graisse et de nourriture au sol avant de laver",
      "Laver à pression le sol des conteneurs et le sol autour",
      "Laver les murs et les portes du local à poubelles",
      "Laver les conteneurs à l'intérieur et à l'extérieur, juste après le passage du camion",
      "Nettoyer les chariots et les poubelles pendant la même visite, si vous le souhaitez",
    ],
  },
  "holiday-light-installation": {
    answer:
      "Poser des illuminations de Noël, c'est accrocher vos guirlandes le long du toit avec des clips en plastique, tester chaque rangée et régler la minuterie, puis après les fêtes les décrocher et les ranger pour l'année suivante. Le prix dépend de la longueur du toit. La pose se fait en novembre et en décembre, la dépose après les fêtes.",
    includes: [
      "Tester vos guirlandes avant de les accrocher",
      "Les accrocher le long du toit avec des clips en plastique, sans clous ni agrafes",
      "Les brancher, régler votre minuterie et vérifier que chaque rangée s'allume",
      "Les décrocher après les fêtes, enroulées et rangées pour l'année suivante",
      "Guirlandes neuves fournies par nous, si vous en avez besoin, avec un prix sur photos",
    ],
    excludes: [
      "Nouvelles prises extérieures, câblage ou autres travaux électriques",
    ],
  },
  "permanent-lighting-installation": {
    answer:
      "L'éclairage permanent, c'est une rangée de LED sur un rail fin sous les avant-toits ou le long du toit, qui reste en place toute l'année. Vous choisissez les couleurs et les motifs pour chaque fête, les soirs de match ou une lumière blanche le soir. Nous posons des systèmes qui se branchent sur une prise extérieure existante.",
    includes: [
      "Prévoir avec vous quels côtés de la maison reçoivent l'éclairage et où va le boîtier de commande",
      "Monter le rail et les LED sous les avant-toits ou sur la bordure",
      "Faire passer proprement le câble basse tension le long de la bordure",
      "Brancher le système sur une prise extérieure existante",
      "Régler la commande et vous montrer comment changer les couleurs et les motifs",
    ],
    excludes: [
      "Nouvelles prises, circuits ou raccordements, ou autres travaux dans l'installation électrique",
    ],
  },
  "gate-and-garage-door-repair": {
    answer:
      "La réparation de portails et de portes de garage couvre les problèmes de tous les jours : portails affaissés, qui frottent ou qui ne se verrouillent pas, motorisations de portail qui s'arrêtent, et portes de garage qui coincent, tremblent ou ne ferment pas complètement. Nous travaillons sur des portails et des motorisations de toutes sortes, avec une formation d'Encon Electronics.",
    includes: [
      "Rependre les portails affaissés et régler les charnières, les loquets et les fermetures",
      "Réparer les portails qui frottent, coincent ou s'ouvrent tout seuls",
      "Réparation et entretien des motorisations de portail : bras, capteurs, télécommandes et claviers",
      "Portes de garage qui coincent, tremblent ou font du bruit : galets, charnières et rails réglés et graissés",
      "Contrôle de la motorisation de la porte de garage, alignement des capteurs de sécurité et programmation des télécommandes",
    ],
    excludes: [
      "Nouveaux circuits ou nouvelles prises électriques pour une motorisation",
    ],
  },
  "mailbox-repair-and-replacement": {
    answer:
      "La réparation et le remplacement de boîtes aux lettres couvrent les poteaux penchés ou pourris, les portes qui ne ferment pas, les drapeaux et les charnières cassés, et les boîtes trop rouillées ou cabossées pour être réparées. Une nouvelle boîte en bord de rue est posée à la hauteur et à la distance du trottoir demandées par le Service postal, pour que le facteur l'atteigne depuis son véhicule.",
    includes: [
      "Redresser ou refixer les poteaux penchés",
      "Remplacer les poteaux pourris ou cassés",
      "Réparer les portes, les charnières, les loquets et les drapeaux",
      "Remplacer les boîtes usées, y compris les boîtes à clé",
      "Poser les nouvelles boîtes en bord de rue à la hauteur demandée par le Service postal",
    ],
    excludes: [
      "Les serrures des boîtes collectives qui appartiennent au Service postal",
    ],
  },
  "welding-repairs": {
    answer:
      "Les réparations par soudure remettent en état le métal cassé de la maison et du jardin : cadres et charnières de portail fissurés, rambardes desserrées, supports de clôture cassés, et brouettes, étagères et autres équipements du jardin. C'est presque toujours une ou deux soudures puis un meulage, et cela coûte souvent moins que de remplacer toute la pièce. Avec des photos, nous pouvons donner un prix pour la plupart des travaux.",
    includes: [
      "Souder les cadres, les charnières et les loquets de portail fissurés ou cassés",
      "Refixer les rambardes et les mains courantes desserrées",
      "Réparer les panneaux, les poteaux et les supports de clôtures en métal",
      "Réparer les brouettes, les étagères et autres équipements du jardin",
      "Meuler les soudures pour qu'elles soient lisses",
    ],
    excludes: [
      "L'acier qui soutient une partie d'une maison ou d'une terrasse",
      "Les réservoirs, les conduites de gaz ou tout ce qui a contenu du carburant",
    ],
  },
  "stump-grinding": {
    answer:
      "Rogner une souche, c'est la broyer avec une machine jusque sous le niveau du sol, pour que l'endroit puisse être planté, tondu ou recouvert. C'est plus rapide et moins de travail que d'arracher toute la souche, et cela laisse les racines profondes se décomposer d'elles-mêmes. Les copeaux peuvent remplir le trou, ou nous les emportons.",
    includes: [
      "Broyer la souche jusque sous le niveau du sol",
      "Broyer les racines de surface près de la souche",
      "Ratisser les copeaux dans le trou, ou les emporter",
      "Souffler les copeaux de la pelouse, des massifs et des allées voisins",
      "Faire marquer les réseaux enterrés en appelant le 811 avant de broyer",
    ],
    excludes: [
      "Abattre des arbres encore debout",
      "Enlever des racines loin de la souche",
    ],
  },
  "junk-removal": {
    answer:
      "Le débarras, c'est charger ce dont vous ne voulez plus, des vieux meubles aux branches en passant par ce qui encombre le garage, et l'emporter. Ce qui est en bon état peut être donné ou recyclé plutôt que jeté, et le reste va dans un centre de transfert. Le prix dépend de la quantité et du poids.",
    includes: [
      "Vieux meubles, matelas et cartons",
      "Branches, déchets de jardin et vieilles clôtures",
      "Vider les garages, les remises et les côtés de la maison",
      "Charger depuis n'importe où sur la propriété, pour que vous ne portiez rien",
      "Balayer l'endroit où se trouvait le tas",
    ],
    excludes: [
      "Les déchets dangereux : peinture, solvants, huile de moteur, pesticides, bouteilles de propane, batteries et amiante",
      "Les ordures ménagères ramassées par votre service de collecte",
    ],
  },
};

export const serviceDetail: Translation["serviceDetail"] = {
  title: "{name} dans la région de la baie",
  description: "{name} : {summary}",
  includesHeading: "Qu'est-ce qui est compris ?",
  excludesHeading: "Qu'est-ce qui n'est pas compris ?",
  priceHeading: "Combien ça coûte ?",
  perDownspout: "{price} par descente",
  perHome: "{price} par maison",
  addOnNote: "S'ajoute à un nettoyage de gouttières, pendant la même visite.",
  englishHeading: "Plus de détails en anglais",
  englishBody:
    "La page en anglais de ce service en dit plus : comment nous travaillons étape par étape, et les réponses aux questions fréquentes.",
  englishLink: "Voir la page en anglais",
  relatedHeading: "Autres services",
};
