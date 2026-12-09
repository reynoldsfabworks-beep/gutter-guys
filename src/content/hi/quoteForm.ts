import { MAX_PHOTO_BYTES, MAX_PHOTOS, NOT_SURE } from "@/lib/quoteSchema";
import type { QuoteFormWords } from "@/content/quoteForm";
import { services } from "./services";
import { discountNumbers } from "@/lib/seniorMilitary";

/**
 * The photo quote form in Hindi, on /hi/quote. Same keys as the English
 * words in src/content/quoteForm.ts.
 *
 * Draft translation, Dec 8, 2026. Not yet read by a Hindi speaker; see
 * docs/TRANSLATIONS.md.
 */
export const quoteForm: QuoteFormWords = {
  messages: {
    name: "अपना नाम लिखें।",
    nameLong: "नाम बहुत लंबा है।",
    phone: "10 अंकों का फ़ोन नंबर लिखें।",
    email: "सही ईमेल पता लिखें।",
    location: "अपना शहर या ज़िप कोड लिखें।",
    service: "एक सेवा चुनें।",
    messageLong: "संदेश 2,000 अक्षरों से छोटा होना चाहिए।",
    consent:
      "बॉक्स पर निशान लगाएँ, ताकि हम आपके अनुरोध के बारे में आपसे संपर्क कर सकें।",
    phoneOrEmail: "हमें फ़ोन नंबर या ईमेल दें, ताकि हम आपको जवाब दे सकें।",
    photoCount: `ज़्यादा से ज़्यादा ${MAX_PHOTOS} फ़ोटो जोड़ें।`,
    photoType: "फ़ोटो JPEG, PNG, WebP या HEIC होनी चाहिए।",
    photoSize: "फ़ोटो बहुत बड़ी हैं। छोटी फ़ोटो या कम फ़ोटो जोड़ें।",
  },
  serviceNames: {
    ...Object.fromEntries(
      Object.entries(services).map(([slug, s]) => [slug, s.name]),
    ),
    [NOT_SURE]: "अभी पक्का नहीं पता",
  },
  required: "(ज़रूरी)",
  optional: "(वैकल्पिक)",
  name: "आपका नाम",
  phone: "फ़ोन",
  phoneHint: "हमें फ़ोन नंबर या ईमेल में से एक चाहिए।",
  email: "ईमेल",
  location: "शहर या ज़िप कोड",
  locationHint:
    "अभी हमें पता नहीं चाहिए। हम उसे सिर्फ़ विज़िट बुक करते समय पूछते हैं।",
  service: "सेवा",
  chooseService: "एक सेवा चुनें",
  message: "आपको कौन सा काम करवाना है?",
  messageHint:
    "जैसे: घर कितनी मंज़िल का है, छत के ऊपर बड़े पेड़ हैं या नहीं, क्या मरम्मत चाहिए या कौन से दिन ठीक रहेंगे। आप हिन्दी में लिख सकते हैं; हम अंग्रेज़ी में जवाब देंगे।",
  photos: "काम की फ़ोटो",
  photosOptional: `(वैकल्पिक, ${MAX_PHOTOS} तक)`,
  photosHint: `JPEG, PNG, WebP या HEIC, कुल ${MAX_PHOTO_BYTES / 1024 / 1024} MB तक। भेजने से पहले फ़ोटो छोटी की जाती हैं, और इससे उनमें छिपी लोकेशन भी हट जाती है।`,
  consentBefore: "मैं सहमत हूँ कि",
  consentAfter:
    "इस अनुरोध के बारे में मुझसे फ़ोन, टेक्स्ट मैसेज या ईमेल से अंग्रेज़ी में संपर्क करे।",
  consentHint:
    "हम आपकी जानकारी सिर्फ़ इस अनुरोध के लिए इस्तेमाल करते हैं, कभी दूसरी चीज़ों के विज्ञापन के लिए नहीं। देखें",
  privacy: "प्राइवेसी पॉलिसी",
  privacyHref: "/privacy",
  linkNote: "(अंग्रेज़ी में)",
  sending: "भेजा जा रहा है...",
  send: "कीमत पूछें",
  termsBefore: "भेजकर, आप इन्हें मानते हैं:",
  terms: "इस्तेमाल की शर्तें",
  termsHref: "/terms",
  checkOne: "यह जानकारी जाँचें:",
  checkMany: "ये जानकारियाँ जाँचें:",
  failBefore: "कॉल करें",
  failAfter: "और हम फ़ोन पर, अंग्रेज़ी में, आपकी जानकारी ले लेंगे।",
  rateLimited:
    "आपने थोड़े समय में कई अनुरोध भेजे। कुछ मिनट रुकें या हमें कॉल करें।",
  notSent: "आपका अनुरोध अभी नहीं भेजा जा सका।",
  offline: "आपका अनुरोध नहीं भेजा जा सका। अपना इंटरनेट कनेक्शन जाँचें।",
  sentHeading: "धन्यवाद, हमें आपका अनुरोध मिल गया",
  sentAfterName: "आपके दिए फ़ोन या ईमेल पर आपको अंग्रेज़ी में जवाब देंगे।",
  sentUrgent: "अगर जल्दी है, तो कॉल करें",
  discount: `मैं वरिष्ठ नागरिक (${discountNumbers.age} वर्ष या उससे अधिक), सक्रिय सैन्य सेवा में या पूर्व सैनिक, या फ़र्स्ट रिस्पॉन्डर हूँ`,
  discountHint: `एक बार के काम पर ${discountNumbers.percent}% की छूट। यह दूसरी छूटों के साथ नहीं जुड़ती: जिससे आपकी ज़्यादा बचत हो, वही मिलती है। काम पर आने के समय हम आपका पहचान पत्र देखने के लिए कह सकते हैं।`,
};
