import { business } from "@config/business";
import type { Translation } from "@/content/i18n";

/**
 * The Tagalog About, questions and service areas pages. Jacob's story and
 * promises follow config/business.ts paragraph for paragraph; change both
 * together. Words in {braces} are filled in from config.
 *
 * Draft translation, Dec 8, 2026. Not yet read by a Tagalog speaker; see
 * docs/TRANSLATIONS.md.
 */
export const infoPageCopy: Pick<
  Translation["pages"],
  "about" | "faq" | "areas"
> = {
  about: {
    title: "Tungkol sa amin",
    description: `Kilalanin ang ${business.name} at si ${business.founder?.name ?? business.name}: paglilinis ng gutter, bintana at pag-aalaga ng bahay sa Bay Area.`,
    heading: `Tungkol sa ${business.name}`,
    answer: `Ang ${business.name} ay isang lokal na negosyo na nakabase sa ${business.baseCity}, California, na naglilinis ng gutter at bintana at tumutulong sa iba pang trabaho sa bahay sa buong San Francisco Bay Area.${business.founder ? ` Itinayo ito ni ${business.founder.name}, na siya mismong gumagawa ng bawat trabaho.` : ""}`,
  },
  faq: {
    title: "Mga tanong",
    description:
      "Mga sagot tungkol sa gutter, bintana at pag-aalaga ng bahay sa Bay Area: gaano kadalas maglinis, kailan mag-book, gutter guard at iba pa.",
    heading: "Mga tanong tungkol sa gutter, bintana at bahay",
    answer:
      "Diretsong sagot sa mga pinakamadalas itanong ng mga may-bahay sa Bay Area: gaano kadalas linisin ang gutter, bintana at solar panel, kailan mag-book, ano ang kaya at hindi kaya ng gutter guard, at ano ang mangyayari kung maghihintay kayo.",
  },
  areas: {
    title: "Mga lugar na pinagtatrabahuhan",
    description: `Kung saan nagtatrabaho ang ${business.name}: bawat county sa San Francisco Bay Area, mga kalapit na county at ang mga lungsod nito.`,
    heading: "Kung saan kami nagtatrabaho",
    answer:
      "Nagtatrabaho kami sa bawat county ng San Francisco Bay Area at sa mga kalapit na county. Hanapin ang inyong county at lungsod sa ibaba.",
  },
};

export const about: Translation["about"] = {
  storyHeading: "Sino ang nasa likod ng {name}?",
  story: [
    "Ako si Jacob Reynolds, at sinimulan ko ang Gutter Guys noong 2024 para magbigay sa mga may-bahay ng abot-kayang paglilinis ng gutter at abot-kayang maintenance at pagkukumpuni ng bahay.",
    "Ako lang ang Gutter Guys, kaya ang taong kausap ninyo sa telepono ay siya ring darating at gagawa ng trabaho.",
    "Ang Gutter Guys din ang paraan ko ng pagbabalik sa komunidad. Sa pamamagitan ng mga donasyon at kawanggawa, gusto kong suportahan ng negosyo ang komunidad na pinagtatrabahuhan nito, at tulungan ang mga taong dumaraan sa hirap na makahanap ng trabaho.",
  ],
  founderTitle: "nagtatag at may-ari",
  valuesHeading: "Ano ang maaasahan ninyo sa amin?",
  commitments: [
    {
      title: "Presyo bago magsimula",
      body: "Makukuha ninyo ang presyo bago magsimula ang anumang trabaho, at kayo ang magpapasya kung itutuloy.",
    },
    {
      title: "Mga litrato pagkatapos",
      body: "Padadalhan namin kayo ng mga litrato pagkatapos ng trabaho para makita ninyo ang ginawa.",
    },
    {
      title: "Oras ng pagdating",
      body: "Bibigyan namin kayo ng oras ng pagdating para sa pagbisita, at puwede kayong tumawag o mag-text anumang oras.",
    },
    {
      title: "Dadalhin namin ang kalat",
      body: "Dadalhin namin ang kalat mula sa trabaho.",
    },
    {
      title: "May nakaligtaan? Babalik kami",
      body: "Kung may nakaligtaan kami, sabihin sa amin sa loob ng 30 araw mula sa paglilinis at babalikan namin ito nang walang dagdag na bayad.",
    },
  ],
  nameHeading: "Aling {name} ito?",
  nameBody:
    "Ito ang {name}, ang negosyo ng paglilinis ng gutter at pag-aalaga ng bahay na nakabase sa {city}, {state}, sa numerong {phone}. May ibang kumpanya sa bansa na may kaparehong pangalan; kung nasa San Francisco Bay Area kayo, tama ang lugar ninyo.",
  legalName: "Ang rehistradong pangalan ng aming negosyo ay {legal}.",
};

