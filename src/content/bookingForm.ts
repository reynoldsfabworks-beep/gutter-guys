import { bookingMessages, type BookingMessageKey } from "@/lib/bookingSchema";
import { quoteWordsEn, type QuoteWords } from "@/lib/jobPrice";
import type { QuoteMessageKey } from "@/lib/quoteSchema";
import { quoteFormEn as quoteForm } from "@/content/quoteForm";

/**
 * The words on the online booking form, its price box, the "you are booked"
 * screen, the save-my-price box, the customer's confirmation email and the
 * page that cancels a booking. English here; each language has its own in
 * src/content/<lang>/bookingForm.ts with every key (TypeScript checks, and
 * tests/languages.test.ts checks the {braces} match).
 *
 * Words in {braces} are filled in when shown: {price}, {phone}, {name} (the
 * business name) and so on. Keep the braces as they are when translating.
 * Plain strings only, so the words can be handed to the browser.
 */
export type BookingWords = {
  /** For dates and times: "en-US", "es-US", "zh-Hant", "hi-IN", "ar-u-nu-latn" and so on. */
  locale: string;
  required: string;
  optional: string;
  /** "Please {verb} {phone}": the verb, for when texting is on or off. */
  verb: { callOrText: string; call: string };
  /** "{name} will {verb} you": for when texting is on or off. */
  verbYou: { callOrText: string; call: string };
  messages: Record<BookingMessageKey, string>;
  /**
   * The save-my-price box uses the photo quote form's checks: their
   * messages in the language (the language's quoteForm.messages). Left out
   * in English.
   */
  quoteMessages?: Record<QuoteMessageKey, string>;
  /** Words in prices and job sizes (src/lib/jobPrice.ts). */
  quote: QuoteWords;
  form: {
    previewStrong: string;
    previewBody: string;
    checkOne: string;
    checkMany: string;
    friendStrong: string;
    /** {pct} */
    friendBody: string;
    neighborStrong: string;
    /** {amount} */
    neighborBody: string;
    step1: string;
    serviceLegend: string;
    /** {price} */
    from: string;
    fromVisit: string;
    /** After the price, for seasonal jobs. {season} */
    bookedSeason: string;
    /** {link} */
    notListed: string;
    notListedLink: string;
    step2: string;
    stories: string;
    homeSize: string;
    homeSizeHint: string;
    /** "Length of fence (feet)". {label} {units} */
    countLabel: string;
    /** {rate} {min} {max} */
    hoursHint: string;
    /** {price} {unit} {min} {max} {units} */
    eachHint: string;
    /** {first} {unit} {each} */
    firstHint: string;
    addToJob: string;
    /** {price} {unit} */
    extraPerUnit: string;
    /** {price} */
    extraEach: string;
    /** {units} */
    howMany: string;
    howOften: string;
    once: string;
    /** {pct} */
    planOff: string;
    /** {city} */
    nearOnly: string;
    /** {pct} {visits} {total} */
    prepay: string;
    /** Counted with the price words' countOne and countMany. */
    visitOne: string;
    visitMany: string;
    prepayRefund: string;
    /** {pct} */
    secondPlan: string;
    zipHome: string;
    zipProperty: string;
    zipHint: string;
    /** {zip} {fee} */
    tripFeeFor: string;
    /** {zip} */
    noTripFee: string;
    step3: string;
    /** {length} */
    arriveWithin: string;
    repeatSame: string;
    finding: string;
    /** {message} {verb} {phone} */
    slotsError: string;
    tryAgain: string;
    /** {job} {season} {days} */
    noTimesSeason: string;
    /** {days} */
    noTimes: string;
    /** {verb} {phone} */
    noTimesCall: string;
    day: string;
    /** {day} {count} */
    dayOption: string;
    /** {n} */
    timeOne: string;
    timeMany: string;
    nearby: string;
    nearbyNote: string;
    arrivalWindow: string;
    /** {link} */
    sooner: string;
    soonerLink: string;
    step4Home: string;
    step4Property: string;
    step4Intro: string;
    name: string;
    phone: string;
    phoneHint: string;
    email: string;
    emailHint: string;
    street: string;
    city: string;
    notes: string;
    notesHint: string;
    gift: string;
    giftHint: string;
    honeypot: string;
    /** {job} {day} {window} */
    chosen: string;
    /** {total} */
    chosenTotal: string;
    /** {total} */
    chosenRepeat: string;
    /** What ends a sentence: "." unless the language uses another mark. */
    stop: string;
    pickTime: string;
    nothingToPay: string;
    /** {job} {when} */
    remind: string;
    inAboutYear: string;
    /** {n} */
    inAboutYears: string;
    inAboutMonths: string;
    remindHint: string;
    /** The senior, military and first responder box (same words as the quote form). */
    discount: string;
    discountHint: string;
    /** {terms} {name} */
    consent: string;
    consentTerms: string;
    /** {link} */
    privacy: string;
    privacyLink: string;
    booking: string;
    /** {price} */
    bookFor: string;
    book: string;
    /** {message} {verb} {phone} */
    failed: string;
    less: string;
    more: string;
  };
  errors: {
    offer: string;
    /** {min} {max} */
    size: string;
    option: string;
    qty: string;
    extra: string;
    plan: string;
    /** {city} */
    planZone: string;
    zone: string;
    zipHome: string;
    zipProperty: string;
    tooLong: string;
    taken: string;
    gift: string;
    rate: string;
    busy: string;
    notBooked: string;
    offline: string;
    slotsFailed: string;
    slotsOffline: string;
  };
  price: {
    empty: string;
    heading: string;
    tripFee: string;
    firstVisit: string;
    eachVisit: string;
    total: string;
    beforeTrip: string;
    /** {price} */
    afterFirst: string;
    /** {length} */
    about: string;
  };
  /** Discounts in the price list. */
  savings: {
    secondPlan: string;
    prepaid: string;
    /** {headline}: the owner's own words for the promotion. */
    promo: string;
    promoPlain: string;
    neighbor: string;
    friend: string;
    credit: string;
    seniorMilitary: string;
  };
  booked: {
    previewHeading: string;
    heading: string;
    previewNote: string;
    job: string;
    /** {name} {size} {length} */
    jobValue: string;
    when: string;
    /** {day} {window} */
    whenValue: string;
    where: string;
    price: string;
    /** {fee} */
    includesTrip: string;
    /** {label} {amount} */
    savingOff: string;
    plan: string;
    /** {label} {price} */
    planValue: string;
    firstYear: string;
    /** {visits} {total} */
    firstYearValue: string;
    gift: string;
    /** {code} {balance} */
    giftValue: string;
    nothingNow: string;
    before: string;
    reminderStrong: string;
    /** {month} {job} */
    reminder: string;
    emailed: string;
    save: string;
    addCalendar: string;
    cancelPlan: string;
    cancelBooking: string;
    /** {amount} */
    neighborHeading: string;
    /** {day} {amount} */
    neighborBody: string;
    textNeighbor: string;
    copied: string;
    copyLink: string;
    /** {friend} {referrer} */
    referHeading: string;
    referBody: string;
    textFriend: string;
    copyMine: string;
    /** {verb} {phone} */
    change: string;
    /** {name} {day} {amount} {url} */
    shareNeighbor: string;
    /** {name} {pct} {url} */
    shareFriend: string;
    /** {job} {name} */
    icsSummary: string;
    /** {name} {job} {total} {phone} */
    icsDescription: string;
  };
  savePrice: {
    summary: string;
    /** {name} {verb} */
    intro: string;
    name: string;
    phone: string;
    email: string;
    contactHint: string;
    /** {name} */
    consent: string;
    privacy: string;
    saving: string;
    save: string;
    /** {verb} {phone} */
    failed: string;
    /** {name} {verb} */
    sent: string;
    previewSent: string;
  };
  /** The customer's confirmation email. Plain text. */
  email: {
    /** {job} {name} {day} {window} */
    subject: string;
    /** {name}: the customer's name. */
    hi: string;
    /** {job} {name} */
    booked: string;
    when: string;
    where: string;
    what: string;
    plan: string;
    /** {job} {size} */
    whatValue: string;
    /** {label} {price} */
    planValue: string;
    yourPrice: string;
    tripFee: string;
    total: string;
    /** {visits} {total} */
    prepaidLine: string;
    priceNote: string;
    /** {visits} {until} {total} */
    prepaid: string;
    /** {code} {balance} */
    gift: string;
    /** {prep} */
    before: string;
    /** {job} {month} */
    reminder: string;
    /** {amount} {url} */
    neighbor: string;
    /** {friend} {referrer} {url} */
    refer: string;
    /** {url} */
    cancel: string;
    cancelPlan: string;
    /** {verb} {phone} */
    change: string;
    /** A last line in translated emails; empty in English. */
    translated: string;
  };
  manage: {
    loading: string;
    errorHeading: string;
    /** {message} {verb} {phone} */
    errorBody: string;
    missing: string;
    tooLate: string;
    notFound: string;
    rate: string;
    failed: string;
    offline: string;
    planStopped: string;
    cancelled: string;
    previewNothing: string;
    /** {link} {verb} {phone} */
    again: string;
    againLink: string;
    quoteVisit: string;
    previewSample: string;
    cancelAndStop: string;
    cancelBooking: string;
    cancelVisit: string;
    stopPlan: string;
    planHeading: string;
    /** {what} */
    heading: string;
    for: string;
    when: string;
    /** {day} {window} */
    whenValue: string;
    price: string;
    plan: string;
    /** {name} {label} */
    planValue: string;
    /** {verb} {phone} */
    over: string;
    /** {action} */
    confirm: string;
    working: string;
    yes: string;
    no: string;
    /** {verb} {phone} */
    move: string;
  };
};

