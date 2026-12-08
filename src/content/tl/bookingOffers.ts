import type { Translation } from "@/content/i18n";

/**
 * The rest of each job's words on the Tagalog booking form, besides its
 * name and blurb (offers.ts), keyed like config/offers.ts. Prices and times
 * always come from config/offers.ts; {amount} in a hint is filled in from
 * the English hint. Jobs kept off the lists (`quiet`) are booked on the
 * English form.
 *
 * Draft translation, Dec 8, 2026. Not yet read by a Tagalog speaker; see
 * docs/TRANSLATIONS.md.
 */
const sameVisitCans = {
  label: "Paghuhugas ng basurahan, sa parehong pagbisita",
  hint: "Sa halip na {amount} bawat basurahan kung hiwalay.",
  unit: "basurahan",
  units: "basurahan",
};
const windows = { label: "Mga bintana", unit: "bintana", units: "bintana" };
const windowExtras = {
  screens: {
    label: "Hugasan ang mga screen",
    unit: "screen",
    units: "screen",
  },
  "upper-story": {
    label: "Mga bintana sa ikalawang palapag o mas mataas",
    hint: "Kailangan ng mas mataas na hagdan para sa labas ng mataas na salamin.",
    unit: "bintana",
    units: "bintana",
  },
  skylights: { label: "Mga skylight", unit: "skylight", units: "skylight" },
};
const windowPlans = {
  "twice-a-year": "Dalawang beses sa isang taon",
  "every-3-months": "Bawat 3 buwan",
};
const driveway = {
  label: "Laki ng driveway",
  options: {
    "one-car": "Isang kotse ang lapad (mga 300 square feet)",
    "two-car": "Dalawang kotse ang lapad (mga 600 square feet)",
    "three-car": "Tatlong kotse ang lapad o sobrang haba (mga 900 square feet)",
  },
};
const roofline = {
  label: "Haba ng gilid ng bubong",
  unit: "talampakan",
  units: "talampakan",
  hint: "Sukatin sa gilid ng bubong kung saan ilalagay ang ilaw, o bilangin ang hakbang sa lupa sa ilalim nito.",
};
const gatesAndPets =
  "Iwanang bukas ang mga gate sa gilid at ipasok ang mga alagang hayop habang nagtatrabaho kami.";