export const faq: Translation["faq"] = {
  items: {
    "how-often": {
      question: "Gaano kadalas dapat linisin ang gutter sa Bay Area?",
      answer:
        "Kahit isang beses sa isang taon para sa karamihan ng bahay, sa huling bahagi ng taglagas pagkalaglag ng mga dahon at bago ang malalaking bagyo ng taglamig. Ang mga bahay na nasa ilalim ng pine, oak, redwood o eucalyptus ay madalas mangailangan ng ikalawang paglilinis sa huling bahagi ng taglamig o sa tagsibol, at ang mga bahay na malapit sa gubat ay makikinabang sa isa pa bago ang panahon ng sunog.",
    },
    "best-time": {
      question:
        "Kailan ang pinakamagandang oras para mag-book ng paglilinis ng gutter?",
      answer:
        "Sa huling bahagi ng taglagas, kapag nalaglag na ang karamihan ng dahon at bago ang pinakamalalakas na bagyo mula Disyembre hanggang Pebrero. Taglagas ang panahon na pinakamaraming gustong magpalinis ng gutter, kaya mas marami kayong mapipiling petsa kung maaga kayong mag-book. Kung huli malaglag ang dahon ng mga puno malapit sa inyo, mag-iskedyul pagkatapos malaglag ang karamihan.",
    },
    signs: {
      question: "Paano ko malalaman kung barado ang gutter ko?",
      answer:
        "Tingnan kung umaapaw ang tubig sa gilid kapag umuulan, may tumutubong halaman sa gutter, may lumulubog na bahagi, may downspout na tuyo pa rin sa gitna ng bagyo, may mantsa sa pader sa ibaba, o may tubig na naiipon o lupang naaanod sa tabi ng pundasyon.",
    },
    "if-not-cleaned": {
      question: "Ano ang mangyayari kung hindi nalinis ang gutter?",
      answer:
        "Umaapaw ang tubig sa gilid sa halip na dumaloy sa mga downspout. Sa isang maulang taglamig, puwede nitong mabulok ang fascia board, masira ang pader, maanod ang lupa sa tabi ng pundasyon at makapasok ang tubig sa ilalim ng bahay. Ang mabibigat na gutter na puno ng tubig ay puwede ring lumubog at humiwalay sa bahay.",
    },
    diy: {
      question: "Ligtas bang linisin ko mismo ang gutter ko?",
      answer:
        "Sa isang palapag na bahay, gamit ang matibay na hagdan sa matigas at pantay na lupa, maraming tao ang gumagawa nito. Iwasan ang hagdan kapag umuulan o mahangin, huwag kailanman isandal ang hagdan sa gutter, at magpatulong para sa dalawang palapag na bahay, matarik na bubong at lote sa dalisdis. Ang pagkahulog sa hagdan ay karaniwang sanhi ng malubhang pinsala sa bahay.",
    },
    "be-home": {
      question: "Kailangan ko bang nasa bahay?",
      answer:
        "Hindi. Karamihan ng trabaho ay sa labas, kaya iwanan lang na bukas ang gate o ilagay ang gate code sa notes kapag nag-book kayo. Para sa trabaho sa loob, tulad ng dryer vent o loob ng bintana, sabihin sa notes kung paano kami makakapasok. Padadalhan namin kayo ng mga litrato pagkatapos.",
    },
    "gutter-guards": {
      question:
        "Kapag may gutter guard, hindi na ba kailangang linisin ang gutter?",
      answer:
        "Hindi. Hinaharangan ng gutter guard ang karamihan ng dahon, pero naiipon pa rin sa ibabaw o lumulusot ang pinong dahon ng pine, pollen at buhangin mula sa bubong. Kailangan pa rin ng gutter na may guard ang pagsusuri at pagwawalis mga isang beses sa isang taon, at buong paglilinis kapag hindi na maayos ang daloy ng tubig.",
    },
    "downspout-flushing": {
      question: "Ano ang downspout flushing?",
      answer:
        "Ito ay pagpapadaloy ng tubig sa bawat downspout para hanapin at alisin ang bara, na kadalasang nabubuo sa mga siko kung saan bumabaluktot ang tubo. Ang baradong downspout ay nagpapaapaw kahit sa malinis na gutter, kaya madalas itong ginagawa kasunod ng paglilinis ng gutter.",
    },
    "window-how-often": {
      question: "Gaano kadalas dapat linisin ang bintana sa Bay Area?",
      answer:
        "Dalawang beses sa isang taon ay sapat sa karamihan ng bahay: sa tagsibol, kapag tapos na ang ulan at ang pinakamalalang pollen, at sa simula ng taglagas, bago ang mga pista at ang mga unang bagyo. Ang mga bahay na malapit sa bay, mataong kalsada, construction o malalaking puno ay maaaring magpalinis ng labas tuwing tatlong buwan. Ang salamin sa loob ay kadalasang isang beses sa isang taon.",
    },
    "dryer-vent-signs": {
      question: "Paano ko malalaman kung barado ang dryer vent ko?",
      answer:
        "Mas matagal matuyo ang mga labada, lumalabas ang damit na mainit pero mamasa-masa, sobrang init ng dryer o ng laundry room, o may naiipong lint sa paligid ng vent sa labas. Kapag may amoy na nasusunog, itigil ang paggamit ng dryer hanggang masuri ang vent. Karamihan ng bahay ay dapat magpalinis ng vent mga isang beses sa isang taon.",
    },
    "soft-washing-plants": {
      question: "Masisira ba ng soft washing ang mga halaman ko?",
      answer:
        "Binabasa muna ang mga halaman malapit sa bahay bago maglinis at binabanlawan pagkatapos, para hindi sila tumagos ng panlinis. Sabihin sa amin ang mga halamang inaalala ninyo, tulad ng taniman ng gulay o batang palumpong, at tatakpan namin ang mga ito o iiwasan.",
    },
    "solar-how-often": {
      question: "Gaano kadalas dapat linisin ang solar panel sa Bay Area?",
      answer:
        "Isa o dalawang beses sa isang taon para sa karamihan ng bahay: sa huling bahagi ng tagsibol pagkatapos ng panahon ng pollen, at sa huling bahagi ng tag-init o simula ng taglagas pagkatapos ng mahabang tag-araw, bago ang ulan. Ang mga bahay na malapit sa freeway, bukid, construction o malalaking puno ay maaaring mangailangan nito nang mas madalas.",
    },
    "driveway-how-often": {
      question: "Gaano kadalas dapat i-pressure wash ang driveway?",
      answer:
        "Mga isang beses sa isang taon para sa karamihan ng driveway sa Bay Area, madalas sa tagsibol kapag nag-iwan ng lumot at dumi ang tag-ulan. Ang mga lilim, mga lugar sa ilalim ng puno at mga bahaging tinutuluan ng langis ng kotse ay maaaring mangailangan nito nang mas madalas. Ang pag-seal pagkatapos maglinis ay tumutulong para mas matagal itong manatiling malinis.",
    },
    "yard-waste": {
      question: "Ano ang mangyayari sa mga dahon at pinutol na sanga?",
      answer:
        "Kayo ang bahala. Puwede naming durugin ang dahon sa damuhan, ilagay ang lahat sa supot para sa inyong green waste cart, o dalhin ito palayo. Sabihin sa amin ang gusto ninyo kapag nag-book kayo.",
    },
  },
  moreHeading: "Mga presyo, plano at pag-book",
  moreBody:
    "Nasa aming pahina ng presyo ang mga presyo, bayad sa layo, mga paulit-ulit na plano at kung paano mag-book. May ilan pang sagot sa pahina ng mga tanong sa English.",
  pricesLink: "Tingnan ang mga presyo",
  englishLink: "Lahat ng tanong",
};

