import type { Translation } from "@/content/i18n";

/**
 * Tagalog names and one-line descriptions for the jobs in config/offers.ts,
 * keyed by offer id. Prices always come from config/offers.ts. Every offer
 * must have an entry here (tests/languages.test.ts checks).
 *
 * Draft translation, Dec 8, 2026. Not yet read by a Tagalog speaker; see
 * docs/TRANSLATIONS.md.
 */
export const offers: Translation["offers"] = {
  "gutter-cleaning": {
    name: "Paglilinis ng gutter",
    blurb: "Depende ang presyo sa laki ng bahay at sa dami ng palapag.",
  },
  "window-cleaning": {
    name: "Paglilinis ng bintana, loob at labas",
    blurb:
      "Presyo bawat bintana, magkabilang panig. Bilangin nang isang beses ang bawat frame; isa ang sliding door.",
  },
  "window-cleaning-outside": {
    name: "Paglilinis ng bintana, labas lang",
    blurb:
      "Presyo bawat bintana, salamin sa labas lang. Maganda sa pagitan ng buong paglilinis, o kasabay ng paglilinis ng gutter.",
  },
  "dryer-vent-cleaning": {
    name: "Paglilinis ng dryer vent",
    blurb: "Isang takdang presyo bawat dryer vent.",
  },
  "house-soft-wash": {
    name: "Soft wash ng bahay",
    blurb: "Depende ang presyo sa laki ng bahay at sa dami ng palapag.",
  },
  "fence-soft-wash": {
    name: "Soft wash ng bakod",
    blurb:
      "Depende ang presyo sa haba ng bakod, kahoy o vinyl, hanggang 6 na talampakan ang taas.",
  },
  "solar-panel-cleaning": {
    name: "Paglilinis ng solar panel",
    blurb:
      "Presyo bawat panel. Bilangin sa app ng inyong solar system o mula sa kalye.",
  },
  "driveway-cleaning": {
    name: "Paglilinis ng driveway at semento",
    blurb:
      "Depende ang presyo sa laki ng driveway, dagdag ang bangketa, patio o mantsa.",
  },
  "asphalt-sealcoating": {
    name: "Sealcoating ng aspaltong driveway",
    blurb:
      "Depende ang presyo sa laki ng driveway. Ginagawa sa tuyong araw; kung uulan, ililipat namin ang araw.",
  },
  "concrete-sealing": {
    name: "Sealing ng sementong driveway",
    blurb:
      "Depende ang presyo sa laki ng driveway. Dapat malinis at tuyo ang semento.",
  },
  "dumpster-area-cleaning": {
    name: "Paglilinis ng lugar ng dumpster",
    blurb:
      "Depende ang presyo sa kung ilang dumpster ang kasya sa lugar. Para sa mas malaking lugar, magpadala ng litrato para sa presyo.",
  },
  "lawn-mowing": {
    name: "Paggapas ng damo",
    blurb:
      "Depende ang presyo sa laki ng damuhan. Mas makakatipid sa regular na iskedyul.",
  },
  "yard-work": {
    name: "Trabaho sa bakuran, bawat oras",
    blurb:
      "Paglilinis ng dahon, pagbubunot ng damo, pagpuputol ng sanga at mulch. Kayo ang pipili ng oras.",
  },
  "artificial-turf-cleaning": {
    name: "Paglilinis ng artificial turf",
    blurb:
      "Depende ang presyo sa laki ng turf, kasama na ang pag-alis ng amoy ng alagang hayop. Mas makakatipid sa regular na iskedyul.",
  },
  "bbq-grill-cleaning": {
    name: "Paglilinis ng BBQ grill",
    blurb: "Depende ang presyo sa laki ng grill, gas man o uling.",
  },
  "trash-can-cleaning": {
    name: "Paghuhugas ng basurahan",
    blurb:
      "Hinuhugasan at inaalisan ng amoy sa tabi ng kalye. I-book sa araw ng pagkolekta ng basura.",
  },
  "dog-waste-cleanup": {
    name: "Paglilinis ng dumi ng aso, isang beses",
    blurb:
      "Lilinisin namin ang buong bakuran nang isang beses. Maganda bago ang party o paglipat.",
  },
  "dog-waste-pickup": {
    name: "Plano sa pagpulot ng dumi ng aso",
    blurb: "Pupunta kami bawat linggo o bawat 2 linggo, sa parehong araw.",
  },
  "move-in-special": {
    name: "Move-in special",
    blurb:
      "Gutter, 20 bintana loob at labas, ang dryer vent, isang driveway na pandalawang kotse at 3 basurahan, sa iisang pagbisita. Mas mura kaysa i-book ang bawat trabaho nang hiwalay.",
  },
  "holiday-light-hanging": {
    name: "Pagsabit ng Christmas lights",
    blurb:
      "Isinasabit namin ang sarili ninyong mga ilaw sa gilid ng bubong, presyo bawat talampakan.",
  },
  "holiday-light-takedown": {
    name: "Pagtanggal ng Christmas lights",
    blurb: "Pagkatapos ng holidays, tatanggalin at itatabi namin ang mga ilaw.",
  },
  "window-screens": {
    name: "Pagkumpuni ng window screen",
    blurb:
      "Bagong screen para sa sira o lumang screen, at bagong frame para sa baluktot o nawawala.",
  },
  "downspout-extensions": {
    name: "Extension ng downspout",
    blurb:
      "Isang extension at isang splash block sa bawat downspout, para ilayo ang ulan sa bahay.",
  },
  "fence-staining": {
    name: "Pag-stain ng bakod",
    blurb:
      "Depende ang presyo sa haba ng bakod, kahoy, hanggang 6 na talampakan ang taas. Kasama ang stain.",
  },
  "deck-staining": {
    name: "Pag-stain ng deck",
    blurb:
      "Depende ang presyo sa laki ng deck, kahoy at kapantay ng lupa. Kasama ang stain.",
  },
  "tv-mounting": {
    name: "Pagkabit ng TV",
    blurb:
      "Ikakabit ang TV ninyo sa pader, tuwid at nakakapit sa stud. Kayo ang magbibigay ng mount.",
  },
  "handyman-hours": {
    name: "Tulong sa bahay, bawat oras",
    blurb:
      "Pag-assemble ng muwebles, mataas na bumbilya, baterya ng smoke alarm at iba pang maliliit na trabaho. Kayo ang pipili ng oras.",
  },
  "trash-can-valet": {
    name: "Paglabas at pagpasok ng basurahan",
    blurb:
      "Inilalabas namin ang basurahan sa kalye at ibinabalik, bawat linggo. I-book sa araw bago ang pagkolekta ng basura.",
  },
  "solar-bird-proofing": {
    name: "Proteksyon ng solar panel laban sa ibon",
    blurb:
      "Mesh sa paligid ng gilid ng mga panel para hindi pugaran ng kalapati ang ilalim.",
  },
};
