import { business } from "@config/business";
import type { Translation } from "@/content/i18n";

/**
 * The French About, questions and service areas pages. Jacob's story and
 * promises follow config/business.ts paragraph for paragraph; change both
 * together. Words in {braces} are filled in from config.
 *
 * Draft translation, Dec 9, 2026. Not yet read by a French speaker; see
 * docs/TRANSLATIONS.md.
 */
export const infoPageCopy: Pick<
  Translation["pages"],
  "about" | "faq" | "areas"
> = {
  about: {
    title: "Qui sommes-nous",
    description: `Découvrez ${business.name}, l'entreprise de ${business.founder?.name ?? business.name}\u00a0: nettoyage de gouttières, de vitres et entretien de la maison dans la région de la baie de San Francisco.`,
    heading: `À propos de ${business.name}`,
    answer: `${business.name} est une entreprise locale basée à ${business.baseCity}, en Californie, qui nettoie les gouttières et les vitres et aide pour d'autres travaux de la maison dans toute la région de la baie de San Francisco.${business.founder ? ` Elle a été fondée par ${business.founder.name}, qui fait chaque travail en personne.` : ""}`,
  },
  faq: {
    title: "Questions fréquentes",
    description:
      "Gouttières, vitres et entretien de la maison dans la région de la baie : à quelle fréquence nettoyer, quand réserver, protège-gouttières et plus encore.",
    heading: "Questions sur les gouttières, les vitres et la maison",
    answer:
      "Des réponses claires aux questions que les propriétaires de la région de la baie posent le plus : à quelle fréquence nettoyer les gouttières, les vitres et les panneaux solaires, quand réserver, à quoi servent les protège-gouttières et ce qui arrive si l'on attend.",
  },
  areas: {
    title: "Zones desservies",
    description: `Où travaille ${business.name}\u00a0: tous les comtés de la région de la baie de San Francisco, les comtés voisins et leurs villes.`,
    heading: "Où nous travaillons",
    answer:
      "Nous travaillons dans tous les comtés de la région de la baie de San Francisco et dans les comtés voisins. Trouvez votre comté et votre ville ci-dessous.",
  },
};

export const about: Translation["about"] = {
  storyHeading: "Qui se cache derrière {name} ?",
  story: [
    "Je m'appelle Jacob Reynolds, et j'ai lancé Gutter Guys en 2024 pour offrir aux propriétaires un nettoyage de gouttières, de l'entretien et des réparations à un prix abordable.",
    "Gutter Guys, c'est moi seul : la personne qui vous répond au téléphone est celle qui vient faire le travail.",
    "Gutter Guys est aussi ma façon de rendre quelque chose. Par des dons et des actions caritatives, je veux que l'entreprise soutienne la communauté où elle travaille et aide des personnes qui traversent une période difficile à trouver du travail.",
  ],
  founderTitle: "fondateur et propriétaire",
  valuesHeading: "À quoi pouvez-vous vous attendre ?",
  commitments: [
    {
      title: "Le prix avant de commencer",
      body: "Vous recevez le prix avant le début de tout travail, et c'est vous qui décidez si nous continuons.",
    },
    {
      title: "Des photos à la fin",
      body: "Nous vous envoyons des photos après le travail pour que vous voyiez le résultat.",
    },
    {
      title: "Une plage d'arrivée",
      body: "Nous vous donnons une plage horaire d'arrivée pour la visite, et vous pouvez appeler ou envoyer un texto à tout moment.",
    },
    {
      title: "Nous emportons les déchets",
      body: "Nous emportons les déchets du chantier.",
    },
    {
      title: "Quelque chose d'oublié ? Nous revenons",
      body: "Si nous avons oublié quelque chose, prévenez-nous dans les 30 jours suivant le nettoyage et nous revenons le refaire sans frais supplémentaires.",
    },
  ],
  nameHeading: "De quel {name} s'agit-il ?",
  nameBody:
    "Il s'agit de {name}, l'entreprise de nettoyage de gouttières et d'entretien de la maison basée à {city}, {state}, au {phone}. D'autres entreprises du pays portent des noms semblables ; si vous êtes dans la région de la baie de San Francisco, vous êtes au bon endroit.",
  legalName: "Notre nom commercial enregistré est {legal}.",
};

