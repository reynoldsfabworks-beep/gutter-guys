/**
 * Business facts: the single source of truth for every page, the header and
 * footer, structured data (JSON-LD), llms.txt and the quote form.
 *
 * RULES
 * - Only put facts here that are true and that you can back up.
 * - Anything left `undefined` or empty is hidden on the site automatically.
 * - Lines marked TODO(owner) are waiting on you. See TODO.md.
 * - Never add reviews, ratings, license numbers, awards, years in business or
 *   prices that are not real.
 */

import type { Lang } from "./languages";

export type DayOfWeek =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

export type OpeningHours = {
  days: DayOfWeek[];
  /** 24h "HH:MM" */
  opens: string;
  closes: string;
};

/** The owner's facts in another language. Shown only when the English one is set. */
export type LocalFacts = {
  /** Like travelRadius, in that language: "a unas 350 millas de Newark". */
  travelRadius?: string;
  insurance?: { short: string; detail: string };
  guarantee?: { short: string; detail: string };
};

export type Review = {
  author: string;
  /** 1-5. Only real reviews you can point to. */
  rating: number;
  body: string;
  /** ISO date, e.g. "2026-10-14" */
  date: string;
  /** Where the review was posted, e.g. "Google". */
  source?: string;
};

export type PriceRange = [min: number, max: number];

export type Business = {
  /** Brand name. Always shown with the base city to tell us apart from similar names. */
  name: string;
  /** Registered legal name. Used in structured data and on /about. */
  legalName?: string;
  /** City the business is based in (no street address is ever shown). */
  baseCity: string;
  state: string;
  /** Region used in copy, e.g. "San Francisco Bay Area". */
  region: string;
  tagline: string;
  /** `texts`: customers can also text this number. */
  phone: { display: string; e164: string; texts?: boolean };
  /**
   * How far you travel, finishing the sentence "We work in cities within
   * ...". Shown on the service area pages, in the FAQ and in the footer.
   */
  travelRadius?: string;
  /** Places inside that radius that have no page of their own, named as examples. */
  alsoServes?: string[];
  booking?: Booking;
  /** True when quotes cost nothing. Adds "free" to quote buttons and copy. */
  freeQuotes?: boolean;
  email?: string;
  hours?: OpeningHours[];
  license?: { label: string; number: string; verifyUrl?: string };
  /** Insurance, only with proof. `short` shows in the trust strip; `detail` answers the FAQ. */
  insurance?: { short: string; detail: string };
  /**
   * A promise about the work, only once the owner has approved the exact
   * wording. `short` shows in the trust strip and next to prices; `detail`
   * is the full promise, shown in the FAQ, on the service pages it covers,
   * in the booking form and in the terms. `services` lists the service slugs
   * it covers. Leave undefined and nothing about a guarantee shows anywhere.
   */
  guarantee?: { short: string; detail: string; services: string[] };
  /** Year the business started. Years in business are shown only if this is set. */
  foundedYear?: number;
  /** The person who started the business. Shown on /about, in llms.txt and in the structured data. */
  founder?: {
    name: string;
    title: string;
    /** Finishes the sentence "<name> started it ...". */
    reason: string;
  };
  /** A few short paragraphs for /about. Hidden when empty. */
  aboutStory?: string[];
  /** True when the owner does every job personally, with no crew. */
  ownerOperated?: boolean;
  /** Promises you are willing to keep on every job, e.g. { title: "We call ahead", body: "..." }. Hidden when empty. */
  commitments?: { title: string; body: string }[];
  /** Profile links. Empty strings are ignored. */
  profiles: {
    googleBusinessProfile: string;
    yelp: string;
    facebook: string;
    instagram: string;
    nextdoor: string;
    angi: string;
  };
  /**
   * Link that opens your Google "write a review" box. While empty, the
   * "Leave a Google review" buttons open /review, a short page that says
   * reviews open soon; once set, they and /review go straight to Google.
   */
  googleReviewUrl: string;
  /**
   * The categories on your Google Business Profile, word for word as Google
   * writes them. The primary one leads the home page title ("Gutter Cleaning
   * Service in Newark, CA") and the footer. Keep them the same as the profile.
   */
  categories: { primary: string; additional: string[] };
  /**
   * Your star rating and number of reviews on Google, copied from the
   * profile, with the date you copied them. Shown in the home page trust row
   * only when set. Update it when it changes; never type a rating you can't
   * see on Google.
   */
  googleRating?: { stars: number; count: number; asOf: string };
  /** True only if the business is family-owned. Shown in the trust row when true. */
  familyOwned?: boolean;
  /**
   * The map from your Google Business Profile: on Google Maps, open your
   * profile, tap Share, then Embed a map, and copy the address inside
   * src="...". While empty, the home page map shows the base city.
   */
  mapEmbedUrl: string;
  /**
   * How customers can pay, for the "Job done" text on the owner page, e.g.
   * "Zelle or Venmo to (510) 371-4872, or cash". Empty leaves it out.
   */
  paymentNote: string;
  /**
   * Ways customers can pay, for the "How can I pay?" question and search
   * engines, written as they read mid-sentence ("cash", "Zelle"). Empty
   * hides both.
   */
  paymentMethods: string[];
  /** True when you are NOT licensed by the CSLB, so the site states it (Cal. Bus. & Prof. Code 7027.2). */
  notLicensedDisclosure: boolean;
  /**
   * The facts above in each language with its own pages (config/languages.ts).
   * Each one says the same thing as its English line; change them together.
   * tests/languages.test.ts checks that their numbers match.
   */
  local: Record<Lang, LocalFacts>;
  reviews: Review[];
  /**
   * Final logo files in /public/brand. When set, they replace the built-in
   * SVG logo. Paths start with "/brand/".
   */
  logoFiles: {
    /** Full logo for dark backgrounds (header, footer). */
    onDark?: { src: string; width: number; height: number };
    /** Full logo for light backgrounds. */
    onLight?: { src: string; width: number; height: number };
    /** Square logo (at least 512 x 512 PNG) for structured data. */
    square?: string;
  };
  pricing: Pricing;
};

