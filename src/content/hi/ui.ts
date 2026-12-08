import type { Translation } from "@/content/i18n";

/**
 * Words used across the Hindi pages: header, menu, footer, buttons, the
 * phone bar, the analytics choice panel and the no-JavaScript form replies.
 * Page text is in src/content/hi/pages.ts.
 *
 * Draft translation, Dec 8, 2026. Not yet read by a Hindi speaker; see
 * docs/TRANSLATIONS.md. Everyday Hindi with "आप", keeping the English words
 * Bay Area families use for this work (गटर, टेक्स्ट, बुक).
 */
export const ui: Translation["ui"] = {
  skipLink: "मुख्य सामग्री पर जाएँ",
  homeLabel: "होम पेज",
  tagline: "गटर और घर की देखभाल",
  menu: "मेनू",
  mainNavLabel: "मुख्य",
  newTab: "(नए टैब में खुलता है)",
  nav: { services: "सेवाएँ", pricing: "कीमतें", contact: "संपर्क" },
  englishOnly: {
    short: "हम अंग्रेज़ी में बात करते हैं",
    full: "हम अंग्रेज़ी बोलते हैं। कॉल, टेक्स्ट मैसेज और विज़िट अंग्रेज़ी में होते हैं।",
    detail:
      "आप इन पेजों पर कीमतें देख सकते हैं। अगर आप हमें टेक्स्ट करते हैं, तो मैसेज पहले से अंग्रेज़ी में लिखा होता है ताकि हम उसे पढ़ सकें।",
  },
  translationNote:
    "ये पेज हमारी अंग्रेज़ी वेबसाइट का अनुवाद हैं। अगर कुछ मेल नहीं खाता, तो अंग्रेज़ी पेज पर लिखी बात मान्य होगी।",
  call: "कॉल करें",
  callUs: "कॉल करें",
  text: "टेक्स्ट",
  textPhotos: "हमें फ़ोटो टेक्स्ट करें",
  seePrice: "कीमत देखें",
  seeMyPrice: "मेरी कीमत देखें",
  bookOnline: "कीमतें देखें और बुक करें",
  getQuote: "कीमत पूछें",
  sendPhotos: "कीमत के लिए फ़ोटो भेजें",
  inEnglish: "(अंग्रेज़ी में)",
  from: "शुरुआती कीमत",
  quoted: "देखकर कीमत",
  moreInfo: "और जानकारी",
  textBodyNote:
    "मैसेज पहले से अंग्रेज़ी में लिखा है: “नमस्ते, मुझे कीमत चाहिए। काम की फ़ोटो ये रहीं।” बस फ़ोटो जोड़ें और भेज दें।",
  openAlways: "24 घंटे, सातों दिन खुला",
  callBarLabel: "कॉल करें, टेक्स्ट करें या कीमत देखें",
  breadcrumbHome: "होम",
  otherLanguages: "दूसरी भाषाएँ",
};

export const footer: Translation["footer"] = {
  based:
    "{city}, {state} में स्थित। हम सैन फ़्रांसिस्को बे एरिया में और {radius} के शहरों में काम करते हैं।",
  basedNoRadius:
    "{city}, {state} में स्थित। हम सैन फ़्रांसिस्को बे एरिया और आस-पास की काउंटियों में काम करते हैं।",
  textAt: "टेक्स्ट करें",
  pages: "हिन्दी पेज",
  english: "अंग्रेज़ी पेज",
  englishLinks: [
    { href: "/about", label: "हमारे बारे में" },
    { href: "/faq", label: "अक्सर पूछे जाने वाले सवाल" },
    { href: "/service-areas", label: "हम किन शहरों में काम करते हैं" },
    { href: "/privacy", label: "गोपनीयता नीति" },
    { href: "/terms", label: "शर्तें" },
    { href: "/cookies", label: "कुकी नीति" },
    { href: "/accessibility", label: "सुलभता" },
  ],
  findUs: "हमें ऑनलाइन खोजें",
  rights:
    "सैन फ़्रांसिस्को बे एरिया में गटर और खिड़कियों की सफ़ाई और घर की देखभाल।",
  cookieSettings: "कुकी सेटिंग्स",
};

export const consent: Translation["consent"] = {
  heading: "क्या हम आपकी विज़िट गिनें?",
  body: "हम Vercel Web Analytics से देखते हैं कि कौन-से पेज लोगों के काम आते हैं। कोई कुकी नहीं, दूसरी साइटों पर कोई ट्रैकिंग नहीं, और यह कभी नहीं देखता कि आप क्या लिखते हैं।",
  countedNow: " अभी आपकी विज़िट गिनी जा रही हैं।",
  notCountedNow: " अभी आपकी विज़िट नहीं गिनी जा रही हैं।",
  policy: "कुकी नीति पढ़ें (अंग्रेज़ी में)",
  yes: "मेरी विज़िट गिनें",
  no: "मेरी विज़िट न गिनें",
};

export const server: Translation["server"] = {
  notSent: "आपका अनुरोध नहीं भेजा गया",
  fix: "कुछ जानकारी ठीक करनी है",
  back: "फ़ॉर्म पर वापस जाएँ",
  or: "या कॉल करें",
  unavailable: "ऑनलाइन अनुरोध अभी उपलब्ध नहीं हैं।",
};