export const faq: Translation["faq"] = {
  items: {
    "how-often": {
      question:
        "À quelle fréquence faut-il nettoyer les gouttières dans la région de la baie ?",
      answer:
        "Au moins une fois par an pour la plupart des maisons, à la fin de l'automne, une fois les feuilles tombées et avant les grosses tempêtes d'hiver. Les maisons sous des pins, des chênes, des séquoias ou des eucalyptus ont souvent besoin d'un deuxième nettoyage à la fin de l'hiver ou au printemps, et les maisons proches de zones sauvages gagnent à en faire un avant la saison des incendies.",
    },
    "best-time": {
      question:
        "Quel est le meilleur moment pour réserver un nettoyage de gouttières ?",
      answer:
        "À la fin de l'automne, quand la plupart des feuilles sont tombées et avant les plus fortes tempêtes, de décembre à février. L'automne est la période où le plus de gens veulent faire nettoyer leurs gouttières, donc réserver tôt vous laisse plus de dates au choix. Si les arbres près de chez vous perdent leurs feuilles tard, prévoyez le nettoyage une fois que la plupart sont tombées.",
    },
    signs: {
      question: "Comment savoir si mes gouttières sont bouchées ?",
      answer:
        "Regardez si l'eau déborde quand il pleut, si des plantes poussent dans la gouttière, si des sections s'affaissent, si des descentes restent sèches pendant une tempête, s'il y a des taches sur le mur en dessous, ou des flaques et de la terre emportée près des fondations.",
    },
    "if-not-cleaned": {
      question: "Que se passe-t-il si l'on ne nettoie pas les gouttières ?",
      answer:
        "L'eau déborde au lieu d'aller dans les descentes. Pendant un hiver pluvieux, cela peut faire pourrir les planches de rive, abîmer les murs, emporter la terre près des fondations et faire entrer de l'eau sous la maison. Des gouttières lourdes et pleines d'eau peuvent aussi s'affaisser et se détacher de la maison.",
    },
    diy: {
      question: "Est-ce sans danger de nettoyer mes gouttières moi-même ?",
      answer:
        "Sur une maison de plain-pied, avec une échelle stable sur un sol plat et ferme, beaucoup de gens le font. N'utilisez pas l'échelle par temps de pluie ou de vent, ne l'appuyez jamais contre la gouttière et faites appel à quelqu'un pour les maisons à étage, les toits en pente raide et les terrains en pente. Les chutes d'échelle sont une cause fréquente de blessures graves à la maison.",
    },
    "be-home": {
      question: "Dois-je être à la maison ?",
      answer:
        "Non. La plupart des travaux se font dehors : laissez simplement les portails ouverts ou notez le code du portail en réservant. Pour les travaux à l'intérieur, comme les conduits de sèche-linge ou les vitres côté intérieur, dites-nous dans vos notes comment entrer. Nous vous envoyons des photos à la fin.",
    },
    "gutter-guards": {
      question:
        "Avec des protège-gouttières, n'a-t-on plus jamais besoin de nettoyer ?",
      answer:
        "Non. Les protège-gouttières arrêtent la plupart des feuilles, mais les aiguilles fines, le pollen et les granulés du toit s'accumulent dessus ou passent au travers. Les gouttières protégées ont quand même besoin d'une vérification et d'un brossage environ une fois par an, et d'un nettoyage complet quand l'eau ne s'écoule plus bien.",
    },
    "downspout-flushing": {
      question: "Qu'est-ce que le rinçage des descentes ?",
      answer:
        "C'est faire passer de l'eau dans chaque descente pour trouver et enlever les bouchons, qui se forment presque toujours dans les coudes. Une descente bouchée fait déborder même une gouttière propre, c'est pourquoi on la rince souvent juste après avoir nettoyé les gouttières.",
    },
    "window-how-often": {
      question:
        "À quelle fréquence faut-il nettoyer les vitres dans la région de la baie ?",
      answer:
        "Deux fois par an conviennent à la plupart des maisons : au printemps, après les pluies et le pire du pollen, et au début de l'automne, avant les fêtes et les premières tempêtes. Les maisons près de la baie, de rues très passantes, de chantiers ou de grands arbres voudront peut-être nettoyer l'extérieur tous les trois mois. L'intérieur des vitres en a généralement besoin une fois par an.",
    },
    "dryer-vent-signs": {
      question: "Comment savoir si le conduit de mon sèche-linge est bouché ?",
      answer:
        "Le linge met plus de temps à sécher, il sort chaud mais humide, le sèche-linge ou la buanderie chauffe beaucoup, ou des peluches s'accumulent autour de la sortie dehors. Si ça sent le brûlé, arrêtez d'utiliser le sèche-linge jusqu'à ce que le conduit soit vérifié. La plupart des maisons gagnent à faire nettoyer le conduit environ une fois par an.",
    },
    "soft-washing-plants": {
      question: "Le lavage à basse pression abîme-t-il mes plantes ?",
      answer:
        "Les plantes près de la maison sont mouillées avant le lavage et rincées après, pour que la solution de nettoyage ne les imprègne pas. Dites-nous quelles plantes vous inquiètent, comme un potager ou de jeunes arbustes, et nous les couvrons ou travaillons autour.",
    },
    "solar-how-often": {
      question:
        "À quelle fréquence faut-il nettoyer les panneaux solaires dans la région de la baie ?",
      answer:
        "Une ou deux fois par an pour la plupart des maisons : à la fin du printemps, après la saison du pollen, et à la fin de l'été ou au début de l'automne, après la longue saison sèche et avant les pluies. Les maisons près d'autoroutes, de fermes, de chantiers ou de grands arbres peuvent en avoir besoin plus souvent.",
    },
    "driveway-how-often": {
      question:
        "À quelle fréquence faut-il laver l'allée au jet haute pression ?",
      answer:
        "Environ une fois par an pour la plupart des allées de la région de la baie, souvent au printemps, quand la saison des pluies laisse de la mousse et de la saleté. Les endroits ombragés, sous les arbres ou là où les voitures perdent de l'huile peuvent en avoir besoin plus souvent. Appliquer un scellant après le nettoyage aide l'allée à rester propre plus longtemps.",
    },
    "yard-waste": {
      question: "Que deviennent les feuilles et les tailles ?",
      answer:
        "C'est vous qui choisissez. Nous pouvons broyer les feuilles sur la pelouse, tout mettre en sacs pour votre bac à déchets verts ou les emporter. Dites-nous ce que vous préférez en réservant.",
    },
  },
  moreHeading: "Prix, formules et réservations",
  moreBody:
    "Les prix, les frais de déplacement, les formules de visites régulières et la façon de réserver se trouvent sur notre page des prix. La page des questions en anglais contient quelques réponses de plus.",
  pricesLink: "Voir les prix",
  englishLink: "Toutes les questions",
};

