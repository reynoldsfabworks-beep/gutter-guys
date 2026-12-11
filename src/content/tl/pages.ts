import { business } from "@config/business";
import type { Translation } from "@/content/i18n";
import { infoPageCopy } from "./infoPages";

/**
 * Text for the Tagalog pages, in /tl. Prices, the phone number and the email
 * come from config, never typed here. Words in {braces} are filled in from
 * config; keep them as they are.
 *
 * Draft translation, Dec 8, 2026. Not yet read by a Tagalog speaker; see
 * docs/TRANSLATIONS.md.
 */
export const pages: Translation["pages"] = {
  ...infoPageCopy,
  home: {
    title: `${business.name}: paglilinis ng gutter sa Bay Area`,
    description:
      "Paglilinis ng gutter, bintana, driveway at iba pa para sa mga bahay sa San Francisco Bay Area. Tingnan ang presyo at mag-book online.",
    heading: "paglilinis ng gutter at pag-aalaga ng bahay sa Bay Area",
    answer:
      "Naglilinis kami ng gutter, bintana, solar panel at driveway, at gumagawa ng iba pang trabaho sa bahay sa buong San Francisco Bay Area. Nasa website ang mga presyo bago kayo mag-book.",
  },
  services: {
    title: "Mga serbisyo",
    description:
      "Lahat ng ginagawa namin: gutter, bintana, dryer vent, paghuhugas, bakuran, ilaw, pagkukumpuni at paghakot ng lumang gamit sa Bay Area.",
    heading: "Ang aming mga serbisyo",
    answer:
      "Nagsisimula kami sa gutter at inaalagaan din ang ibang bahagi ng bahay: bintana, solar panel, driveway, bakuran, Christmas lights at maliliit na pagkukumpuni. May presyo ang bawat trabaho sa pahina ng mga presyo.",
  },
  pricing: {
    title: "Mga presyo",
    description:
      "Mga presyo ng paglilinis ng gutter, bintana, solar panel, driveway at iba pa sa Bay Area. Tingnan ang presyo bago mag-book.",
    heading: "Mga presyo",
    answer:
      "Ito ang aming mga presyo. Ang paglilinis ng gutter ay depende sa laki ng bahay at sa dami ng palapag; ang ibang trabaho ay bawat bintana, bawat panel o ayon sa laki. Makikita ninyo ang eksaktong presyo bago kayo magbayad ng kahit ano.",
  },
  contact: {
    title: "Kontakin kami",
    description:
      "Tawagan o i-text ang Gutter Guys. Sumasagot kami sa English, 24 oras, 7 araw, sa buong San Francisco Bay Area.",
    heading: "Kontakin kami",
    answer:
      "Tawagan o i-text kami kahit anong oras. Sa English kami sumasagot. Puwede rin kayong mag-email, o tingnan ang mga presyo at mag-book online.",
  },
  quote: {
    title: "Humingi ng presyo",
    description: `Ipadala ang inyong lungsod, ang trabahong kailangan at ilang litrato, at sasagutin namin kayo ng presyo${business.freeQuotes ? " nang libre" : ""}. Sa buong San Francisco Bay Area.`,
    heading: "Humingi ng presyo",
    answer: `Sabihin sa amin kung anong trabaho ang kailangan at saang lungsod, magdagdag ng hanggang tatlong litrato, at sasagutin namin kayo ng presyo${business.freeQuotes ? " nang libre" : ""}. Sa mga trabahong may takdang presyo, gaya ng paglilinis ng gutter, makikita agad ang presyo at puwedeng mag-book online.`,
  },
  book: {
    title: "Mag-book online sa nakatakdang presyo",
    description: `Tingnan ang presyo at mag-book online sa ${business.name}: gutter, bintana, dryer vent, soft wash, solar panel, driveway at bakuran.`,
    heading: "Tingnan ang presyo at mag-book",
    answer:
      "Piliin ang trabaho, ilagay ang ilang detalye tulad ng laki ng bahay, at makikita agad ang presyo. Pagkatapos, pumili ng araw at dalawang oras na arrival window. Walang babayaran sa pag-book. Kung tugma ang trabaho sa inilagay ninyo, iyon ang presyo; kung hindi, sasabihin namin bago magsimula at puwede kayong tumanggi.",
  },
  bookManage: {
    title: "Ang inyong booking",
    description: `Tingnan o i-cancel ang booking ninyo sa ${business.name}, o itigil ang repeat plan.`,
    heading: "Ang inyong booking",
    answer:
      "Dito ninyo makikita o mai-cancel ang booking ninyo, o maititigil ang repeat plan. Para ilipat sa ibang oras, tawagan o i-text kami (sa English).",
  },
  quoteSent: {
    title: "Naipadala na ang request",
    description:
      "Natanggap namin ang request ninyo para sa presyo. Sasagot kami sa English sa telepono o email. Kung apurahan, tawagan kami.",
    heading: "Salamat, natanggap namin ang request ninyo",
    answer:
      "Sasagot kami sa English sa telepono o email na ibinigay ninyo. Kung apurahan, tawagan o i-text kami.",
  },
};

