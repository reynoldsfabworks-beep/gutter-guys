import type { Translation } from "@/content/i18n";

/**
 * Tagalog words for each service's own page (/tl/services/<slug>): the
 * opening answer and what is and is not included, from the English pages in
 * src/content/services.ts. A service that is turned on must have an entry
 * (tests/languages.test.ts checks).
 *
 * Draft translation, Dec 8, 2026. Not yet read by a Tagalog speaker; see
 * docs/TRANSLATIONS.md.
 */
export const serviceDetails: Translation["serviceDetails"] = {
  "gutter-cleaning": {
    answer:
      "Ang paglilinis ng gutter ay pag-alis ng mga dahon, pine needles, buto at lupa na naiipon sa gutter para dumaloy ang ulan papunta sa downspout. Karamihan ng bahay sa Bay Area ay kailangan ito kahit isang beses sa isang taon, mas mabuti sa huling bahagi ng taglagas bago ang mga bagyo. Ang mga bahay na may malalaking puno ay madalas dalawang beses.",
    includes: [
      "Pag-alis ng dahon, pine needles, buto at lupa sa bawat bahagi ng gutter",
      "Pagtingin kung umaagos ang bawat downspout, at pag-alis ng bara malapit sa itaas",
      "Pagpulot ng mga kalat na nahuhulog habang naglilinis",
      "Pagsabi sa inyo kung may makita kaming maluwag na hanger, tumutulong dugtungan o lumaylay na gutter",
    ],
  },
  "downspout-flushing": {
    answer:
      "Ang pagtanggal ng bara sa downspout ay pag-alis ng nakabara sa loob ng downspout at sa mga liko nito, kung saan sumisiksik ang mga dahon at buto. Kung malinis ang gutter pero umaapaw pa rin kapag malakas ang ulan, kadalasan ay baradong downspout ang dahilan. Pinapadaan namin ang tubig sa bawat downspout para mahanap at maalis ang bara.",
    includes: [
      "Pagpapadaan ng tubig sa bawat downspout para mahanap ang bara",
      "Pag-alis ng bara sa itaas na butas, sa mga liko at sa ibaba",
      "Pagtingin kung malayang lumalabas ang tubig sa ibaba",
      "Pagtatala ng mga downspout na papunta sa tubo sa ilalim ng lupa",
    ],
  },
  "gutter-repair": {
    answer:
      "Ang pagkumpuni ng gutter ay pag-aayos ng mga problemang pumipigil sa gutter na gumana: maluwag o sirang hanger, tumutulong dugtungan at takip sa dulo, lumaylay na bahaging nag-iipon ng tubig, at downspout na humiwalay sa pader. Karamihan ng mga ito ay mas maliit at mas mabilis na trabaho kaysa palitan ang buong gutter.",
    includes: [
      "Muling pagkabit o pagpalit ng maluwag na hanger at bracket",
      "Pagse-seal ng tumutulong dugtungan, sulok at takip sa dulo",
      "Pag-aayos ng hilig ng lumaylay na bahagi para umagos ang tubig sa downspout",
      "Muling pagkabit o pagpalit ng maluwag na downspout, liko at strap",
      "Pagpalit ng maiikling sirang bahagi ng gutter",
    ],
  },
  "gutter-guard-installation": {
    answer:
      "Ang gutter guard ay takip o insert na pumipigil sa mga dahon na pumasok sa gutter pero pinapadaan ang ulan. Puwede nitong bawasan kung gaano kadalas kailangang linisin ang gutter, lalo na sa ilalim ng mga punong malalaki ang dahon. Pero walang guard na hindi na kailangang alagaan: ang pinong pine needles, pollen at buhangin mula sa bubong ay kailangan pa ring linisin paminsan-minsan.",
    includes: [
      "Pagtingin sa inyong mga puno at bubong para magmungkahi ng angkop na uri ng guard",
      "Paglilinis ng gutter bago ikabit ang guard",
      "Pagkabit ng guard sa bawat bahagi ng gutter at sa mga sulok",
      "Pagtingin kung umaagos pa rin ang tubig sa bawat downspout",
    ],
  },
  "roof-edge-debris-removal": {
    answer:
      "Ang paglilinis ng gilid ng bubong ay pag-alis ng mga dahon, pine needles at maliliit na sanga sa ibabang gilid ng bubong, sa mga valley at sa likod ng chimney at skylight, para hindi ito maanod sa gutter sa susunod na ulan. Magaan na paglilinis ito, hindi buong paglilinis ng bubong o paggamot sa lumot.",
    includes: [
      "Paglilinis ng mga valley ng bubong, kung saan nagtatagpo ang dalawang dalisdis",
      "Pag-alis ng mga dahon at pine needles sa likod ng chimney, skylight at vent",
      "Paglilinis ng ibabang bahagi ng bubong sa itaas mismo ng gutter",
      "Pag-alis ng maliliit na nahulog na sanga",
    ],
    excludes: [
      "Pressure washing",
      "Paggamot sa lumot o algae",
      "Pagkumpuni ng bubong o pagpalit ng tile",
    ],
  },
  "window-cleaning": {
    answer:
      "Ang paglilinis ng bintana ay paghuhugas ng salamin, frame at pasamano, sa loob, sa labas o pareho, para maalis ang alikabok, pollen, dumi mula sa kalsada at dumi ng ibon. Sa Bay Area, nag-iipon ng dumi ang mga bintana sa mahabang tag-init, at ang unang ulan ay nag-iiwan ng guhit. Karamihan ng bahay ay nagpapalinis isa o dalawang beses sa isang taon.",
    includes: [
      "Paghuhugas ng salamin ng bawat bintanang bina-book ninyo, sa loob at labas o sa labas lang",
      "Pagpupunas ng frame at pasamano, at pagpapatuyo ng mga gilid para walang matirang mantsa ng patak",
      "Paghuhugas ng screen at pag-vacuum at pagpupunas ng riles, kung idadagdag ninyo",
      "Paglalatag ng tuwalya sa ilalim ng mga bintana sa loob para sa mga patak",
      "Pagsabi sa inyo kung may makita kaming basag na salamin, punit na screen o malabong double pane",
    ],
    excludes: [
      "Mantsa ng matigas na tubig na nakaukit na sa salamin, tilamsik ng pintura at lumang sticker (magtanong sa amin; may ilang kailangan ng espesyal na paggamot)",
      "Hamog o moisture sa pagitan ng dalawang salamin ng double pane, na naaayos lang ng bagong seal o bagong salamin",
      "Mga bintanang hindi namin maaabot nang ligtas, gaya ng ilang salamin sa ibabaw ng matarik na dalisdis",
    ],
  },
  "dryer-vent-cleaning": {
    answer:
      "Ang paglilinis ng dryer vent ay pag-alis ng lint na naiipon sa loob ng tubo sa pagitan ng dryer at ng pader sa labas. Ang baradong vent ay nagpapatagal sa pagpapatuyo ng damit at nag-iipon ng init, at ayon sa U.S. Fire Administration, ang hindi paglilinis nito ang pangunahing sanhi ng sunog sa dryer sa bahay.",
    includes: [
      "Pag-alis ng lint sa tubo ng vent, mula sa likod ng dryer hanggang sa pader sa labas",
      "Paglilinis ng takip ng vent sa labas at pagtingin kung bumubukas at sumasara ang flap nito",
      "Pagtingin sa tubo sa likod ng dryer kung may naipit, nabaluktot o maluwag na bahagi",
      "Pagpulot ng lint at alikabok mula sa trabaho",
    ],
    excludes: [
      "Pagkumpuni ng dryer mismo",
      "Paglipat o muling paggawa ng vent sa pader, sahig o bubong",
    ],
  },
  "soft-washing": {
    answer:
      "Ang soft washing ay paglilinis ng bahay o bakod gamit ang mahinang presyon ng tubig at panlinis, sa halip na malakas na buga ng pressure washer. Inaalis nito ang dumi, amag, algae at ang abuhing kupas na balat sa siding, stucco, pinturang trim at bakod na kahoy, na mas maliit ang panganib na matuklap ang pintura, masira ang kahoy o pumasok ang tubig sa likod ng siding.",
    includes: [
      "Pagbabasa at pagprotekta sa mga halaman malapit sa pader bago magsimula",
      "Paghuhugas ng siding, stucco, trim at eaves sa mahinang presyon",
      "Pagbabanlaw ng dumi, amag, algae at sapot",
      "Para sa bakod na kahoy: pag-alis ng abuhing kupas na balat at lumot",
      "Pagbabanlaw ng mga halaman, daanan at bintana pagkatapos",
    ],
  },
  "solar-panel-cleaning": {
    answer:
      "Ang paglilinis ng solar panel ay maingat na paghuhugas ng alikabok, pollen, dahon at dumi ng ibon sa mga panel sa inyong bubong. Sa mahabang tag-init ng Bay Area, naiipon ang dumi sa pagitan ng mga ulan, at mas kaunti ang kuryenteng nagagawa ng maruming panel. Karamihan ng bahay ay nagpapalinis isa o dalawang beses sa isang taon.",
    includes: [
      "Pagbabanlaw ng maluwag na alikabok at dahon",
      "Paghuhugas ng bawat panel gamit ang malambot na brush at tubig, hindi kailanman pressure washer",
      "Pag-alis ng dahon at kalat sa gilid ng mga panel kung saan namin maaabot",
      "Pagsabi sa inyo kung may makita kaming basag na panel o pugad ng ibon",
    ],
    excludes: [
      "Trabahong elektrikal, sa wiring o sa inverter (tawagan ang nag-install ng inyong solar)",
    ],
  },
  "driveway-and-concrete-cleaning": {
    answer:
      "Ang paglilinis ng driveway at semento ay pressure washing ng dumi, lumot at libag sa driveway, daanan, patio at hagdan, at paggamot sa mga mantsa ng langis, kalawang at gulong. Mukhang mas bago ang malinis na semento at hindi gaanong madulas kapag basa, at ang pag-seal pagkatapos ay tumutulong para hindi gaanong kumapit ang susunod na natapon.",
    includes: [
      "Pressure washing ng driveway, daanan, patio at hagdan",
      "Paggamot sa mga mantsa ng langis, kalawang at gulong",
      "Pag-alis ng lumot at dumi sa mga bitak at dugtungan",
      "Pag-seal ng sementong driveway o sealcoating ng aspalto, kung gusto ninyo",
    ],
    excludes: [
      "Pagkumpuni o pagpalit ng basag na semento",
      "Paglalagay ng bagong semento o aspalto",
    ],
  },
  "yard-care-and-landscaping": {
    answer:
      "Ang pag-aalaga ng bakuran ay ang mga regular na gawaing nagpapanatiling maayos ng bakuran: paggapas ng damo, pagpuputol, pagbubunot ng damo, paglalagay ng bagong mulch, at pag-blower, pagdurog o paghakot ng mga nahulog na dahon. Sa Bay Area, bagay ang paglilinis ng dahon sa taglagas sa paglilinis ng gutter, dahil iisang puno ang pumupuno sa dalawa.",
    includes: [
      "Paggapas ng damo at pag-aayos ng mga gilid",
      "Pagpuputol ng halaman, hedge at mahahabang gilid",
      "Pagbubunot ng damo gamit ang kamay sa mga taniman, daanan at graba",
      "Paglalagay ng bagong mulch sa mga taniman",
      "Pag-blower ng dahon sa damuhan, taniman, patio at driveway",
      "Pagdurog ng dahon sa damuhan, o pagsako at paghakot nito",
    ],
    excludes: [
      "Pag-spray ng weed killer o iba pang pesticide",
      "Pagputol ng puno at pagpuputol ng matataas na puno",
      "Bagong landscape, irigasyon at hardscape",
    ],
  },
  "artificial-turf-cleaning": {
    answer:
      "Ang paglilinis ng artificial turf ay pag-alis ng mga dahon at kalat sa pagitan ng mga hibla, paggamot sa mga lugar na pinupuntahan ng alagang hayop para mawala ang amoy, at pagsusuklay ng mga hibla para tumayo ulit at pantay ang itsura ng turf. Sa init ng tag-araw sa Bay Area, kumakapit ang amoy ng alaga sa turf, kaya mga bakurang may aso ang pinakanangangailangan nito.",
    includes: [
      "Pag-blower ng dahon, pine needles at kalat sa turf",
      "Pagpulot ng dumi ng alagang hayop",
      "Pagbabanlaw ng turf gamit ang tubig",
      "Enzyme treatment sa mga lugar ng alaga para matunaw ang amoy ng ihi",
      "Pagsusuklay ng mga hibla para tumayo ulit",
      "Pagsabi sa inyo kung may makita kaming maluwag na dugtungan, kulang na infill o naiipong tubig",
    ],
    excludes: [
      "Pagkumpuni ng dugtungan, bagong infill o bagong turf (humingi sa amin ng presyo)",
    ],
  },
  "bbq-grill-cleaning": {
    answer:
      "Ang paglilinis ng BBQ grill ay pagbaklas ng grill, pagkayod at pag-alis ng mantika sa grates, burner, flavor bar at loob ng firebox, at muling pagbuo nito. Ang naipong mantika ang sanhi ng biglang pagliyab at hindi pantay na init, kaya mas maayos magluto ang malinis na grill at mas maliit ang tsansang magliyab.",
    includes: [
      "Pagtanggal ng grates, flavor bar o heat plate at grease tray",
      "Pagkayod at pag-alis ng mantika sa grates",
      "Pagbrush sa mga burner at pag-alis ng bara sa mga butas ng gas nito",
      "Pagkayod ng mantika at uling sa loob ng firebox at takip",
      "Pagtapon ng laman at paglilinis ng grease tray o drip pan",
      "Pagpupunas ng labas, mga knob at side shelf",
      "Muling pagbuo at pagsindi nito para tingnan ang apoy",
    ],
    excludes: [
      "Pagkumpuni ng linya ng gas, valve o koneksyon ng gas",
      "Pagpalit ng burner, igniter o grates (sasabihin namin kung ano ang mukhang luma na)",
      "Smoker, pizza oven at iba pang lutuan (humingi sa amin ng presyo)",
    ],
  },
  "dumpster-area-cleaning": {
    answer:
      "Ang paglilinis ng lugar ng dumpster ay pressure washing ng mga dumpster, ng sahig, pader at gate ng kulungan ng basurahan at ng lupa sa paligid, para maalis ang mantika, natapong pagkain, mantsa at ang amoy na umaakit ng langaw at peste. Puwede itong ipagawa ng mga restawran, tindahan, HOA at apartment nang isang beses o nang regular.",
    includes: [
      "Paggamot sa mantsa ng mantika at pagkain sa sahig bago maghugas",
      "Pressure washing ng sahig ng dumpster at ng lupa sa paligid",
      "Paghuhugas ng mga pader at gate ng kulungan ng basurahan",
      "Paghuhugas ng mga dumpster sa loob at labas, pagkatapos mismo ng pagkuha ng basura",
      "Paglilinis ng mga cart at basurahan sa parehong pagbisita, kung gusto ninyo",
    ],
  },
  "holiday-light-installation": {
    answer:
      "Ang pagkabit ng Christmas lights ay pagsasabit ng inyong mga ilaw sa gilid ng bubong gamit ang plastik na clip, pagsubok sa bawat hanay at pag-set ng timer, at pagkatapos ng holidays ay pagtanggal at pag-iimpake para sa susunod na taon. Ang presyo ay ayon sa haba ng gilid ng bubong. Ang pagsabit ay bina-book sa Nobyembre at Disyembre, at ang pagtanggal pagkatapos ng holidays.",
    includes: [
      "Pagsubok sa inyong mga ilaw bago isabit",
      "Pagsasabit sa gilid ng bubong gamit ang plastik na clip, walang pako o staple",
      "Pagsaksak, pag-set ng inyong timer at pagtingin kung umiilaw ang bawat hanay",
      "Pagtanggal pagkatapos ng holidays, nakarolyo at nakaimpake para sa susunod na taon",
      "Bagong ilaw mula sa amin, kung kailangan ninyo, na may presyo mula sa litrato",
    ],
    excludes: [
      "Bagong outlet sa labas, wiring o iba pang trabahong elektrikal",
    ],
  },
  "permanent-lighting-installation": {
    answer:
      "Ang permanenteng ilaw ay hanay ng LED na ilaw sa manipis na track sa ilalim ng eaves o sa gilid ng bubong, na nananatili roon buong taon. Kayo ang pipili ng kulay at disenyo para sa bawat okasyon, araw ng laro o puting ilaw sa gabi. Ang ikinakabit namin ay plug-in na sistema na gumagana sa outlet sa labas na mayroon na kayo.",
    includes: [
      "Pagpaplano kasama ninyo: aling mga gilid ng bahay, at saan ilalagay ang controller",
      "Pagkabit ng track at LED na ilaw sa ilalim ng eaves o sa fascia",
      "Maayos na pagpapadaan ng low-voltage na kable sa trim",
      "Pagsaksak ng sistema sa outlet sa labas na mayroon na kayo",
      "Pag-set up ng controller at pagturo kung paano palitan ang kulay at disenyo",
    ],
    excludes: [
      "Bagong outlet, circuit, hardwiring o iba pang trabaho sa loob ng sistemang elektrikal",
    ],
  },
  "gate-and-garage-door-repair": {
    answer:
      "Ang pagkumpuni ng gate at garage door ay para sa mga karaniwang problema: gate na lumaylay, sumasayad o hindi sumasara ang trangka, gate opener na humihinto, at garage door na sumasabit, umuuga o hindi sumasara nang buo. Gumagawa kami sa lahat ng uri ng gate at opener, na may training mula sa Encon Electronics.",
    includes: [
      "Muling pagsabit ng lumaylay na gate at pag-adjust ng bisagra, trangka at closer",
      "Pag-aayos ng gate na sumasayad, sumasabit o kusang bumubukas",
      "Pagkumpuni at pag-aalaga ng gate opener: arm, sensor, remote at keypad",
      "Garage door na sumasabit, umuuga o maingay: ina-adjust at nilalangisan ang roller, bisagra at track",
      "Pagtingin sa garage door opener, pag-align ng safety sensor at pag-program ng remote",
    ],
    excludes: ["Bagong circuit o outlet para sa opener"],
  },
  "mailbox-repair-and-replacement": {
    answer:
      "Ang pagkumpuni at pagpalit ng mailbox ay para sa nakahilig o bulok na poste, pinto na hindi sumasara, sirang flag at bisagra, at mailbox na sobrang kalawangin o yupi para ayusin. Ang bagong mailbox sa gilid ng kalsada ay inilalagay sa taas at layo mula sa gilid na hinihingi ng Postal Service, para maabot ito ng kartero mula sa sasakyan.",
    includes: [
      "Pagtuwid o muling pagtayo ng nakahilig na poste",
      "Pagpalit ng bulok o sirang poste",
      "Pag-aayos ng pinto, bisagra, kandado at flag",
      "Pagpalit ng lumang mailbox, kasama ang mga mailbox na may kandado",
      "Paglalagay ng bagong mailbox sa gilid ng kalsada sa taas na hinihingi ng Postal Service",
    ],
    excludes: ["Mga kandado ng cluster mailbox na pag-aari ng Postal Service"],
  },
  "welding-repairs": {
    answer:
      "Ang pagkumpuni gamit ang welding ay pag-aayos ng sirang metal sa bahay at bakuran: basag na frame at bisagra ng gate, maluwag na railing, putol na bracket ng bakod, at mga kariton, rack at iba pang gamit sa bakuran. Karamihan ay isa o dalawang weld, saka paggiling at pagtatapos, at madalas mas mura kaysa palitan ang buong piraso. Sapat ang litrato para sa presyo ng karamihan ng trabaho.",
    includes: [
      "Pag-weld ng basag o sirang frame, bisagra at trangka ng gate",
      "Muling pagkabit ng maluwag na railing at hawakan",
      "Pagkumpuni ng panel, poste at bracket ng bakal na bakod",
      "Pagkumpuni ng kariton, rack at iba pang gamit sa bakuran",
      "Paggiling ng weld para kuminis",
    ],
    excludes: [
      "Bakal na sumusuporta sa bahagi ng bahay o deck",
      "Tangke, linya ng gas o anumang naglaman ng gasolina",
    ],
  },
  "stump-grinding": {
    answer:
      "Ang paggiling ng tuod ay pagdurog ng tuod ng puno hanggang ilalim ng lupa gamit ang grinder, para mataniman, magapas o matakpan ang lugar. Mas mabilis at mas madali ito kaysa hukayin ang buong tuod, at hinahayaan nitong kusang mabulok ang malalalim na ugat. Puwedeng ipampuno sa butas ang mga pinagkataman o hahakutin namin.",
    includes: [
      "Paggiling ng tuod hanggang ilalim ng lupa",
      "Paggiling ng mga ugat sa ibabaw malapit sa tuod",
      "Pagkalaykay ng mga pinagkataman sa butas, o paghakot nito",
      "Pag-blower ng pinagkataman sa kalapit na damuhan, taniman at daanan",
      "Pagpapamarka ng mga linya sa ilalim ng lupa sa 811 bago gumiling",
    ],
    excludes: [
      "Pagputol ng nakatayong puno",
      "Pag-alis ng mga ugat na malayo sa tuod",
    ],
  },
  "junk-removal": {
    answer:
      "Ang paghakot ng lumang gamit ay pagkarga at paghakot namin ng mga bagay na ayaw na ninyo, mula sa lumang muwebles hanggang sa kalat sa bakuran at garahe. Ang mga nasa maayos pang kondisyon ay puwedeng i-donate o i-recycle sa halip na itapon, at ang iba ay dinadala sa transfer station. Ang presyo ay ayon sa dami at bigat.",
    includes: [
      "Lumang muwebles, kutson at kahon",
      "Kalat sa bakuran, sanga at lumang bakod",
      "Paglilinis ng garahe, shed at gilid ng bahay",
      "Pagkarga mula saanman sa property, kaya hindi kayo magbubuhat",
      "Pagwawalis sa lugar na pinagtambakan",
    ],
    excludes: [
      "Mapanganib na basura: pintura, solvent, langis ng makina, pesticide, tangke ng propane, baterya at asbestos",
      "Basura ng bahay na kinukuha ng inyong serbisyo ng basura",
    ],
  },
};

export const serviceDetail: Translation["serviceDetail"] = {
  title: "{name} sa Bay Area",
  description: "{name}: {summary}",
  includesHeading: "Ano ang kasama?",
  excludesHeading: "Ano ang hindi kasama?",
  priceHeading: "Magkano?",
  perDownspout: "{price} bawat downspout",
  perHome: "{price} bawat bahay",
  addOnNote: "Idinadagdag sa paglilinis ng gutter, sa parehong pagbisita.",
  englishHeading: "Mas maraming detalye sa English",
  englishBody:
    "Mas marami ang nasa English na pahina ng serbisyong ito: kung paano namin ito ginagawa hakbang-hakbang, at mga sagot sa karaniwang tanong.",
  englishLink: "Tingnan ang English na pahina",
  relatedHeading: "Iba pang serbisyo",
};