/**
 * Prices for /pricing and structured data. The exact price is still
 * confirmed at the free quote visit.
 *
 * `published: false` keeps every number off the live (production) site;
 * local and preview builds then show them with a "placeholder prices" label.
 * `published: true` shows them everywhere.
 */
/**
 * Free quote visits booked online. Bookings are kept in the site's own
 * calendar (a small database) and emailed to you; see docs/BOOKING_SETUP.md.
 */
export type Booking = {
  /**
   * Turn online booking on. It only goes live once the booking database,
   * the owner password and email are set up in Vercel.
   */
  enabled: boolean;
  /** IANA time zone for all booking times. */
  timeZone: string;
  /** Days people can book. */
  days: DayOfWeek[];
  /** Arrival window start times, local "HH:MM". */
  startTimes: string[];
  /** Length of each arrival window in minutes (8:00 + 120 = "8 to 10 am"). */
  arrivalWindowMinutes: number;
  /** How long a quote visit takes at the home. */
  visitMinutes: number;
  /** Travel time kept free after each visit, before the next can start. */
  bufferMinutes: number;
  /** Earliest booking, in hours from now. */
  minNoticeHours: number;
  /** How many days ahead people can book. */
  maxDaysAhead: number;
  /** Days a booking's details are kept after the visit, then deleted automatically. */
  keepDays: number;
};