export const bookingOffers: Translation["bookingOffers"] = {
  "gutter-cleaning": {
    includes:
      "Lahat ng gutter ay nililinis gamit ang kamay, sinusuri ang mga downspout, isinisilid sa bag at inaalis ang dumi, at may litrato pagkatapos.",
    prep: gatesAndPets,
    extras: {
      "downspout-flushing": {
        label: "Pag-flush ng downspout gamit ang tubig",
        hint: "Karamihan ng bahay ay may 4 hanggang 6.",
        unit: "downspout",
        units: "downspout",
      },
      "roof-edge-debris-removal": {
        label: "Pag-alis ng dahon sa gilid ng bubong",
        hint: "Inaalis ang mga dahon at pine needle sa gilid at sa mga lambak ng bubong.",
      },
      "dryer-vent-same-visit": {
        label: "Paglilinis ng dryer vent, sa parehong pagbisita",
        hint: "{amount} na mas mura kaysa kung hiwalay na i-book.",
      },
      "windows-outside-same-visit": {
        label: "Paglilinis ng labas ng bintana, sa parehong pagbisita",
        hint: "Sa halip na {amount} bawat bintana kung hiwalay. Bilangin nang isang beses ang bawat frame.",
        unit: "bintana",
        units: "bintana",
      },
      "downspout-extensions": {
        label: "Downspout extension at splash block",
        hint: "Isang extension at isang splash block sa bawat downspout, kasama na ang mga piyesa.",
        unit: "downspout",
        units: "downspout",
      },
    },
    plans: {
      "twice-a-year": "Dalawang beses sa isang taon, tag-sibol at taglagas",
    },
    bundle: "Package para sa tag-ulan",
  },
  "window-cleaning": {
    includes:
      "Hinuhugasan ang salamin sa loob at labas, pinupunasan ang mga frame at pasamano, at may litrato pagkatapos.",
    prep: "Alisin ang mga gamit sa pasamano ng bintana, ilayo ang mga babasagin sa bintana, at ipasok ang mga alagang hayop. Wala kayo sa bahay? Sabihin lang sa amin kung paano pumasok.",
    measure: windows,
    extras: {
      ...windowExtras,
      tracks: {
        label: "Linisin ang mga track ng bintana",
        hint: "Hinihigop namin ang alikabok at patay na insekto, at pinupunasan ang mga track.",
        unit: "track",
        units: "track",
      },
    },
    plans: windowPlans,
  },
  "window-cleaning-outside": {
    includes:
      "Hinuhugasan ang labas ng salamin, pinupunasan ang mga frame at pasamano, at may litrato pagkatapos.",
    prep: "Iwanang bukas ang mga gate sa gilid, patayin ang sprinkler na tumatama sa bintana, at ipasok ang mga alagang hayop habang nagtatrabaho kami.",
    measure: windows,
    extras: windowExtras,
    plans: windowPlans,
  },
  "dryer-vent-cleaning": {
    includes:
      "Inaalis ang lint sa vent mula sa likod ng dryer hanggang sa pader sa labas, nililinis ang takip sa labas, at sinusuri ang vent kung may yupi o maluwag na bahagi.",
    prep: "Siguraduhing maaabot namin ang dryer at ang labasan sa labas, at alisan ng laman ang dryer. Wala kayo sa bahay? Sabihin lang sa amin kung paano pumasok.",
    measure: { label: "Mga dryer vent", unit: "vent", units: "vent" },
    extras: { "roof-exit": { label: "Sa bubong lumalabas ang vent" } },
    plans: { yearly: "Isang beses sa isang taon" },
  },
  "house-soft-wash": {
    includes:
      "Lahat ng pader sa labas, eaves at trim ay soft wash, at binabanlawan ang mga halaman bago at pagkatapos.",
    prep: "Isara ang mga bintana at pinto, ilayo ang mga gamit sa pader, at patayin ang mga sprinkler.",
    extras: {
      "gutter-faces": { label: "Hugasan ang labas ng mga gutter" },
      "trash-cans-same-visit": sameVisitCans,
    },
  },
  "fence-soft-wash": {
    includes:
      "Nahuhugasan ang kulay-abo at lumang kulay at berdeng lumot sa soft wash, at binabanlawan ang mga halaman bago at pagkatapos.",
    prep: "Ilayo ang mga gamit sa bakod, iwanang bukas ang mga gate, at patayin ang mga sprinkler.",
    measure: {
      label: "Haba ng bakod",
      unit: "talampakan",
      units: "talampakan",
    },
    extras: {
      "both-sides": { label: "Hugasan ang magkabilang panig" },
      "trash-cans-same-visit": sameVisitCans,
    },
  },
  "solar-panel-cleaning": {
    includes:
      "Hinuhugasan ang bawat panel gamit ang malambot na brush at tubig, hindi kailanman pressure washer, at may litrato pagkatapos.",
    prep: gatesAndPets,
    measure: { label: "Mga solar panel", unit: "panel", units: "panel" },
    extras: {
      "second-story": {
        label: "Nasa bubong ng dalawang palapag ang mga panel",
      },
    },
    plans: { "twice-a-year": "Dalawang beses sa isang taon" },
  },
  "driveway-cleaning": {
    includes:
      "Pina-pressure wash at binabanlawan ang semento, at inaalis ang dumi sa mga bitak at dugtungan.",
    prep: "Ilipat ang mga kotse at iba pang gamit mula sa lugar na huhugasan namin.",
    measure: driveway,
    extras: {
      walkway: { label: "Daanan sa harap at mga baitang" },
      patio: {
        label: "Patio o semento sa likod, hanggang mga 300 square feet",
      },
      "oil-stains": {
        label: "Paggamot sa mantsa ng langis",
        hint: "Karamihan ng mantsa ay lumiliwanag nang husto; baka hindi tuluyang matanggal ang mga luma.",
        unit: "mantsa",
        units: "mantsa",
      },
      "trash-cans-same-visit": sameVisitCans,
    },
  },
  "asphalt-sealcoating": {
    includes:
      "Winawalis at binubugahan ng hangin ang driveway, saka pinapahiran ng asphalt sealer, at kamay ang gamit sa mga gilid.",
    prep: "Huwag gamitin ang driveway sa kotse mula sa gabi bago hanggang 48 oras pagkatapos, at patayin ang sprinkler na tumatama sa driveway.",
    measure: driveway,
    extras: {
      "oil-primer": {
        label: "Primer para sa mantsa ng langis",
        hint: "Kung wala ito, hindi kakapit ang sealer sa mantsa ng langis.",
      },
      "crack-filling": {
        label: "Punan ang mga bitak bago mag-seal",
        hint: "Mga bitak na hanggang kalahating pulgada ang lapad, mga 25 talampakan lahat.",
      },
    },
  },
  "concrete-sealing": {
    includes:
      "Isang patong ng malinaw na concrete sealer, para hindi sumipsip ang langis at tubig.",
    prep: "Dapat malinis at tuyo ang semento: mag-book ng paglilinis ng driveway isang araw o higit pa bago nito. Huwag gamitin ang driveway sa kotse nang 24 oras pagkatapos.",
    measure: driveway,
  },
  "dumpster-area-cleaning": {
    includes:
      "Pina-pressure wash ang sahig, pader at gate ng lugar, at ginagamot ang mga mantsa.",
    prep: "Mag-book ng araw pagkatapos mismo ng dating ng basurahan, at sabihin sa amin kung paano pumasok kung may kandado ang lugar.",
    measure: {
      label: "Laki ng lugar",
      options: {
        "one-or-two": "1 o 2 dumpster",
        "three-or-four": "3 o 4 dumpster",
      },
    },
    extras: {
      "wash-out": {
        label: "Hugasan ang mga dumpster, loob at labas",
        hint: "Ginagawa kapag walang laman, pagkatapos mismo ng dating ng basurahan.",
        unit: "dumpster",
        units: "dumpster",
      },
      "heavy-grease": {
        label: "Makapal na mantika, tulad sa likod ng restawran",
        hint: "Dagdag na degreaser sa sahig bago hugasan.",
      },
    },
    plans: { "every-4-weeks": "Bawat 4 na linggo" },
  },
  "lawn-mowing": {
    includes:
      "Paggapas, edging at trimming, at binubugahan ang mga pinutol na damo mula sa bangketa at driveway.",
    prep: "Iwanang bukas ang mga gate sa gilid at alisin ang mga laruan, hose at dumi ng aso sa damuhan.",
    measure: {
      label: "Laki ng damuhan",
      options: {
        small: "Maliit (hanggang mga 2,500 square feet)",
        medium: "Katamtaman (mga 2,500 hanggang 5,000 square feet)",
        large: "Malaki (mga 5,000 hanggang 8,000 square feet)",
      },
    },
    plans: { weekly: "Linggo-linggo", "every-2-weeks": "Bawat 2 linggo" },
  },
  "yard-work": {
    includes:
      "Kung ano ang gusto ninyo sa oras na na-book: dahon, damo, pagpuputol, pagbubuga at paglilinis.",
    prep: "Iwanang bukas ang mga gate sa gilid. Ipakita sa amin ang hindi dapat galawin, tulad ng mga paborito ninyong halaman.",
    measure: { label: "Oras ng trabaho" },
    extras: {
      mulch: {
        label: "Bark mulch, dinala at ikinalat",
        hint: "Ang isang cubic yard ay sakop ang mga 100 square feet, 3 pulgada ang kapal.",
        unit: "cubic yard",
        units: "cubic yard",
      },
      "haul-away": {
        label: "Ilalabas namin ang basura ng bakuran",
        hint: "Libre kung kasya sa berde ninyong basurahan.",
        unit: "truckload",
        units: "truckload",
      },
    },
    plans: {
      "every-2-weeks": "Bawat 2 linggo",
      "every-4-weeks": "Bawat 4 na linggo",
    },
  },
  "artificial-turf-cleaning": {
    includes:
      "Inaalis ang mga dahon at dumi ng alagang hayop, binabanlawan ang turf, ginagamot laban sa amoy ang mga lugar ng alaga, at sinisipilyo pataas ang damo.",
    prep: "Alisin ang mga laruan at muwebles sa turf, iwanang bukas ang mga gate sa gilid, at ipasok ang mga alagang hayop habang nagtatrabaho kami.",
    measure: {
      label: "Laki ng turf",
      unit: "square foot",
      units: "square feet",
      hint: "Haba na beses lapad, sa talampakan. Ang 20 por 20 talampakang bakuran ay 400 square feet.",
    },
    plans: {
      "every-3-months": "Bawat 3 buwan",
      "every-4-weeks": "Bawat 4 na linggo, para sa bakurang may aso",
    },
  },
  "bbq-grill-cleaning": {
    includes:
      "Kinakayod, tinatanggalan ng mantika at kinukuskos ang mga grate, burner, flavorizer bar at loob ng kahon, pinupunasan ang labas, at ibinabalik ang grill at sinisindihan para tingnan ang apoy.",
    prep: "Palamigin ang grill, siguraduhing may gas ang tangke, at itapon ang abo kung uling ang gamit.",
    measure: {
      label: "Laki ng grill",
      options: {
        small: "Maliit: hanggang 3 burner, o bilog na uling na grill",
        medium: "Katamtaman: 4 o 5 burner",
        large: "Malaki: 6 na burner o higit pa, o nakakabit sa outdoor kitchen",
      },
    },
    plans: { "twice-a-year": "Dalawang beses sa isang taon" },
  },
  "trash-can-cleaning": {
    includes:
      "Hinuhugasan ang bawat basurahan sa loob at labas, inaalisan ng amoy, at itinataob para matuyo.",
    prep: "Iwan ang mga walang lamang basurahan kung saan maaabot namin, tulad ng sa gilid ng kalsada pagkatapos ng dating ng trak.",
    measure: { label: "Mga basurahan", unit: "basurahan", units: "basurahan" },
    plans: { "every-4-weeks": "Bawat 4 na linggo" },
  },
  "move-in-special": {
    includes:
      "Nililinis ang mga gutter at sinusuri ang mga downspout, hinuhugasan ang 20 bintana sa loob at labas, nililinis ang isang dryer vent, pina-pressure wash ang driveway na dalawang kotse ang lapad, at hinuhugasan ang 3 basurahan, may litrato pagkatapos.",
    prep: "Iwanang bukas ang mga gate sa gilid, ipasok ang mga alagang hayop, at alisan ng laman ang mga basurahan. Para sa loob ng bintana at dryer vent, papasukin kami o ilagay ang code ng lockbox sa mga tala.",
    extras: {
      "more-windows": {
        label: "Dagdag na bintana, loob at labas",
        hint: "Kasama na ang 20. Bilangin nang isang beses ang bawat frame.",
        unit: "bintana",
        units: "bintana",
      },
      "three-car-driveway": {
        label: "Driveway na tatlong kotse ang lapad sa halip na dalawa",
      },
      "more-cans": {
        label: "Dagdag na basurahan",
        hint: "Kasama na ang 3.",
        unit: "basurahan",
        units: "basurahan",
      },
    },
  },
  "holiday-light-hanging": {
    includes:
      "Sinusubukan ang mga ilaw ninyo, isinasabit sa gilid ng bubong gamit ang plastik na clip (walang pako o staple), ikinakabit sa kuryente at sinusuri.",
    prep: "Iwan ang mga ilaw, extension cord at timer sa tabi ng pinto sa harap, at tingnan kung gumagana ang outlet sa labas. Iwanang bukas ang mga gate sa gilid.",
    measure: roofline,
  },
  "holiday-light-takedown": {
    includes:
      "Tinatanggal ang mga ilaw at clip ninyo, ini-rolyo, iniimpake at iniiwan kung saan ninyo gusto.",
    prep: "Mag-iwan ng kahon o lalagyan para sa mga ilaw, at sabihin sa mga tala kung saan ilalagay.",
    measure: roofline,
  },
};
