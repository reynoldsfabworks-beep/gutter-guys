import type { Lang } from "@config/languages";
import type { FindUsWords } from "@/components/business/FindUsOnline";
import type { BookingWords } from "./bookingForm";
import type { QuoteFormWords } from "./quoteForm";

/**
 * Everything a language's own pages say (/es, /zh, /tl, /vi, /hi, /pa, /ar). Each
 * language fills in every key in src/content/<lang>/, and TypeScript stops
 * the build if one is missing. Prices, the phone number and the email always
 * come from config, never from these words.
 *
 * Words in {braces} are filled in from config: {name} the business name,
 * {city} the home city, {min} an amount, and so on. Keep the braces as they
 * are when translating.
 */

/** The pages every language has. */
export type PageKey =
  | "home"
  | "services"
  | "pricing"
  | "contact"
  | "quote"
  | "quoteSent"
  | "book"
  | "bookManage"
  | "about"
  | "faq"
  | "areas";

/**
 * The questions from src/content/faq.ts that each language's FAQ page
 * answers, in this order. None of these answers holds a price, an hour or
 * another fact from config, so a translation cannot fall behind a change
 * there; prices, trip fees, plans and booking are on the price page. A
 * question shows only while the English FAQ shows it (its service is on).
 */
export const translatedFaqIds = [
  "how-often",
  "best-time",
  "signs",
  "if-not-cleaned",
  "diy",
  "be-home",
  "gutter-guards",
  "downspout-flushing",
  "window-how-often",
  "dryer-vent-signs",
  "soft-washing-plants",
  "solar-how-often",
  "driveway-how-often",
  "yard-waste",
] as const;

export type TranslatedFaqId = (typeof translatedFaqIds)[number];

export type PageCopy = {
  /** For the browser tab and search results. */
  title: string;
  /** For search results: about 50 to 160 letters (25 to 80 in Chinese). */
  description: string;
  heading: string;
  answer: string;
};

/**
 * The rest of a job's words on the booking form, besides its name and blurb
 * (`offers`), keyed like config/offers.ts. Prices and times always come
 * from there.
 */
export type OfferWords = {
  /** What the price covers. */
  includes: string;
  /** How to get ready, when the English offer has it. */
  prep?: string;
  /** For jobs priced by a size choice, a count or hours. */
  measure?: {
    label: string;
    unit?: string;
    units?: string;
    hint?: string;
    /** Size choices, by option id. */
    options?: Record<string, string>;
  };
  /** Add-ons, by extra id. */
  extras?: Record<
    string,
    { label: string; hint?: string; unit?: string; units?: string }
  >;
  /** Repeat plans, by plan id. */
  plans?: Record<string, string>;
  bundle?: string;
};

/** The booking page around the form. */
export type BookPageWords = {
  /** Breadcrumb. */
  trail: string;
  howHeading: string;
  /** {hours} is the arrival window. */
  points: string[];
  /** {near}, {city} and {fees}: the trip fee point. */
  tripPoint: string;
  /** {fee} {miles}: one trip fee, joined with ", ". */
  tripFee: string;
  /** The booking terms, translated (docs/LEGAL_REVIEW.md, section 20). */
  termsHeading: string;
  termsIntro: string;
  /**
   * The booking section of the English terms, point by point. {miles},
   * {city}, {hours}, {free} (the free-visit sentence or nothing) and
   * {verbing} ("calling or texting").
   */
  terms: string[];
  termsFree: string;
  termsVerbing: { callOrText: string; call: string };
  termsFull: string;
  notListedHeading: string;
  /** {link} {phone}: with texting on, and off. */
  notListed: string;
  notListedNoText: string;
  notListedLink: string;
};

/** A service's own page in a language: what it is and what it includes. */
export type ServiceDetail = {
  /** The opening answer under the heading, like the English page's. */
  answer: string;
  includes: string[];
  excludes?: string[];
};

export type ConsentWords = {
  heading: string;
  body: string;
  countedNow: string;
  notCountedNow: string;
  policy: string;
  yes: string;
  no: string;
};