export type Pricing = {
  published: boolean;
  /** Smallest total for any job. */
  minimumJob: number;
  /** Gutter cleaning price per square foot of the home's living area, by number of stories. */
  perSqFt: Record<1 | 2 | 3, number>;
  /** Home size brackets in square feet, for people who don't know their exact size. */
  homeSizes: { id: string; label: string; sqft: PriceRange }[];
  /** Extras priced on top of a cleaning, keyed by service slug. */
  addOns: Record<
    string,
    {
      label: string;
      unit: "home" | "downspout";
      /** Exact price per home or per downspout. */
      price: number;
      defaultQty?: number;
    }
  >;
  /**
   * Gutter guard installation, priced per square foot of the home's living
   * area like a cleaning. The price includes cleaning the gutters first.
   * Leave out to quote guards only at the visit.
   */
  guards?: {
    perSqFt: Record<1 | 2 | 3, number>;
    /** Smallest total for a guard job. */
    minimumJob: number;
    /** What the price covers, shown under the guard price table. */
    note?: string;
  };
  /** Services priced only after seeing the home or photos. */
  quotedOnSite: string[];
  /**
   * The least a quoted job costs, in dollars, by service slug. The site
   * shows it as "From $X" and "$X minimum". Leave a service out to show
   * no price at all.
   */
  quotedMinimums?: Record<string, number>;
};

/**
 * Jacob's re-clean promise. Used in `commitments` and `guarantee`. Was 3
 * days; Jacob asked for a longer one on Dec 4, 2026, and 30 days matches
 * the best local competitors. It covers anything missed, not new debris
 * that falls after the cleaning.
 */
const reClean = {
  title: "Missed something? We come back",
  body: "If we miss something, tell us within 30 days of the cleaning and we will come back and re-clean it at no extra charge.",
};