export const areas: Translation["areas"] = {
  findHeading: "Dans quels comtés et quelles villes travaillons-nous ?",
  findIntro:
    "Choisissez votre comté ou votre ville. Les pages de chaque comté et de chaque ville sont en anglais.",
  core: "Comtés de la région de la baie",
  nearby: "Comtés voisins",
  notListedHeading: "Vous ne voyez pas votre ville ?",
  notListed:
    "Les villes ci-dessus sont celles qui ont leur propre page, pas les seuls endroits où nous travaillons.",
  radius: "Nous travaillons dans les villes {radius}, comme {cities}.",
  notSure:
    "Vous ne savez pas si nous venons jusque chez vous ? Appelez-nous et nous vous le dirons.",
};

/** The senior, military and first responder discount, on the prices page. */
export const discount: Translation["discount"] = {
  heading:
    "{percent} % de réduction pour les aînés, les militaires et les premiers intervenants",
  who: "Pour les personnes de {age} ans ou plus, les militaires en service actif (y compris la Garde nationale et la Réserve) et les anciens combattants, et les premiers intervenants : policiers, pompiers, techniciens ambulanciers (EMT) et paramédics.",
  how: "Dites-le-nous en demandant un devis ou en réservant, et nous retirons {percent} % d'un travail ponctuel. C'est une réduction par travail : elle ne se cumule pas avec d'autres réductions ou promotions, et vous recevez celle qui vous fait économiser le plus. Les formules de visites régulières ont déjà leurs propres prix plus bas. Nous pouvons vous demander une pièce d'identité lors de la visite.",
};