export const eyebrow = `${business.name}, gutter at pag-aalaga ng bahay sa Bay Area`;

/** County names stay in English: "Alameda County". */
export const county = (name: string): string => name;

export const home: Translation["home"] = {
  servicesHeading: "Ano ang ginagawa namin?",
  servicesIntro:
    "Pareho ang presyo sa aming website sa English. Tingnan ang presyo ninyo bago mag-book.",
  allServices: "Tingnan lahat ng serbisyo",
  howHeading: "Paano ito gumagana?",
  steps: [
    {
      title: "Tingnan ang presyo",
      body: "Piliin ang trabaho at ilagay ang laki ng bahay o ilang detalye, at lalabas agad ang presyo. O i-text sa amin ang mga litrato.",
    },
    {
      title: "Pumili ng araw",
      body: "Pumili ng araw at ng oras ng pagdating, sa loob ng {hours} oras na palugit. Ang mga bakanteng oras lang ang makikita, at walang babayaran sa pag-book.",
    },
    {
      title: "Gagawin namin ang trabaho",
      body: "Gagawin namin ang trabaho sa presyong na-book ninyo, hahakutin ang basura, at padadalhan kayo ng litrato pagkatapos.",
    },
  ],
  whyHeading: "Bakit kami?",
  freeQuotes: "Libre ang pagtatanong ng presyo.",
  alwaysOpen: "Bukas 24 oras, 7 araw. Tumawag o mag-text kahit anong oras.",
  whereHeading: "Saan kami nagtatrabaho?",
  where:
    "Nakabase kami sa {city}, {state}, at pumupunta kami sa inyong bahay sa buong San Francisco Bay Area: {counties}.",
  whereRadius: "Nagtatrabaho rin kami sa mga lungsod na nasa {radius}.",
  noOffice: "Wala kaming opisina o tindahan na puwedeng puntahan.",
  allCities: "Tingnan lahat ng lungsod",
  ctaHeading: "Alamin ang presyo ngayon",
  ctaBody:
    "Tingnan ang presyo online, o tawagan o i-text kami. Sa English kami sumasagot.",
};

export const servicesPage: Translation["servicesPage"] = {
  ctaHeading: "Alamin ang presyo ngayon",
  ctaBody:
    "Tingnan ang presyo online, o tawagan o i-text kami. Sa English kami sumasagot.",
};

export const pricing: Translation["pricing"] = {
  startingHeading: "Panimulang presyo",
  startingIntroOnline:
    "Ang pinakamababang presyo ng bawat trabaho. Lalabas ang eksaktong presyo ninyo sa pag-book, bago kayo magbayad ng kahit ano.",
  startingIntroOffline:
    "Ang pinakamababang presyo ng bawat trabaho. Kukumpirmahin namin ang eksaktong presyo bago magsimula.",
  startingLabel: "Panimulang presyo ng bawat trabaho",
  startingCaption: "Panimulang presyo ng bawat serbisyo",
  colService: "Serbisyo",
  colFrom: "Mula",
  colHow: "Paano sinisingil",
  guardsHow:
    "Ayon sa laki ng bahay at dami ng palapag, kasama na ang paglilinis.",
  quotedMinHow:
    "Presyo bawat trabaho pagkatapos itong makita, sa litrato o personal, na may minimum na {min}.",
  quotedHow: "Presyo pagkatapos makita ang trabaho, sa litrato o personal.",
  linksOpenBooking: "Binubuksan ng mga link ang booking form, sa Tagalog.",
  gutterHeading: "Magkano ang paglilinis ng gutter?",
  gutterIntroOnline:
    "Karaniwang kabuuang presyo ng paglilinis ayon sa laki ng bahay, walang extra. Ilagay ang laki ng bahay sa pag-book para makita ang eksaktong presyo.",
  gutterIntroOffline:
    "Karaniwang saklaw ng presyo ng regular na paglilinis. Puwedeng mas mataas o mas mababa ang presyo ninyo pagkatapos naming makita ang bahay.",
  gutterLabel: "Karaniwang presyo ng paglilinis ng gutter",
  gutterCaption:
    "Karaniwang presyo ng paglilinis ng gutter ayon sa laki ng bahay",
  colHomeSize: "Laki ng bahay",
  oneStory: "1 palapag",
  twoStories: "2 palapag",
  threeStories: "3 palapag o higit pa",
  sizeUnder: "Mas mababa sa {n} square feet",
  sizeOver: "Higit sa {n} square feet",
  sizeBetween: "{a} hanggang {b} square feet",
  range: "{low} hanggang {high}",
  callForPrice: "Tumawag",
  minimumJob: "Pinakamababang singil: {min}.",
  tripHeading: "May bayad ba sa layo?",
  tripIntro:
    "Para lang sa mga bahay na higit {miles} milya mula sa {city}, tuwid na layo hanggang sa ZIP code ninyo. {how} Isang beses lang sinisingil bawat pagbisita.",
  tripOnline: "Kusang idinadagdag ito ng booking page.",
  tripOffline: "Isasama namin ito sa presyo ninyo.",
  tripLabel: "Bayad sa layo",
  tripCaption: "Bayad sa layo mula sa {city}",
  colDistance: "Layo mula sa {city}",
  colFee: "Bayad",
  zoneUpTo: "Hanggang {miles} milya",
  zoneBetween: "{a} hanggang {b} milya",
  noFee: "Walang bayad",
  farFee: "Sasabihin kasama ng presyo ng trabaho",
  ctaHeading: "Tingnan ang eksaktong presyo",
  ctaBody:
    "Piliin ang trabaho at tingnan ang presyo bago mag-book, o tawagan o i-text kami. Sa English kami sumasagot.",
};