export const business: Business = {
  name: "Gutter Guys",

  // Jacob (Dec 4, 2026): the name on the LLC filing. The site shows
  // "Reynolds Fabworks LLC, doing business as Gutter Guys".
  legalName: "Reynolds Fabworks LLC",

  // Jacob confirmed Newark (Dec 4, 2026). Titles and H1s lead with the
  // service and "Newark, CA" for local search (Dec 10, 2026), and the
  // footer, contact page, map block and structured data use it too
  // (src/lib/nap.ts).
  baseCity: "Newark",
  state: "CA",
  region: "San Francisco Bay Area",
  tagline: "Gutter cleaning & home care needs",

  phone: {
    display: "(510) 371-4872",
    e164: "+15103714872",
    texts: true,
  },

  // Jacob: cities within about 350 miles of Newark (Dec 11, 2026; was a
  // 2.5-hour drive). Past 125 miles the trip fee is quoted with the job
  // (farTripMiles in config/offers.ts).
  travelRadius: "about 350 miles of Newark",
  // Examples inside that distance that have no page of their own yet,
  // nearest first. Every one is in the ZIP list in src/lib/farZips.ts.
  alsoServes: [
    "Merced",
    "Roseville",
    "Auburn",
    "El Dorado Hills",
    "Placerville",
    "Jackson",
    "Sonora",
    "Yuba City",
    "Fresno",
    "South Lake Tahoe",
    "Chico",
    "Reno",
    "Redding",
    "Bakersfield",
    "Santa Barbara",
    "Los Angeles",
  ],
  // Jacob confirmed quotes are free (Dec 4, 2026).
  freeQuotes: true,

  // Jacob (Dec 2026): customers book a day and time for a free quote visit
  // on the site's own calendar, and he gets an email for each one. Block
  // time off on the owner page (/admin). Hours confirmed by Jacob.
  booking: {
    enabled: true,
    timeZone: "America/Los_Angeles",
    days: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    // First light to evening: arrival windows start every hour from 6:30 am,
    // the last at 3:30 pm (Jacob, Dec 4, 2026). Jobs booked online must also
    // finish by `jobsDoneBy` (6 pm) in config/offers.ts.
    startTimes: [
      "06:30",
      "07:30",
      "08:30",
      "09:30",
      "10:30",
      "11:30",
      "12:30",
      "13:30",
      "14:30",
      "15:30",
    ],
    arrivalWindowMinutes: 120,
    visitMinutes: 30,
    bufferMinutes: 60,
    minNoticeHours: 24,
    maxDaysAhead: 45,
    keepDays: 30,
  },

  // Jacob switched to this address on Dec 5, 2026 (was thegutterguys@gmail.com).
  email: "thegutterguys2026@gmail.com",

  // Open 24 hours: Jacob takes calls and texts any time. Shown as
  // "Open 24 hours, 7 days a week".
  hours: [
    {
      days: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
  ],

  // No CSLB license. Jacob chose (Dec 2026) not to mention license status on
  // the site, so this stays empty and notLicensedDisclosure stays false.
  // See docs/LEGAL_REVIEW.md section 1 before changing either.
  license: undefined,

  // General liability policy (Jacob, Dec 2026). Keep in line with the policy.
  insurance: {
    short: "Liability insured, $1M per occurrence",
    detail:
      "We carry general liability insurance: $1,000,000 per occurrence and a $2,000,000 annual aggregate. Ask if you would like a copy of the certificate of insurance.",
  },

  // Jacob's re-clean promise (approved Dec 2026, also in `commitments`),
  // shown next to prices, in the booking form, the FAQ and the terms for
  // the cleaning services below. Most top-rated local competitors promise
  // a longer window, such as 30 days (docs/COMPETITORS.md). To change it,
  // edit `reClean` near the top of this file.
  guarantee: {
    short: reClean.title,
    detail: reClean.body,
    services: [
      "gutter-cleaning",
      "window-cleaning",
      "downspout-flushing",
      "roof-edge-debris-removal",
      "dryer-vent-cleaning",
      "soft-washing",
      "solar-panel-cleaning",
      "driveway-and-concrete-cleaning",
    ],
  },

  foundedYear: 2024,

  founder: {
    name: "Jacob Reynolds",
    title: "Founder and owner",
    reason:
      "to offer affordable gutter cleaning and home repairs, and to give back to the community",
  },

  // Written from what Jacob told us. Edit freely; keep it true.
  aboutStory: [
    "I'm Jacob Reynolds, and I started Gutter Guys in 2024 to give homeowners affordable gutter cleaning and affordable home maintenance and repairs.",
    "Gutter Guys is just me, so the person you talk to on the phone is the same person who shows up and does the job.",
    "Gutter Guys is also my way of giving back. Through donations and charity, I want the business to support the community it works in, and to help people who are down on their luck find work.",
  ],

  // Jacob's own promises (Dec 2026). Shown on the About page. Only list what
  // happens on every job.
  // Jacob works alone (Dec 2026).
  ownerOperated: true,
  commitments: [
    {
      title: "A price before we start",
      body: "You get the price before any work begins, and you decide whether to go ahead.",
    },
    {
      title: "Photos when we finish",
      body: "We send you photos after the job so you can see the work.",
    },
    {
      title: "An arrival window",
      body: "We give you a time window for the visit, and you can call or text any time.",
    },
    {
      title: "Debris hauled away",
      body: "We take the debris from the job with us.",
    },
    reClean,
  ],

  // Jacob's links (Dec 8, 2026), the same ones as on the /links page
  // (public/links/index.html). Google is the share link to the profile
  // itself. Jacob confirmed every link on Dec 10, 2026, and said the name
  // stays Gutter Guys ("there will be no new name").
  // TODO(owner): add Angi once it exists.
  profiles: {
    googleBusinessProfile: "https://maps.app.goo.gl/VAHy8EWJhXdyYTR3A",
    yelp: "https://www.yelp.com/biz/gutter-guys-newark",
    facebook: "https://www.facebook.com/profile.php?id=61597322366557",
    instagram: "https://www.instagram.com/gutter_guys26/",
    nextdoor: "https://nextdoor.com/page/reynolds-fabworks-llc-newark-ca",
    angi: "",
  },

  // TODO(owner): the "Write a review" link from your Google Business Profile
  // (in the profile, choose "Ask for reviews" and copy the link). Jacob
  // (Dec 8, 2026): show the review buttons now, link them once Google has
  // verified the profile.
  googleReviewUrl: "",

  // From docs/GOOGLE_PROFILE_KIT.md. TODO(owner): check that the primary
  // category matches your Google profile, and list any additional categories
  // you picked there, word for word (they are not shown until then).
  categories: { primary: "Gutter cleaning service", additional: [] },

  // TODO(owner): your Google star rating and review count, once Google shows
  // them, e.g. { stars: 4.9, count: 12, asOf: "2027-01-15" }.
  googleRating: undefined,

  // TODO(owner): true only if Gutter Guys is family-owned.
  familyOwned: undefined,

  // TODO(owner): the "Embed a map" address from your Google profile (see the
  // note on mapEmbedUrl above). Until then the map shows Newark, CA.
  mapEmbedUrl: "",

  // Jacob (Dec 4, 2026): "I take any and all payment methods." The "Job
  // done" text on /admin says "You can pay by <this>."
  paymentNote:
    "cash, check, card, Zelle, Venmo, Cash App, PayPal or any other way that's easiest for you",
  paymentMethods: [
    "cash",
    "checks",
    "credit and debit cards",
    "Zelle",
    "Venmo",
    "Cash App",
    "PayPal",
    "Apple Pay",
  ],

  // Set to true to show "Gutter Guys is not licensed by the California
  // Contractors State License Board." Off by Jacob's choice (Dec 2026); see
  // docs/LEGAL_REVIEW.md section 1 for what that means for repair and
  // handyman ads.
  notLicensedDisclosure: false,

  // The facts above in the other languages (Dec 8-9, 2026), for the pages in
  // /es, /zh, /tl, /vi, /hi, /pa, /ar, /fr, /ru, /uk and /ko. Same promise,
  // same numbers; drafts until someone fluent reads them (see
  // docs/TRANSLATIONS.md). Change these with the English lines.
  local: {
    es: {
      travelRadius: "a unas 350 millas de Newark",
      insurance: {
        short: "Seguro de responsabilidad civil de $1 millón por incidente",
        detail:
          "Tenemos seguro de responsabilidad civil: $1,000,000 por incidente y $2,000,000 en total al año. Pídanos una copia del certificado de seguro si la quiere.",
      },
      guarantee: {
        short: "¿Se nos pasó algo? Regresamos",
        detail:
          "Si se nos pasa algo, avísenos dentro de los 30 días después de la limpieza y regresamos a limpiarlo sin costo extra.",
      },
    },
    zh: {
      travelRadius: "距離 Newark 約 350 英里內",
      insurance: {
        short: "一般責任保險，每次事故 $1M",
        detail:
          "我們投保一般責任保險：每次事故 $1,000,000，每年總額 $2,000,000。如需保險證明副本，請告訴我們。",
      },
      guarantee: {
        short: "漏掉了什麼？我們會回來",
        detail:
          "如果我們漏掉了什麼，請在清潔後 30 天內告訴我們，我們會回來重新清潔，不另收費。",
      },
    },
    tl: {
      travelRadius: "mga 350 milya mula sa Newark",
      insurance: {
        short: "May liability insurance, $1M bawat insidente",
        detail:
          "May general liability insurance kami: $1,000,000 bawat insidente at $2,000,000 kabuuan bawat taon. Magtanong kung gusto ninyo ng kopya ng certificate of insurance.",
      },
      guarantee: {
        short: "May nakaligtaan? Babalikan namin",
        detail:
          "Kung may nakaligtaan kami, sabihin sa amin sa loob ng 30 araw pagkatapos ng paglilinis at babalikan namin ito para linisin muli nang walang dagdag na bayad.",
      },
    },
    vi: {
      travelRadius: "cách Newark khoảng 350 dặm",
      insurance: {
        short: "Có bảo hiểm trách nhiệm, $1M mỗi sự cố",
        detail:
          "Chúng tôi có bảo hiểm trách nhiệm chung: $1,000,000 mỗi sự cố và tổng cộng $2,000,000 mỗi năm. Quý vị có thể hỏi xin bản sao giấy chứng nhận bảo hiểm.",
      },
      guarantee: {
        short: "Sót chỗ nào? Chúng tôi quay lại",
        detail:
          "Nếu chúng tôi làm sót chỗ nào, xin báo cho chúng tôi trong vòng 30 ngày sau khi làm sạch, chúng tôi sẽ quay lại làm sạch lại miễn phí.",
      },
    },
    hi: {
      travelRadius: "Newark से लगभग 350 मील तक",
      insurance: {
        short: "सामान्य देयता बीमा, हर घटना पर $1M",
        detail:
          "हमारे पास सामान्य देयता बीमा है: हर घटना पर $1,000,000 और हर साल कुल $2,000,000। अगर आप बीमा प्रमाणपत्र की कॉपी चाहते हैं, तो हमसे माँगें।",
      },
      guarantee: {
        short: "कुछ छूट गया? हम वापस आएँगे",
        detail:
          "अगर हमसे कुछ छूट जाए, तो सफ़ाई के 30 दिनों के अंदर हमें बताएँ, और हम बिना किसी अतिरिक्त शुल्क के वापस आकर उसे साफ़ करेंगे।",
      },
    },
    pa: {
      travelRadius: "Newark ਤੋਂ ਲਗਭਗ 350 ਮੀਲ ਤੱਕ",
      insurance: {
        short: "ਆਮ ਦੇਣਦਾਰੀ ਬੀਮਾ, ਹਰ ਘਟਨਾ 'ਤੇ $1M",
        detail:
          "ਸਾਡੇ ਕੋਲ ਆਮ ਦੇਣਦਾਰੀ ਬੀਮਾ ਹੈ: ਹਰ ਘਟਨਾ 'ਤੇ $1,000,000 ਅਤੇ ਹਰ ਸਾਲ ਕੁੱਲ $2,000,000। ਜੇ ਤੁਸੀਂ ਬੀਮੇ ਦੇ ਸਰਟੀਫ਼ਿਕੇਟ ਦੀ ਕਾਪੀ ਚਾਹੁੰਦੇ ਹੋ, ਤਾਂ ਸਾਥੋਂ ਮੰਗੋ।",
      },
      guarantee: {
        short: "ਕੁਝ ਰਹਿ ਗਿਆ? ਅਸੀਂ ਵਾਪਸ ਆਵਾਂਗੇ",
        detail:
          "ਜੇ ਸਾਡੇ ਤੋਂ ਕੁਝ ਰਹਿ ਜਾਵੇ, ਤਾਂ ਸਫ਼ਾਈ ਤੋਂ 30 ਦਿਨਾਂ ਦੇ ਅੰਦਰ ਸਾਨੂੰ ਦੱਸੋ, ਅਤੇ ਅਸੀਂ ਬਿਨਾਂ ਕਿਸੇ ਵਾਧੂ ਖਰਚੇ ਦੇ ਵਾਪਸ ਆ ਕੇ ਉਸ ਨੂੰ ਸਾਫ਼ ਕਰਾਂਗੇ।",
      },
    },
    ar: {
      travelRadius: "الواقعة على بُعد نحو 350 ميلًا من Newark",
      insurance: {
        // \u2066 and \u2069 keep each dollar amount left to right inside the
        // Arabic sentence, so "$1M" does not show as "1M$". They are invisible.
        short: "تأمين مسؤولية عامة، \u2066$1M\u2069 لكل حادث",
        detail:
          "لدينا تأمين مسؤولية عامة: \u2066$1,000,000\u2069 لكل حادث و\u2066$2,000,000\u2069 إجمالًا في السنة. اطلب منا نسخة من شهادة التأمين إن أردت.",
      },
      guarantee: {
        short: "فاتنا شيء؟ نعود إليه",
        detail:
          "إذا فاتنا شيء، أخبرنا خلال 30 يومًا من التنظيف، ونعود لتنظيفه دون أي تكلفة إضافية.",
      },
    },
    fr: {
      travelRadius: "situées à environ 350 miles de Newark",
      insurance: {
        short: "Assurance responsabilité civile, $1M par sinistre",
        detail:
          "Nous avons une assurance responsabilité civile : $1,000,000 par sinistre et $2,000,000 au total par an. Demandez-nous une copie de l'attestation d'assurance si vous le souhaitez.",
      },
      guarantee: {
        short: "Quelque chose d'oublié ? Nous revenons",
        detail:
          "Si nous avons oublié quelque chose, prévenez-nous dans les 30 jours suivant le nettoyage et nous revenons le nettoyer sans frais supplémentaires.",
      },
    },
    ru: {
      travelRadius: "в пределах примерно 350 миль от Newark",
      insurance: {
        short: "Страхование гражданской ответственности, $1 млн на случай",
        detail:
          "У нас есть страхование гражданской ответственности: $1,000,000 на один случай и $2,000,000 в сумме за год. Если хотите, попросите у нас копию страхового сертификата.",
      },
      guarantee: {
        short: "Что-то пропустили? Вернёмся",
        detail:
          "Если мы что-то пропустили, сообщите нам в течение 30 дней после чистки, и мы вернёмся и дочистим без доплаты.",
      },
    },
    uk: {
      travelRadius: "у межах приблизно 350 миль від Newark",
      insurance: {
        short: "Страхування цивільної відповідальності, $1 млн на випадок",
        detail:
          "Ми маємо страхування цивільної відповідальності: $1,000,000 на один випадок і $2,000,000 загалом за рік. Якщо бажаєте, попросіть у нас копію страхового сертифіката.",
      },
      guarantee: {
        short: "Щось пропустили? Повернемося",
        detail:
          "Якщо ми щось пропустили, повідомте нас протягом 30 днів після чищення, і ми повернемося й дочистимо без доплати.",
      },
    },
    ko: {
      travelRadius: "Newark에서 약 350마일 이내의",
      insurance: {
        short: "사고당 $1M 배상책임보험",
        detail:
          "배상책임보험에 가입되어 있습니다. 사고당 $1,000,000, 연간 총 $2,000,000까지 보장됩니다. 원하시면 보험 증명서 사본을 요청하세요.",
      },
      guarantee: {
        short: "빠뜨린 곳이 있나요? 다시 갑니다",
        detail:
          "빠뜨린 곳이 있으면 청소 후 30일 안에 알려 주세요. 추가 비용 없이 다시 가서 청소해 드립니다.",
      },
    },
  },

  // TODO(owner): real customer reviews only, copied from where they were posted.
  reviews: [],

  // TODO(owner, optional): final logo files in /public/brand.
  logoFiles: {},

  // Jacob prices by the square foot of the home. Rates set Dec 4, 2026 from
  // Bay Area price research; change any number and redeploy. Set
  // `published: false` to take every price off the live site.
  pricing: {
    published: true,
    minimumJob: 150,
    // Gutter cleaning, dollars per sq ft of the home, by stories.
    perSqFt: {
      1: 0.11,
      2: 0.13,
      3: 0.16,
    },
    homeSizes: [
      { id: "small", label: "Under 1,500 sq ft", sqft: [1000, 1500] },
      { id: "medium", label: "1,500 to 2,500 sq ft", sqft: [1500, 2500] },
      { id: "large", label: "2,500 to 3,500 sq ft", sqft: [2500, 3500] },
      { id: "xl", label: "Over 3,500 sq ft", sqft: [3500, 4500] },
    ],
    addOns: {
      "downspout-flushing": {
        label: "Downspout flushing",
        unit: "downspout",
        price: 15,
        defaultQty: 4,
      },
      "roof-edge-debris-removal": {
        label: "Roof-edge debris removal",
        unit: "home",
        price: 75,
      },
    },
    // Gutter guards, dollars per sq ft of the home, by stories. About $8.50
    // per foot of gutter on a typical home, cleaning included.
    guards: {
      perSqFt: {
        1: 0.85,
        2: 1.0,
        3: 1.2,
      },
      minimumJob: 400,
      note: "Includes cleaning the gutters first. Prices are for standard screen or mesh guards. We choose the type with you before any work starts.",
    },
    // Priced after seeing the job, in photos or in person.
    // Services with a set price are in config/offers.ts instead.
    quotedOnSite: [
      "gutter-repair",
      "permanent-lighting-installation",
      "gate-and-garage-door-repair",
      "mailbox-repair-and-replacement",
      "welding-repairs",
      "stump-grinding",
      "junk-removal",
    ],
    // Owner's minimums, Dec 8, 2026. Each job is still priced after seeing it.
    quotedMinimums: {
      "stump-grinding": 150,
      "junk-removal": 50,
    },
  },
};
