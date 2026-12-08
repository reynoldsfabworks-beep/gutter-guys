import type { Translation } from "@/content/i18n";

/**
 * Tagalog names and one-line summaries for the services in
 * config/services.ts, keyed by slug. A service that is turned on must have
 * an entry here (tests/languages.test.ts checks).
 *
 * Draft translation, Dec 8, 2026. Not yet read by a Tagalog speaker; see
 * docs/TRANSLATIONS.md.
 */
export const services: Translation["services"] = {
  "gutter-cleaning": {
    name: "Paglilinis ng gutter",
    summary:
      "Inaalis namin ang mga dahon, pine needles at lupa para dumaloy ang ulan papunta sa downspout.",
  },
  "downspout-flushing": {
    name: "Pagtanggal ng bara sa downspout",
    summary:
      "Hinahanap at inaalis namin ang bumabara sa mga downspout at sa mga liko nito.",
  },
  "gutter-repair": {
    name: "Pagkumpuni ng gutter",
    summary:
      "Inaayos namin ang lumaylay na gutter, mga dugtungang tumutulo at mga maluwag na downspout.",
  },
  "gutter-guard-installation": {
    name: "Pagkabit ng gutter guard",
    summary: "Mga takip na pumipigil sa malalaking dahon na pumasok sa gutter.",
  },
  "roof-edge-debris-removal": {
    name: "Paglilinis ng gilid ng bubong",
    summary:
      "Inaalis namin ang kalat sa gilid at sa mga sulok ng bubong bago ito mahulog sa gutter.",
  },
  "window-cleaning": {
    name: "Paglilinis ng bintana",
    summary:
      "Malinis na salamin, frame at pasamano sa loob at labas, at kung gusto ninyo, pati screen at riles.",
  },
  "dryer-vent-cleaning": {
    name: "Paglilinis ng dryer vent",
    summary:
      "Inaalis namin ang lint sa dryer vent para makahinga nang maayos ang dryer.",
  },
  "soft-washing": {
    name: "Soft washing",
    summary:
      "Banayad na paghuhugas para sa siding, stucco at mga bakod na kahoy.",
  },
  "solar-panel-cleaning": {
    name: "Paglilinis ng solar panel",
    summary:
      "Inaalis namin ang alikabok, pollen at dumi ng ibon sa inyong mga panel.",
  },
  "driveway-and-concrete-cleaning": {
    name: "Paglilinis ng driveway at semento",
    summary:
      "Pressure washing, pag-alis ng mantsa ng langis at kalawang, at sealing ng driveway, bangketa at patio.",
  },
  "yard-care-and-landscaping": {
    name: "Pag-aalaga ng bakuran",
    summary:
      "Paggapas ng damo, pagpuputol ng sanga, pagbubunot ng damo, bagong mulch at paglilinis ng mga dahon.",
  },
  "artificial-turf-cleaning": {
    name: "Paglilinis ng artificial turf",
    summary:
      "Inaalis namin ang mga dahon at kalat, ginagamot ang amoy ng alagang hayop, at sinusuklay ang turf para tumayo ulit.",
  },
  "bbq-grill-cleaning": {
    name: "Paglilinis ng BBQ grill",
    summary:
      "Kinakayod, tinatanggalan ng mantika at kinukuskos ang grates, burner at loob ng grill, saka ibinabalik at sinisindihan.",
  },
  "dumpster-area-cleaning": {
    name: "Paglilinis ng lugar ng dumpster",
    summary:
      "Pressure washing ng mga dumpster at ng lugar nito, para sa mga negosyo, HOA at apartment.",
  },
  "holiday-light-installation": {
    name: "Pagkabit ng Christmas lights",
    summary:
      "Isinasabit namin ang inyong mga ilaw sa gilid ng bubong, at pagkatapos ng holidays ay tinatanggal at itinatabi.",
  },
  "permanent-lighting-installation": {
    name: "Pagkabit ng permanenteng ilaw",
    summary:
      "Mga LED na ilaw na isinasaksak at nananatili sa gilid ng bubong buong taon, para sa bawat okasyon at bawat gabi.",
  },
  "gate-and-garage-door-repair": {
    name: "Pagkumpuni ng gate at garage door",
    summary:
      "Inaayos namin ang mga gate, gate motor at garage door na lumaylay, naiipit o ayaw sumara.",
  },
  "mailbox-repair-and-replacement": {
    name: "Pagkumpuni at pagpalit ng mailbox",
    summary:
      "Itinutuwid namin ang poste, inaayos ang sirang pinto at flag, at pinapalitan ang lumang mailbox.",
  },
  "welding-repairs": {
    name: "Pagkumpuni gamit ang welding",
    summary:
      "Hinihinang namin ang sirang gate, rehas, bracket at iba pang bakal sa bahay at bakuran.",
  },
  "stump-grinding": {
    name: "Paggiling ng tuod",
    summary:
      "Ginigiling namin ang tuod ng puno hanggang ilalim ng lupa para puwede kayong magtanim o maggapas sa ibabaw.",
  },
  "junk-removal": {
    name: "Paghakot ng lumang gamit",
    summary:
      "Hinahakot namin ang lumang muwebles, basura ng bakuran at mga gamit sa garahe.",
  },
  handyman: {
    name: "Iba pang trabaho sa bahay",
    summary:
      "Basurahan, bangketa, graffiti, lumot sa bubong at iba pang trabaho.",
  },
};

/** Tagalog headings for the service groups on the services page. */
export const groups: Translation["groups"] = {
  gutters: "Gutter",
  home: "Paglilinis ng bahay",
  concrete: "Driveway at semento",
  yard: "Bakuran",
  lighting: "Mga ilaw",
  repairs: "Pagkukumpuni at paghakot",
};