export type Translation = {
  lang: Lang;
  pages: Record<PageKey, PageCopy>;
  /** The small line above each page heading. */
  eyebrow: string;
  /** "Alameda County" → "Condado de Alameda". */
  county: (name: string) => string;

  ui: {
    skipLink: string;
    /** Read after the name on the logo link: "Gutter Guys, home page". */
    homeLabel: string;
    tagline: string;
    menu: string;
    mainNavLabel: string;
    /** For links that open in a new tab, read by screen readers. */
    newTab: string;
    nav: { services: string; pricing: string; contact: string };
    englishOnly: {
      /** In the bar above the header. */
      short: string;
      /** The note on every page, before anyone calls. */
      full: string;
      /** About the text message being filled in in English. */
      detail: string;
    };
    /** Under every page: the English page counts if the two differ. */
    translationNote: string;
    call: string;
    /** Before the phone number: "Call". */
    callUs: string;
    text: string;
    textPhotos: string;
    seePrice: string;
    seeMyPrice: string;
    bookOnline: string;
    getQuote: string;
    sendPhotos: string;
    /** After a link that opens an English page. */
    inEnglish: string;
    /** Before a starting price: "From". */
    from: string;
    /** In place of a price for jobs priced after seeing them. */
    quoted: string;
    /** Link to the English service page. */
    moreInfo: string;
    /** What the pre-filled English text message says, in this language. */
    textBodyNote: string;
    /** "Open 24 hours, 7 days a week". */
    openAlways: string;
    /** Label for the phone bar at the bottom of the screen. */
    callBarLabel: string;
    breadcrumbHome: string;
    /** Heading over the list of other languages. */
    otherLanguages: string;
  };

  footer: {
    /** "Based in {city}, {state}. ..." with {radius} or without. */
    based: string;
    basedNoRadius: string;
    /** Before the number: "Text". */
    textAt: string;
    pages: string;
    english: string;
    /** The English pages linked from the footer, in this language. */
    englishLinks: { href: string; label: string }[];
    findUs: string;
    rights: string;
    cookieSettings: string;
  };

  consent: ConsentWords;

  /** The plain pages the quote endpoint shows when JavaScript is off. */
  server: {
    notSent: string;
    fix: string;
    back: string;
    /** Between the back link and the phone number: "or call". */
    or: string;
    unavailable: string;
  };

  services: Record<string, { name: string; summary: string }>;
  /**
   * Each service's own page, by slug. Every service turned on needs an
   * entry (tests/languages.test.ts checks).
   */
  serviceDetails: Record<string, ServiceDetail>;
  /** Words around the service pages. */
  serviceDetail: {
    /** {name}: for the browser tab and search results. */
    title: string;
    /** {name} and {summary}: for search results. */
    description: string;
    includesHeading: string;
    excludesHeading: string;
    priceHeading: string;
    /** {price}: for each downspout, or for the whole home. */
    perDownspout: string;
    perHome: string;
    /** Under the price of a job added to a gutter cleaning. */
    addOnNote: string;
    /** About the longer English page: steps, questions, photos. */
    englishHeading: string;
    englishBody: string;
    englishLink: string;
    /** Heading over the other services in the same group. */
    relatedHeading: string;
  };
  /** Headings for the service groups in config/services.ts. */
  groups: Record<
    "gutters" | "home" | "concrete" | "yard" | "lighting" | "repairs",
    string
  >;
  offers: Record<string, { name: string; blurb: string }>;
  quoteForm: QuoteFormWords;
  /** The booking form's own words, and the rest of each job's words. */
  bookingForm: BookingWords;
  bookingOffers: Record<string, OfferWords>;
  /** The booking page around the form. */
  bookPage: BookPageWords;

  home: {
    servicesHeading: string;
    servicesIntro: string;
    allServices: string;
    howHeading: string;
    /** Three steps; {hours} is the arrival window. */
    steps: { title: string; body: string }[];
    whyHeading: string;
    freeQuotes: string;
    alwaysOpen: string;
    whereHeading: string;
    /** {city}, {state}, {counties}, and {radius} in `whereRadius`. */
    where: string;
    whereRadius: string;
    noOffice: string;
    allCities: string;
    ctaHeading: string;
    ctaBody: string;
  };

  servicesPage: { ctaHeading: string; ctaBody: string };

  pricing: {
    startingHeading: string;
    startingIntroOnline: string;
    startingIntroOffline: string;
    startingLabel: string;
    startingCaption: string;
    colService: string;
    colFrom: string;
    colHow: string;
    guardsHow: string;
    /** {min} is the minimum. */
    quotedMinHow: string;
    quotedHow: string;
    linksOpenBooking: string;
    gutterHeading: string;
    gutterIntroOnline: string;
    gutterIntroOffline: string;
    gutterLabel: string;
    gutterCaption: string;
    colHomeSize: string;
    oneStory: string;
    twoStories: string;
    threeStories: string;
    /** {n}, {a} and {b} are square feet. */
    sizeUnder: string;
    sizeOver: string;
    sizeBetween: string;
    /** {low} to {high}. */
    range: string;
    callForPrice: string;
    /** {min} is the minimum job. */
    minimumJob: string;
    tripHeading: string;
    /** {miles}, {city}, then `tripOnline` or `tripOffline`. */
    tripIntro: string;
    tripOnline: string;
    tripOffline: string;
    tripLabel: string;
    /** {city}. */
    tripCaption: string;
    colDistance: string;
    colFee: string;
    /** {miles}, {a} and {b} are miles. */
    zoneUpTo: string;
    zoneBetween: string;
    noFee: string;
    /** Trip fee past the four zones, up to farTripMiles: quoted with the job. */
    farFee: string;
    ctaHeading: string;
    ctaBody: string;
  };

  contact: {
    heading: string;
    legalName: string;
    /** {legal} and {name}. */
    operatingAs: string;
    callOrText: string;
    phone: string;
    email: string;
    hours: string;
    where: string;
    writeHeading: string;
    /** {email} in the first; the second is for when there is no email. */
    writeBody: string;
    writeBodyNoEmail: string;
    openForm: string;
    /** The profile buttons and QR code at the top of the page. */
    findUs: Omit<FindUsWords, "newTab">;
  };

  quotePage: {
    fasterHeading: string;
    fasterBody: string;
    fasterLink: string;
    tipsHeading: string;
    tips: string[];
    talkHeading: string;
    /** {name}; the second is for when texting is off. */
    talkBody: string;
    talkBodyNoText: string;
  };

  quoteSent: { servicesLink: string };

  /** The About page. */
  about: {
    /** {name}. */
    storyHeading: string;
    /** business.aboutStory in this language, paragraph for paragraph. */
    story: string[];
    /** business.founder.title in this language. */
    founderTitle: string;
    valuesHeading: string;
    /** business.commitments in this language, in the same order. */
    commitments: { title: string; body: string }[];
    /** {name}. */
    nameHeading: string;
    /**
     * {name}, {city}, {state} and {phone}: which company this is, since
     * other companies use similar names.
     */
    nameBody: string;
    /** {legal}: the LLC name. */
    legalName: string;
  };

  /** The FAQ page. */
  faq: {
    items: Record<TranslatedFaqId, { question: string; answer: string }>;
    /** Where prices, trip fees, plans and booking are answered. */
    moreHeading: string;
    moreBody: string;
    pricesLink: string;
    /** The longer English FAQ, with prices and hours. */
    englishLink: string;
  };

  /** The service areas page. */
  areas: {
    findHeading: string;
    /** Says the county and city pages are in English. */
    findIntro: string;
    core: string;
    nearby: string;
    notListedHeading: string;
    notListed: string;
    /** {radius} and {cities}: the travel area and the farther cities named. */
    radius: string;
    notSure: string;
  };

  /**
   * The senior, military and first responder discount on the prices page.
   * {percent} and {age} come from config/offers.ts.
   */
  discount: { heading: string; who: string; how: string };
};

/** Fills {braces} in a sentence with plain text. */
export function fill(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (m, k: string) =>
    k in values ? String(values[k]) : m,
  );
}