export const areas: Translation["areas"] = {
  findHeading: "Saang mga county at lungsod kami nagtatrabaho?",
  findIntro:
    "Piliin ang inyong county o lungsod. Nasa English ang mga pahina ng bawat county at lungsod.",
  core: "Mga county sa Bay Area",
  nearby: "Mga kalapit na county",
  notListedHeading: "Hindi ninyo makita ang lungsod ninyo?",
  notListed:
    "Ang mga lungsod sa itaas ay ang may sariling pahina, hindi lang ang mga lugar na pinagtatrabahuhan namin.",
  radius:
    "Nagtatrabaho kami sa mga lungsod na nasa {radius}, tulad ng {cities}.",
  notSure:
    "Hindi sigurado kung abot namin kayo? Tawagan kami at sasabihin namin sa inyo.",
};

/** The senior, military and first responder discount, on the prices page. */
export const discount: Translation["discount"] = {
  heading:
    "{percent}% diskwento para sa mga senior, militar at first responder",
  who: "Para sa mga senior na {age} taong gulang pataas, aktibong militar (kasama ang Guard at Reserve) at mga beterano, at mga first responder: pulis, bumbero, EMT at paramedic.",
  how: "Sabihin sa amin kapag humingi ka ng quote o nag-book, at babawasan namin ng {percent}% ang isang beses na trabaho. Isang diskwento lang bawat trabaho: hindi ito isinasabay sa ibang diskwento o promo, at makukuha mo ang mas nakakatipid. May sarili nang mas mababang presyo ang mga paulit-ulit na plano. Maaari naming hingin na makita ang ID sa pagbisita.",
};
