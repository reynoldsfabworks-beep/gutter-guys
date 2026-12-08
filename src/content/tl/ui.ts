import type { Translation } from "@/content/i18n";

/**
 * Words used across the Tagalog pages: header, menu, footer, buttons, the
 * phone bar, the analytics choice panel and the no-JavaScript form replies.
 * Page text is in src/content/tl/pages.ts.
 *
 * Draft translation, Dec 8, 2026. Not yet read by a Tagalog speaker; see
 * docs/TRANSLATIONS.md. Polite "kayo/ninyo" throughout. English words that
 * Filipino families in the Bay Area use every day (gutter, downspout,
 * driveway) stay in English.
 */
export const ui: Translation["ui"] = {
  skipLink: "Pumunta sa pangunahing nilalaman",
  homeLabel: "home page",
  tagline: "Gutter at pag-aalaga ng bahay",
  menu: "Menu",
  mainNavLabel: "Pangunahin",
  newTab: "(magbubukas sa bagong tab)",
  nav: {
    services: "Mga serbisyo",
    pricing: "Mga presyo",
    contact: "Kontakin kami",
  },
  englishOnly: {
    short: "Nagsasalita kami ng English",
    full: "English ang salita namin. Ang mga tawag, text at pagbisita ay sa English.",
    detail:
      "Makikita ninyo ang mga presyo sa mga pahinang ito. Kung magte-text kayo sa amin, nakasulat na sa English ang mensahe para mabasa namin.",
  },
  translationNote:
    "Ang mga pahinang ito ay salin ng aming website sa English. Kung may hindi magkatugma, ang nasa English na pahina ang masusunod.",
  call: "Tumawag",
  callUs: "Tumawag sa",
  text: "Mag-text",
  textPhotos: "I-text sa amin ang mga litrato",
  seePrice: "Tingnan ang presyo",
  seeMyPrice: "Tingnan ang presyo ko",
  bookOnline: "Tingnan ang presyo at mag-book",
  getQuote: "Humingi ng presyo",
  sendPhotos: "Magpadala ng litrato para sa presyo",
  inEnglish: "(sa English)",
  from: "Mula",
  quoted: "Presyo pagkatapos makita",
  moreInfo: "Higit pang impormasyon",
  textBodyNote:
    "Nakasulat na sa English ang mensahe: “Hi, gusto ko pong malaman ang presyo. Narito ang mga litrato ng trabaho.” Idagdag lang ang mga litrato at ipadala.",
  openAlways: "Bukas 24 oras, 7 araw",
  callBarLabel: "Tumawag, mag-text o tingnan ang presyo",
  breadcrumbHome: "Home",
  otherLanguages: "Ibang wika",
};

export const footer: Translation["footer"] = {
  based:
    "Nakabase sa {city}, {state}. Nagtatrabaho kami sa buong San Francisco Bay Area at sa mga lungsod na nasa {radius}.",
  basedNoRadius:
    "Nakabase sa {city}, {state}. Nagtatrabaho kami sa buong San Francisco Bay Area at mga kalapit na county.",
  textAt: "Mag-text sa",
  pages: "Mga pahina sa Tagalog",
  english: "Mga pahina sa English",
  englishLinks: [
    { href: "/about", label: "Tungkol sa amin" },
    { href: "/faq", label: "Mga madalas itanong" },
    { href: "/service-areas", label: "Mga lungsod na pinagtatrabahuhan namin" },
    { href: "/privacy", label: "Patakaran sa privacy" },
    { href: "/terms", label: "Mga tuntunin" },
    { href: "/cookies", label: "Patakaran sa cookies" },
    { href: "/accessibility", label: "Accessibility" },
  ],
  findUs: "Hanapin kami online",
  rights:
    "Paglilinis ng gutter at bintana at pag-aalaga ng bahay sa San Francisco Bay Area.",
  cookieSettings: "Mga setting ng cookies",
};

export const consent: Translation["consent"] = {
  heading: "Puwede ba naming bilangin ang pagbisita ninyo?",
  body: "Gumagamit kami ng Vercel Web Analytics para makita kung aling mga pahina ang nakakatulong sa mga tao. Walang cookies, walang pagsubaybay sa ibang website, at hindi nito nakikita ang tinatype ninyo.",
  countedNow: " Sa ngayon, binibilang ang mga pagbisita ninyo.",
  notCountedNow: " Sa ngayon, hindi binibilang ang mga pagbisita ninyo.",
  policy: "Basahin ang patakaran sa cookies (sa English)",
  yes: "Bilangin ang pagbisita ko",
  no: "Huwag bilangin ang pagbisita ko",
};

export const server: Translation["server"] = {
  notSent: "Hindi naipadala ang request ninyo",
  fix: "May mga detalyeng kailangang ayusin",
  back: "Bumalik sa form",
  or: "o tumawag sa",
  unavailable: "Hindi puwedeng magpadala ng request online sa ngayon.",
};