export const bookingEn: BookingWords = {
  locale: "en-US",
  required: "(required)",
  optional: "(optional)",
  verb: { callOrText: "call or text", call: "call" },
  verbYou: { callOrText: "call or text", call: "call" },
  messages: bookingMessages,
  quote: quoteWordsEn,
  form: {
    previewStrong: "Preview only.",
    previewBody:
      "The times below are samples and nothing is booked or sent. Booking goes live once the calendar is set up (see docs/BOOKING_SETUP.md).",
    checkOne: "Please check this:",
    checkMany: "Please check these:",
    friendStrong: "Friend referral:",
    friendBody:
      "you get {pct}% off this job. It comes off your total when you book.",
    neighborStrong: "Neighbor deal:",
    neighborBody:
      "book a job for the same day as your neighbor, in the same ZIP code, and you each get {amount} off.",
    step1: "1. What do you need?",
    serviceLegend: "Service",
    from: "From {price}",
    fromVisit: "From {price} a visit",
    bookedSeason: ". Booked {season}",
    notListed: "Gutter repair, gutter guards or anything else? {link}.",
    notListedLink: "Send photos for a price",
    step2: "2. Tell us about the job",
    stories: "Stories",
    homeSize: "Home size in square feet",
    homeSizeHint:
      "The living area. Not sure? Look up your address on Zillow or Redfin, or use your best guess.",
    countLabel: "{label} ({units})",
    hoursHint: "{rate} an hour, {min} to {max} hours.",
    eachHint: "{price} a {unit}, {min} to {max} {units}.",
    firstHint: "{first} for the first {unit}, {each} each after that.",
    addToJob: "Add to the job",
    extraPerUnit: "+{price} a {unit}",
    extraEach: "{price} each",
    howMany: "How many {units}?",
    howOften: "How often?",
    once: "One time",
    planOff: "{pct}% off each visit",
    nearOnly: "For homes near {city} only",
    prepay:
      "Pay for the first year up front and save another {pct}% on every visit that year: {visits} for {total}, paid at the first visit.",
    visitOne: "visit",
    visitMany: "visits",
    prepayRefund:
      "If you stop the plan, we refund the visits you have not had.",
    secondPlan:
      "Already have a plan with us at this address? Each plan costs {pct}% less. It shows in your confirmation.",
    zipHome: "ZIP code of the home",
    zipProperty: "ZIP code of the property",
    zipHint: "For the trip fee. Most of the Bay Area has none.",
    tripFeeFor: "Trip fee for {zip}: {fee} a visit.",
    noTripFee: "No trip fee for {zip}.",
    step3: "3. Pick a day and arrival window",
    arriveWithin:
      "We arrive within the two-hour window you pick. The job takes about {length}.",
    repeatSame: " Repeat visits come back on the same weekday and window.",
    finding: "Finding open times…",
    slotsError: "{message} Please try again, or {verb} {phone}.",
    tryAgain: "Try again",
    noTimesSeason:
      "We book {job} for {season}, and there are no open times in that stretch in the next {days} days.",
    noTimes: "No open times for a job this long in the next {days} days.",
    noTimesCall: "Please {verb} {phone} and we will find a time.",
    day: "Day",
    dayOption: "{day} ({count})",
    timeOne: "{n} time",
    timeMany: "{n} times",
    nearby: " · already nearby",
    nearbyNote:
      "Days marked “already nearby” are days we already have a job in your ZIP code.",
    arrivalWindow: "Arrival window",
    sooner: "Need it sooner? {link} and we will fit you in if we can.",
    soonerLink: "Text us",
    step4Home: "4. Where is the home, and how do we reach you?",
    step4Property: "4. Where is the property, and how do we reach you?",
    step4Intro:
      "We use these to come to the right place and to reach you about the job. Nothing else.",
    name: "Your name",
    phone: "Phone",
    phoneHint: "For the day of the job.",
    email: "Email",
    emailHint: "For your confirmation and cancel link.",
    street: "Street address",
    city: "City",
    notes: "Anything we should know?",
    notesHint:
      "For example: a gate code, where to park, pets in the yard, how to get in if you will not be home, or which day your trash is picked up.",
    gift: "Gift certificate code",
    giftHint:
      "Have one? Its code starts with GIFT. We take it off your total when we finish.",
    honeypot: "Company (leave this empty)",
    chosen: "{job} on {day}, arrival window {window}.",
    chosenTotal: "Total {total}",
    chosenRepeat: ", then every repeat visit {total}",
    stop: ".",
    pickTime: "Pick a time above to see it here.",
    nothingToPay:
      "Nothing to pay now. This is your price as long as the job matches what you entered. If it does not, we tell you the new price before we start, and you can say no at no charge.",
    remind: "Text me when my {job} is due again, in about {when}.",
    inAboutYear: "a year",
    inAboutYears: "{n} years",
    inAboutMonths: "{n} months",
    remindHint:
      "One text with a link to book, nothing else. We keep only your name, phone number and the job for it.",
    discount: quoteForm.discount,
    discountHint: quoteForm.discountHint,
    consent:
      "I agree to the {terms} and that {name} may contact me by phone, text or email about this job.",
    consentTerms: "booking terms",
    privacy: "See our {link} for how we use your details.",
    privacyLink: "privacy policy",
    booking: "Booking…",
    bookFor: "Book it for {price}",
    book: "Book it",
    failed: "{message} Please {verb} {phone} and we will book you in.",
    less: "Less",
    more: "More",
  },
  errors: {
    offer: "Please choose a service.",
    size: "Please enter the home's size, between {min} and {max} sq ft.",
    option: "Please choose a size.",
    qty: "Please enter a number in the range shown.",
    extra: "Please check the number for the extras.",
    plan: "Please choose how often.",
    planZone:
      "Repeat plans this often are only for homes near {city}. Pick one time, or text us.",
    zone: "That ZIP code is outside the area we can book online. Please call or text us.",
    zipHome: "Please enter the 5-digit ZIP code of the home.",
    zipProperty: "Please enter the 5-digit ZIP code of the property.",
    tooLong:
      "This job is too big for one day online. Please send photos for a price.",
    taken: "Sorry, that time was just taken. Please pick another.",
    gift: "We could not find that gift certificate code, or nothing is left on it. Check the code, or leave it blank and show it to us at the job.",
    rate: "Too many tries in a short time. Please wait a few minutes.",
    busy: "Lots of people are booking right now. Please try again.",
    notBooked: "Your job could not be booked right now.",
    offline: "Your booking could not be sent. Please check your connection.",
    slotsFailed: "Open times could not be loaded right now.",
    slotsOffline:
      "Open times could not be loaded. Please check your connection.",
  },
  price: {
    empty: "Your price shows here as soon as the details are filled in.",
    heading: "Your price",
    tripFee: "Trip fee",
    firstVisit: "First visit",
    eachVisit: "Each visit",
    total: "Total",
    beforeTrip: " before any trip fee",
    afterFirst: "Each visit after the first: {price}.",
    about: "About {length} of work.",
  },
  savings: {
    secondPlan: "Second plan at your home",
    prepaid: "Year paid up front",
    promo: "Promotion: {headline}",
    promoPlain: "Promotion",
    neighbor: "Neighbor deal",
    friend: "Friend referral",
    credit: "Your referral credit",
    seniorMilitary: "Senior, military or first responder discount",
  },
  booked: {
    previewHeading: "Preview: this is what customers see",
    heading: "You are booked",
    previewNote: "Nothing was booked and no one was notified.",
    job: "Job",
    jobValue: "{name} ({size}), about {length}",
    when: "When",
    whenValue: "{day}, arrival window {window}",
    where: "Where",
    price: "Price",
    includesTrip: " (includes a {fee} trip fee)",
    savingOff: "{label}: {amount} off",
    plan: "Plan",
    planValue: "{label}, {price} each visit, on the same weekday and window",
    firstYear: "First year",
    firstYearValue:
      "{visits} visits for {total}, paid at the first visit. If you stop the plan, we refund the visits you have not had.",
    gift: "Gift certificate",
    giftValue:
      "{code}: {balance} left. We take it off your total when we finish.",
    nothingNow: "Nothing to pay now. We send you photos when we finish.",
    before: "Before we come:",
    reminderStrong: "Reminder:",
    reminder:
      "we will text you around {month}, when your {job} is usually due again.",
    emailed: "We emailed these details to you, with a link to cancel.",
    save: "Please save these details: add the job to your calendar, and keep the cancel link below.",
    addCalendar: "Add to my calendar",
    cancelPlan: "Cancel or stop my plan",
    cancelBooking: "Cancel this booking",
    neighborHeading: "Save {amount} with a neighbor",
    neighborBody:
      "Send this link to a neighbor in your ZIP code. If they book a job for {day}, you each get {amount} off.",
    textNeighbor: "Text it to a neighbor",
    copied: "Link copied",
    copyLink: "Copy the link",
    referHeading: "Give {friend}%, get {referrer}%",
    referBody:
      "Send your link to a friend. They get {friend}% off their first job, and you get {referrer}% off your next one for each friend who books.",
    textFriend: "Text it to a friend",
    copyMine: "Copy my link",
    change: "To change the time, {verb} {phone}.",
    shareNeighbor:
      "I booked {name} for {day}. Book a job the same day and we each get {amount} off: {url}",
    shareFriend:
      "I use {name} for my home. Book with my link and you get {pct}% off your first job: {url}",
    icsSummary: "{job} with {name}",
    icsDescription:
      "{name} arrives in this window. {job}, {total}. Questions: {phone}.",
  },
  savePrice: {
    summary: "Not ready to pick a time? Save this price",
    intro:
      "Leave your name and a phone number or email, and {name} will {verb} you about this price. Nothing is booked.",
    name: "Your name",
    phone: "Phone",
    email: "Email",
    contactHint: "A phone number or an email is enough.",
    consent: "{name} may contact me by phone, text or email about this price.",
    privacy: "Privacy policy",
    saving: "Saving…",
    save: "Save my price",
    failed: "The price could not be saved right now. Please {verb} {phone}.",
    sent: "Saved. {name} will {verb} you about this price. Nothing is booked yet; you can come back and book any time.",
    previewSent:
      "Preview only: nothing was sent. On the live site, the price is emailed to the owner.",
  },
  email: {
    subject: "Booked: {job} with {name}, {day}, {window}",
    hi: "Hi {name},",
    booked: "Your {job} with {name} is booked.",
    when: "When",
    where: "Where",
    what: "What",
    plan: "Plan",
    whatValue: "{job} ({size})",
    planValue: "{label}, {price} each visit, same weekday and window",
    yourPrice: "Your price:",
    tripFee: "Trip fee",
    total: "Total",
    prepaidLine:
      "Paid at this visit for the plan's first year: {visits} visits, {total}",
    priceNote:
      "This is the price as long as the job matches what you entered. If it does not, we tell you the new price before we start, and you can say no at no charge.",
    prepaid:
      "First year paid up front: {visits} visits through {until}, {total} in all, paid at the first visit. If you stop the plan, we refund the visits you have not had.",
    gift: "Gift certificate {code}: it has {balance} left, and we take it off your total when we finish.",
    before: "Before we come: {prep}",
    reminder:
      "Reminder: you asked for a text when your {job} is due again. We will send it around {month}. If you change your mind, just tell us.",
    neighbor:
      "Neighbor deal: send this link to a neighbor in your ZIP code. If they book a job for the same day, you each get {amount} off: {url}",
    refer:
      "Refer a friend: send them this link. They get {friend}% off their first job, and you get {referrer}% off your next one: {url}",
    cancel: "To cancel, use this link: {url}",
    cancelPlan: "To cancel or stop your plan, use this link: {url}",
    change: "To change the time, {verb} {phone}.",
    translated: "",
  },
  manage: {
    loading: "Loading your booking…",
    errorHeading: "We could not open this booking",
    errorBody: "{message} You can also {verb} {phone}.",
    missing:
      "This link is missing its booking code. Please use the full link from your confirmation.",
    tooLate:
      "This visit has already started, so it can no longer be cancelled online.",
    notFound:
      "This booking is not on our calendar. It may have been cancelled or moved.",
    rate: "Too many tries in a short time. Please wait a few minutes.",
    failed: "Your booking could not be loaded right now.",
    offline: "Please check your connection and try again.",
    planStopped: "Your plan is stopped",
    cancelled: "Your booking is cancelled",
    previewNothing: "Preview only: nothing was cancelled. ",
    again: "Want a new time? {link} or {verb} {phone}.",
    againLink: "Book again",
    quoteVisit: "Free quote visit",
    previewSample: "(preview sample)",
    cancelAndStop: "Cancel this visit and stop my plan",
    cancelBooking: "Cancel this booking",
    cancelVisit: "Cancel this visit",
    stopPlan: "Stop my plan",
    planHeading: "Your repeat plan",
    heading: "Your booking: {what}",
    for: "For",
    when: "When",
    whenValue: "{day}, arrival window {window}",
    price: "Price",
    plan: "Plan",
    planValue: "{name}, {label}",
    over: "This visit has started or is over, so it can no longer be cancelled online. Please {verb} {phone}.",
    confirm: "{action}? This cannot be undone online.",
    working: "Working…",
    yes: "Yes, go ahead",
    no: "No, keep it",
    move: "To move it to another time, {verb} {phone}.",
  },
};

/**
 * Lower-cases the first letter of a job name inside a sentence ("your gutter
 * cleaning"), leaving words in capitals alone ("BBQ", "TV").
 */
export const lowerFirst = (s: string): string =>
  /^\p{Lu}\p{Ll}/u.test(s) ? s[0].toLowerCase() + s.slice(1) : s;