export const contact: Translation["contact"] = {
  heading: "Paano kami makokontak?",
  legalName: "Legal na pangalan",
  operatingAs: "{legal}, na kilala bilang {name}",
  callOrText: "Tumawag o mag-text",
  phone: "Telepono",
  email: "Email",
  hours: "Oras",
  where: "Saan kami nagtatrabaho",
  writeHeading: "Mas gusto ninyong sumulat?",
  writeBody:
    "Ipadala ang form kasama ang inyong lungsod, ang trabahong kailangan at mga litrato kung mayroon, o mag-email sa {email}. Sasagutin namin kayo ng presyo, sa English.",
  writeBodyNoEmail:
    "Ipadala ang form kasama ang inyong lungsod, ang trabahong kailangan at mga litrato kung mayroon. Sasagutin namin kayo ng presyo, sa English.",
  openForm: "Buksan ang form",
  findUs: {
    heading: "Hanapin kami online",
    intro:
      "Basahin ang mga review namin, tingnan ang mga litrato ng trabaho namin, o i-follow kami. Bawat link ay nagbubukas ng sarili naming page.",
    google: "Tingnan kami sa Google",
    review: "Mag-iwan ng review sa Google",
    qrHeading: "I-scan gamit ang telepono",
    qrBody:
      "Itapat ang camera ng telepono ninyo sa code para mabuksan ang lahat ng link namin sa telepono: tawag, text, email, mga review at social media.",
    qrAlt: "QR code na nagbubukas ng thegutter-guys.com/links",
    qrSave: "I-save ang QR code",
  },
};

export const quotePage: Translation["quotePage"] = {
  fasterHeading: "Gusto ninyo agad ang presyo?",
  fasterBody:
    "Maraming trabaho ang may takdang presyo, gaya ng paglilinis ng gutter at bintana.",
  fasterLink: "Tingnan ang presyo at mag-book",
  tipsHeading: "Mga tip para sa eksaktong presyo",
  tips: [
    "Sapat na ang lungsod o ZIP code para mabigyan kayo ng presyo. Hihingin lang namin ang address kapag nag-book na.",
    "Nakakatulong ang mga litratong kuha mula sa lupa: ang gutter, anumang nahulog, at mga puno sa ibabaw ng bubong.",
    "Sabihin kung ilang palapag ang bahay at kung may bahaging mahirap abutin.",
    "Para sa pagkukumpuni, sabihin kung ano ang aayusin at magdagdag ng litrato kung kaya.",
  ],
  talkHeading: "Mas gusto ninyong makipag-usap?",
  talkBody:
    "Tawagan o i-text ang {name} at bibigyan namin kayo ng presyo sa telepono, sa English.",
  talkBodyNoText:
    "Tawagan ang {name} at bibigyan namin kayo ng presyo sa telepono, sa English.",
};

export const quoteSent: Translation["quoteSent"] = {
  servicesLink: "Tingnan ang aming mga serbisyo",
};
