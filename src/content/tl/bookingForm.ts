import type { BookingWords } from "@/content/bookingForm";
import type { BookPageWords } from "@/content/i18n";
import { quoteForm } from "./quoteForm";

/**
 * The online booking form in Tagalog, on /tl/book: the form, the price box,
 * the "you are booked" screen, the customer's confirmation email and the
 * cancel page. Same keys as the English words in src/content/bookingForm.ts.
 *
 * Draft translation, Dec 8, 2026, made after Jacob said the lawyer said it
 * is OK to translate the booking form. Not yet read by a Tagalog speaker;
 * see docs/TRANSLATIONS.md. Polite "kayo/ninyo" throughout, with the
 * everyday English words people use (booking, ZIP code, email).
 */
export const bookingForm: BookingWords = {
  locale: "tl",
  required: "(kailangan)",
  optional: "(opsyonal)",
  verb: { callOrText: "tumawag o mag-text sa", call: "tumawag sa" },
  verbYou: {
    callOrText: "tatawag o magte-text sa inyo",
    call: "tatawag sa inyo",
  },
  messages: {
    name: "Ilagay ang inyong pangalan.",
    nameLong: "Masyadong mahaba ang pangalan.",
    phone: "Maglagay ng 10-digit na numero ng telepono.",
    email: "Maglagay ng tamang email address.",
    emailLong: "Masyadong mahaba ang email address.",
    street: "Ilagay ang street address ng bahay.",
    streetLong: "Masyadong mahaba ang street address.",
    city: "Ilagay ang lungsod.",
    cityLong: "Masyadong mahaba ang pangalan ng lungsod.",
    zip: "Maglagay ng 5-digit na ZIP code.",
    notesLong: "Dapat mas maikli sa 500 character ang mga tala.",
    consent: "I-check ang kahon para pumayag sa mga tuntunin sa booking.",
    slot: "Pumili ng araw at arrival window.",
    giftLong: "Masyadong mahaba ang gift certificate code.",
  },
  quote: {
    sqft: "{n} square feet",
    storyOne: "{n} palapag",
    storyMany: "{n} palapag",
    hourOne: "{n} oras",
    hourMany: "{n} oras",
    countOne: "{n} {unit}",
    countMany: "{n} {units}",
    minutes: "{n} minuto",
    join: " at ",
    homeSize: "{sqft}, {stories}",
    choiceLine: "{name}: {option}",
    countLine: "{name}, {size}",
    extraCount: "{label} ({count})",
    bundleOff: "{label}, {pct}% off",
    minimum: "Ang pinakamababang presyo bawat trabaho ay {price}",
    planOff: "{label}: {pct}% off bawat pagbisita",
    planLonger: "{label}: mas matagal sa pagitan ng mga pagbisita",
    season: "{from} hanggang {to}",
  },
  form: {
    previewStrong: "Preview lang.",
    previewBody:
      "Mga halimbawa lang ang mga oras sa ibaba, at walang naka-book o naipapadala. Magsisimula ang booking kapag naka-set up na ang kalendaryo (tingnan ang docs/BOOKING_SETUP.md).",
    checkOne: "Pakitingnan ito:",
    checkMany: "Pakitingnan ang mga ito:",
    friendStrong: "Referral ng kaibigan:",
    friendBody:
      "may {pct}% off kayo sa trabahong ito. Ibabawas ito sa total ninyo pag-book.",
    neighborStrong: "Deal para sa kapitbahay:",
    neighborBody:
      "mag-book ng trabaho sa parehong araw ng kapitbahay ninyo, sa parehong ZIP code, at may {amount} off kayong dalawa.",
    step1: "1. Ano ang kailangan ninyo?",
    serviceLegend: "Serbisyo",
    from: "Mula {price}",
    fromVisit: "Mula {price} bawat pagbisita",
    bookedSeason: ". Bina-book {season}",
    notListed: "Pagkumpuni ng gutter, gutter guard o iba pa? {link}.",
    notListedLink: "Magpadala ng litrato para sa presyo",
    step2: "2. Sabihin sa amin ang tungkol sa trabaho",
    stories: "Palapag",
    homeSize: "Laki ng bahay sa square feet",
    homeSizeHint:
      "Ang living area. Hindi sigurado? Hanapin ang address ninyo sa Zillow o Redfin, o hulaan na lang.",
    countLabel: "{label} ({units})",
    hoursHint: "{rate} bawat oras, {min} hanggang {max} oras.",
    eachHint: "{price} bawat {unit}, {min} hanggang {max} {units}.",
    firstHint: "{first} para sa unang {unit}, {each} bawat isa pagkatapos.",
    addToJob: "Idagdag sa trabaho",
    extraPerUnit: "+{price} bawat {unit}",
    extraEach: "{price} bawat isa",
    howMany: "Ilang {units}?",
    howOften: "Gaano kadalas?",
    once: "Isang beses",
    planOff: "{pct}% off bawat pagbisita",
    nearOnly: "Para lang sa mga bahay malapit sa {city}",
    prepay:
      "Bayaran nang maaga ang unang taon at makatipid ng isa pang {pct}% bawat pagbisita sa taong iyon: {visits} sa halagang {total}, babayaran sa unang pagbisita.",
    visitOne: "pagbisita",
    visitMany: "pagbisita",
    prepayRefund:
      "Kung ititigil ninyo ang plano, ibabalik namin ang bayad sa mga pagbisitang hindi pa nangyayari.",
    secondPlan:
      "May plano na kayo sa amin sa address na ito? {pct}% mas mura ang bawat plano. Makikita ito sa confirmation ninyo.",
    zipHome: "ZIP code ng bahay",
    zipProperty: "ZIP code ng property",
    zipHint: "Para sa trip fee. Wala nito sa karamihan ng Bay Area.",
    tripFeeFor: "Trip fee para sa {zip}: {fee} bawat pagbisita.",
    noTripFee: "Walang trip fee para sa {zip}.",
    step3: "3. Pumili ng araw at arrival window",
    arriveWithin:
      "Darating kami sa loob ng dalawang oras na window na pipiliin ninyo. Mga {length} ang trabaho.",
    repeatSame:
      " Ang mga susunod na pagbisita ay sa parehong araw ng linggo at parehong window.",
    finding: "Naghahanap ng bakanteng oras…",
    slotsError: "{message} Subukan ulit, o {verb} {phone}.",
    tryAgain: "Subukan ulit",
    noTimesSeason:
      "Bina-book namin ang {job} {season}, at walang bakanteng oras sa panahong iyon sa susunod na {days} araw.",
    noTimes:
      "Walang bakanteng oras para sa ganito kahabang trabaho sa susunod na {days} araw.",
    noTimesCall: "Pakiusap, {verb} {phone} at hahanap kami ng oras.",
    day: "Araw",
    dayOption: "{day} ({count})",
    timeOne: "{n} bakante",
    timeMany: "{n} bakante",
    nearby: " · malapit na kami",
    nearbyNote:
      "Ang mga araw na may “malapit na kami” ay mga araw na may trabaho na kami sa ZIP code ninyo.",
    arrivalWindow: "Arrival window",
    sooner:
      "Kailangan nang mas maaga? {link} at isisingit namin kayo kung kaya.",
    soonerLink: "I-text kami",
    step4Home: "4. Saan ang bahay, at paano namin kayo makokontak?",
    step4Property: "4. Saan ang property, at paano namin kayo makokontak?",
    step4Intro:
      "Ginagamit namin ang mga ito para makarating sa tamang lugar at para makontak kayo tungkol sa trabaho. Wala nang iba.",
    name: "Inyong pangalan",
    phone: "Telepono",
    phoneHint: "Para sa araw ng trabaho.",
    email: "Email",
    emailHint: "Para sa confirmation at cancel link ninyo.",
    street: "Street address",
    city: "Lungsod",
    notes: "May dapat ba kaming malaman?",
    notesHint:
      "Halimbawa: gate code, saan puwedeng pumarada, may alagang hayop sa bakuran, paano pumasok kung wala kayo, o anong araw ang dating ng basurahan. Puwede kayong sumulat sa Tagalog.",
    gift: "Gift certificate code",
    giftHint:
      "Mayroon kayo? Nagsisimula ang code sa GIFT. Ibabawas namin ito sa total ninyo pagkatapos ng trabaho.",
    honeypot: "Kumpanya (iwanang blangko)",
    chosen: "{job} sa {day}, arrival window {window}.",
    chosenTotal: "Total {total}",
    chosenRepeat: ", tapos bawat susunod na pagbisita {total}",
    stop: ".",
    pickTime: "Pumili ng oras sa itaas para makita ito rito.",
    nothingToPay:
      "Walang babayaran ngayon. Ito ang presyo ninyo basta tugma ang trabaho sa inilagay ninyo. Kung hindi, sasabihin namin ang bagong presyo bago magsimula, at puwede kayong tumanggi nang walang bayad.",
    remind: "I-text ako kapag oras na ulit ng {job}, mga {when} mula ngayon.",
    inAboutYear: "isang taon",
    inAboutYears: "{n} taon",
    inAboutMonths: "{n} buwan",
    remindHint:
      "Isang text lang na may link para mag-book, wala nang iba. Para dito, ang pangalan, telepono at trabaho lang ninyo ang itatabi namin.",
    discount: quoteForm.discount,
    discountHint: quoteForm.discountHint,
    consent:
      "Pumapayag ako sa {terms} at na ang {name} ay kumontak sa akin sa English sa telepono, text o email tungkol sa trabahong ito.",
    consentTerms: "mga tuntunin sa booking",
    privacy:
      "Tingnan ang aming {link} (sa English) para malaman kung paano namin ginagamit ang inyong detalye.",
    privacyLink: "patakaran sa privacy",
    booking: "Bina-book…",
    bookFor: "Mag-book sa {price}",
    book: "Mag-book",
    failed:
      "{message} Pakiusap, {verb} {phone} at kami ang magbu-book para sa inyo.",
    less: "Bawasan",
    more: "Dagdagan",
  },
  errors: {
    offer: "Pumili ng serbisyo.",
    size: "Ilagay ang laki ng bahay, mula {min} hanggang {max} square feet.",
    option: "Pumili ng laki.",
    qty: "Maglagay ng numero sa loob ng ipinakitang saklaw.",
    extra: "Pakitingnan ang bilang ng mga dagdag.",
    plan: "Piliin kung gaano kadalas.",
    planZone:
      "Ang ganito kadalas na plano ay para lang sa mga bahay malapit sa {city}. Piliin ang isang beses, o i-text kami.",
    zone: "Nasa labas ng lugar na puwedeng i-book online ang ZIP code na iyan. Tawagan o i-text kami.",
    zipHome: "Ilagay ang 5-digit na ZIP code ng bahay.",
    zipProperty: "Ilagay ang 5-digit na ZIP code ng property.",
    tooLong:
      "Masyadong malaki ang trabahong ito para sa isang araw online. Magpadala ng litrato para sa presyo.",
    taken: "Paumanhin, may nakakuha na ng oras na iyan. Pumili ng iba.",
    gift: "Hindi namin mahanap ang gift certificate code na iyan, o wala na itong balanse. Tingnan ulit ang code, o iwanang blangko at ipakita sa amin sa araw ng trabaho.",
    rate: "Masyadong maraming subok sa maikling oras. Maghintay ng ilang minuto.",
    busy: "Maraming nagbu-book ngayon. Subukan ulit.",
    notBooked: "Hindi ma-book ang trabaho ninyo sa ngayon.",
    offline: "Hindi maipadala ang booking ninyo. Tingnan ang inyong koneksyon.",
    slotsFailed: "Hindi ma-load ang mga bakanteng oras sa ngayon.",
    slotsOffline:
      "Hindi ma-load ang mga bakanteng oras. Tingnan ang inyong koneksyon.",
  },
  price: {
    empty: "Lalabas dito ang presyo ninyo kapag nailagay na ang mga detalye.",
    heading: "Ang inyong presyo",
    tripFee: "Trip fee",
    firstVisit: "Unang pagbisita",
    eachVisit: "Bawat pagbisita",
    total: "Total",
    beforeTrip: " bago ang trip fee",
    afterFirst: "Bawat pagbisita pagkatapos ng una: {price}.",
    about: "Mga {length} ng trabaho.",
  },
  savings: {
    secondPlan: "Ikalawang plano sa bahay ninyo",
    prepaid: "Taon na bayad nang maaga",
    promo: "Promo: {headline}",
    promoPlain: "Promo",
    neighbor: "Deal para sa kapitbahay",
    friend: "Referral ng kaibigan",
    credit: "Ang inyong referral credit",
    seniorMilitary: "Diskwento para sa senior, militar o first responder",
  },
  booked: {
    previewHeading: "Preview: ito ang nakikita ng customer",
    heading: "Naka-book na kayo",
    previewNote: "Walang na-book at walang naabisuhan.",
    job: "Trabaho",
    jobValue: "{name} ({size}), mga {length}",
    when: "Kailan",
    whenValue: "{day}, arrival window {window}",
    where: "Saan",
    price: "Presyo",
    includesTrip: " (kasama ang {fee} na trip fee)",
    savingOff: "{label}: {amount} off",
    plan: "Plano",
    planValue:
      "{label}, {price} bawat pagbisita, sa parehong araw ng linggo at parehong window",
    firstYear: "Unang taon",
    firstYearValue:
      "{visits} pagbisita sa halagang {total}, babayaran sa unang pagbisita. Kung ititigil ninyo ang plano, ibabalik namin ang bayad sa mga pagbisitang hindi pa nangyayari.",
    gift: "Gift certificate",
    giftValue:
      "{code}: {balance} pa ang natitira. Ibabawas namin ito sa total ninyo pagkatapos ng trabaho.",
    nothingNow:
      "Walang babayaran ngayon. Magpapadala kami ng mga litrato kapag tapos na.",
    before: "Bago kami dumating:",
    reminderStrong: "Paalala:",
    reminder:
      "magte-text kami sa inyo bandang {month}, kapag karaniwang oras na ulit ng {job}.",
    emailed:
      "In-email namin sa inyo ang mga detalyeng ito, kasama ang cancel link.",
    save: "Itabi ang mga detalyeng ito: idagdag ang trabaho sa kalendaryo ninyo at itabi ang cancel link sa ibaba.",
    addCalendar: "Idagdag sa aking kalendaryo",
    cancelPlan: "I-cancel o itigil ang aking plano",
    cancelBooking: "I-cancel ang booking na ito",
    neighborHeading: "Makatipid ng {amount} kasama ang kapitbahay",
    neighborBody:
      "Ipadala ang link na ito sa kapitbahay sa ZIP code ninyo. Kung mag-book sila ng trabaho para sa {day}, may {amount} off kayong dalawa.",
    textNeighbor: "I-text sa kapitbahay",
    copied: "Nakopya ang link",
    copyLink: "Kopyahin ang link",
    referHeading: "Magbigay ng {friend}%, makakuha ng {referrer}%",
    referBody:
      "Ipadala ang link ninyo sa isang kaibigan. Makakakuha ang kaibigan ninyo ng {friend}% off sa una nilang trabaho, at kayo ng {referrer}% off sa susunod ninyo para sa bawat kaibigang mag-book.",
    textFriend: "I-text sa kaibigan",
    copyMine: "Kopyahin ang aking link",
    change: "Para baguhin ang oras, {verb} {phone}.",
    shareNeighbor:
      "Nag-book ako sa {name} para sa {day}. Kung mag-book ka ng trabaho sa parehong araw, may {amount} off tayong dalawa: {url}",
    shareFriend:
      "Ang {name} ang gamit ko sa bahay. Mag-book gamit ang link ko at may {pct}% off ka sa una mong trabaho: {url}",
    icsSummary: "{job} sa {name}",
    icsDescription:
      "Darating ang {name} sa window na ito. {job}, {total}. Mga tanong: {phone}.",
  },
  savePrice: {
    summary: "Hindi pa handang pumili ng oras? Itabi ang presyong ito",
    intro:
      "Iwan ang pangalan ninyo at telepono o email, at ang {name} ay {verb} sa English tungkol sa presyong ito. Walang naka-book.",
    name: "Inyong pangalan",
    phone: "Telepono",
    email: "Email",
    contactHint: "Telepono o email, alinman ay puwede.",
    consent:
      "Puwedeng kumontak sa akin ang {name} sa English sa telepono, text o email tungkol sa presyong ito.",
    privacy: "Patakaran sa privacy (sa English)",
    saving: "Itinatabi…",
    save: "Itabi ang aking presyo",
    failed: "Hindi maitabi ang presyo sa ngayon. Pakiusap, {verb} {phone}.",
    sent: "Naitabi na. Ang {name} ay {verb} sa English tungkol sa presyong ito. Wala pang naka-book; bumalik at mag-book anumang oras.",
    previewSent:
      "Preview lang: walang naipadala. Sa totoong site, napupunta ang presyo sa may-ari sa email.",
  },
  email: {
    subject: "Naka-book: {job} sa {name}, {day}, {window}",
    hi: "Kumusta, {name},",
    booked: "Naka-book na ang {job} ninyo sa {name}.",
    when: "Kailan",
    where: "Saan",
    what: "Ano",
    plan: "Plano",
    whatValue: "{job} ({size})",
    planValue:
      "{label}, {price} bawat pagbisita, sa parehong araw ng linggo at parehong window",
    yourPrice: "Ang inyong presyo:",
    tripFee: "Trip fee",
    total: "Total",
    prepaidLine:
      "Babayaran sa pagbisitang ito para sa unang taon ng plano: {visits} pagbisita, {total}",
    priceNote:
      "Ito ang presyo basta tugma ang trabaho sa inilagay ninyo. Kung hindi, sasabihin namin ang bagong presyo bago magsimula, at puwede kayong tumanggi nang walang bayad.",
    prepaid:
      "Unang taon na bayad nang maaga: {visits} pagbisita hanggang {until}, {total} lahat, babayaran sa unang pagbisita. Kung ititigil ninyo ang plano, ibabalik namin ang bayad sa mga pagbisitang hindi pa nangyayari.",
    gift: "Gift certificate {code}: {balance} pa ang natitira, at ibabawas namin ito sa total ninyo pagkatapos ng trabaho.",
    before: "Bago kami dumating: {prep}",
    reminder:
      "Paalala: humingi kayo ng text kapag oras na ulit ng {job}. Ipapadala namin ito bandang {month}. Kung magbago ang isip ninyo, sabihin lang sa amin.",
    neighbor:
      "Deal para sa kapitbahay: ipadala ang link na ito sa kapitbahay sa ZIP code ninyo. Kung mag-book sila ng trabaho sa parehong araw, may {amount} off kayong dalawa: {url}",
    refer:
      "Mag-refer ng kaibigan: ipadala sa kanila ang link na ito. Makakakuha sila ng {friend}% off sa una nilang trabaho, at kayo ng {referrer}% off sa susunod ninyo: {url}",
    cancel: "Para mag-cancel, gamitin ang link na ito: {url}",
    cancelPlan:
      "Para mag-cancel o itigil ang plano ninyo, gamitin ang link na ito: {url}",
    change: "Para baguhin ang oras, {verb} {phone}.",
    translated:
      "Pagsasalin ang email na ito. Sa English ang mga tawag, text at pagbisita. Kung may hindi tugma, ang aming mga tuntunin sa English ang masusunod.",
  },
  manage: {
    loading: "Kinukuha ang booking ninyo…",
    errorHeading: "Hindi namin mabuksan ang booking na ito",
    errorBody: "{message} Puwede rin kayong {verb} {phone}.",
    missing:
      "Kulang ang booking code sa link na ito. Gamitin ang buong link mula sa confirmation ninyo.",
    tooLate:
      "Nagsimula na ang pagbisitang ito, kaya hindi na ito mai-cancel online.",
    notFound:
      "Wala ang booking na ito sa aming kalendaryo. Baka na-cancel o nailipat na.",
    rate: "Masyadong maraming subok sa maikling oras. Maghintay ng ilang minuto.",
    failed: "Hindi ma-load ang booking ninyo sa ngayon.",
    offline: "Tingnan ang inyong koneksyon at subukan ulit.",
    planStopped: "Itinigil na ang plano ninyo",
    cancelled: "Na-cancel na ang booking ninyo",
    previewNothing: "Preview lang: walang na-cancel. ",
    again: "Gusto ng ibang oras? {link} o {verb} {phone}.",
    againLink: "Mag-book ulit",
    quoteVisit: "Libreng pagbisita para sa presyo",
    previewSample: "(halimbawa sa preview)",
    cancelAndStop: "I-cancel ang pagbisitang ito at itigil ang plano ko",
    cancelBooking: "I-cancel ang booking na ito",
    cancelVisit: "I-cancel ang pagbisitang ito",
    stopPlan: "Itigil ang plano ko",
    planHeading: "Ang inyong repeat plan",
    heading: "Ang inyong booking: {what}",
    for: "Para kay",
    when: "Kailan",
    whenValue: "{day}, arrival window {window}",
    price: "Presyo",
    plan: "Plano",
    planValue: "{name}, {label}",
    over: "Nagsimula na o tapos na ang pagbisitang ito, kaya hindi ito mai-cancel online. Pakiusap, {verb} {phone}.",
    confirm: "{action}? Hindi na ito maibabalik online.",
    working: "Sandali lang…",
    yes: "Oo, ituloy",
    no: "Hindi, panatilihin",
    move: "Para ilipat sa ibang oras, {verb} {phone}.",
  },
};

/** The booking page around the form, with the booking terms in Tagalog. */
export const bookPage: BookPageWords = {
  trail: "Mag-book online",
  howHeading: "Paano gumagana ang booking",
  points: [
    "Makikita ninyo ang presyo bago mag-book, at nakalista ang bawat linya",
    "Pumili ng araw at {hours} oras na arrival window. Mga bakanteng oras lang ang ipinapakita",
    "Walang babayaran sa pag-book, at puwede kayong mag-cancel gamit ang link ninyo",
    "Kung hindi tugma ang trabaho sa inilagay ninyo, sasabihin namin ang bagong presyo bago magsimula, at puwede kayong tumanggi nang walang bayad",
  ],
  tripPoint:
    "Walang trip fee sa loob ng {near} milya mula {city}. Mas malayo: {fees}",
  tripFee: "{fee} hanggang {miles} milya",
  termsHeading: "Mga tuntunin sa booking",
  termsIntro:
    "Sa pag-book, pumapayag kayo sa mga tuntuning ito. Pagsasalin ito ng bahagi tungkol sa booking ng aming mga tuntunin ng paggamit sa English.",
  terms: [
    "Kapag nag-book kayo ng trabaho, gagawin namin ang trabahong na-book ninyo sa presyong ipinakita, basta tugma ang trabaho sa inilagay ninyo.",
    "Sa pagbisita para sa presyo, pupunta kami sa bahay ninyo, titingnan ang trabaho at bibigyan kayo ng presyo.{free} Kayo ang magpapasya pagkatapos kung ibu-book ang trabaho. Ang mga pagbisita para sa presyo ay para sa mga bahay na nasa mga {miles} milya mula {city}.",
    "Walang sinisingil sa pag-book.",
    "Pipili kayo ng {hours} oras na arrival window, at darating kami sa loob nito. Kung may magpapahuli sa amin, kokontakin namin kayo.",
    "Puwede kayong mag-cancel anumang oras bago magsimula ang arrival window ninyo, gamit ang link sa confirmation ninyo o sa {verbing}. Walang bayad ang pag-cancel.",
    "Baka kailangan naming ilipat ang pagbisita dahil sa ulan, hangin o iba pang dahilang pangkaligtasan, o tanggihan ito kung nasa labas ng aming service area ang bahay o hindi namin ginagawa ang trabaho. Kung ganoon, kokontakin namin kayo para maghanap ng ibang oras.",
    "Hindi kailangang nasa bahay kayo. Siguraduhing maaabot namin ang gutter o ang trabaho sa araw na iyon, halimbawa sa pag-iwan ng gate na bukas o paglagay ng gate code sa mga tala ninyo. Para sa trabaho sa loob ng bahay, tulad ng dryer vent o loob ng bintana, sabihin sa mga tala kung paano kami makakapasok.",
  ],
  termsFree: " Libre ang pagbisita.",
  termsVerbing: {
    callOrText: "pagtawag o pag-text sa amin",
    call: "pagtawag sa amin",
  },
  termsFull: "Basahin ang buong tuntunin ng paggamit (sa English)",
  notListedHeading: "Wala ang trabaho ninyo?",
  notListed: "{link}, o i-text ang mga ito sa {phone}.",
  notListedNoText: "{link}, o tumawag sa {phone}.",
  notListedLink: "Magpadala ng litrato para sa presyo",
};
