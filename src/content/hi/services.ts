import type { Translation } from "@/content/i18n";

/**
 * Hindi names and one-line summaries for the services in
 * config/services.ts, keyed by slug. A service that is turned on must have
 * an entry here (tests/languages.test.ts checks).
 *
 * Draft translation, Dec 8, 2026. Not yet read by a Hindi speaker; see
 * docs/TRANSLATIONS.md.
 */
export const services: Translation["services"] = {
  "gutter-cleaning": {
    name: "गटर की सफ़ाई",
    summary:
      "हम पत्ते, पाइन की सुइयाँ और मिट्टी निकालते हैं ताकि बारिश का पानी डाउनस्पाउट की ओर बहे।",
  },
  "downspout-flushing": {
    name: "डाउनस्पाउट खोलना",
    summary: "हम डाउनस्पाउट और उनके मोड़ों में फँसी रुकावट ढूँढकर निकालते हैं।",
  },
  "gutter-repair": {
    name: "गटर की मरम्मत",
    summary: "हम लटके हुए गटर, टपकते जोड़ और ढीले डाउनस्पाउट ठीक करते हैं।",
  },
  "gutter-guard-installation": {
    name: "गटर गार्ड लगाना",
    summary: "ऐसे कवर जो बड़े पत्तों को गटर में जाने नहीं देते।",
  },
  "roof-edge-debris-removal": {
    name: "छत के किनारे की सफ़ाई",
    summary:
      "हम छत के किनारों और वैली से कचरा हटाते हैं, इससे पहले कि वह गटर में गिरे।",
  },
  "window-cleaning": {
    name: "खिड़कियों की सफ़ाई",
    summary:
      "अंदर और बाहर से साफ़ शीशे, फ़्रेम और सिल, और चाहें तो जालियाँ और ट्रैक भी।",
  },
  "dryer-vent-cleaning": {
    name: "ड्रायर वेंट की सफ़ाई",
    summary: "हम वेंट डक्ट से लिंट (रोएँ) निकालते हैं ताकि ड्रायर को हवा मिले।",
  },
  "soft-washing": {
    name: "सॉफ़्ट वॉशिंग",
    summary: "साइडिंग, स्टको और लकड़ी की बाड़ के लिए हल्के दबाव से धुलाई।",
  },
  "solar-panel-cleaning": {
    name: "सोलर पैनल की सफ़ाई",
    summary: "हम आपके पैनलों से धूल, पराग और पक्षियों की बीट हटाते हैं।",
  },
  "driveway-and-concrete-cleaning": {
    name: "ड्राइववे और कंक्रीट की सफ़ाई",
    summary:
      "ड्राइववे, फ़ुटपाथ और आँगन की प्रेशर वॉशिंग, तेल और जंग के दाग़, और सीलिंग।",
  },
  "yard-care-and-landscaping": {
    name: "यार्ड की देखभाल",
    summary: "घास काटना, छँटाई, खरपतवार निकालना, नई मल्च और पत्तों की सफ़ाई।",
  },
  "artificial-turf-cleaning": {
    name: "आर्टिफ़िशियल घास की सफ़ाई",
    summary:
      "हम पत्ते और कचरा हटाते हैं, पालतू जानवरों की गंध के लिए ट्रीटमेंट लगाते हैं और घास को ब्रश करके फिर से खड़ा करते हैं।",
  },
  "bbq-grill-cleaning": {
    name: "BBQ ग्रिल की सफ़ाई",
    summary:
      "हम ग्रेट, बर्नर और ग्रिल के अंदर का हिस्सा खुरचते, चिकनाई हटाते और रगड़ते हैं, फिर उसे जोड़कर जलाकर देखते हैं।",
  },
  "dumpster-area-cleaning": {
    name: "डंपस्टर एरिया की सफ़ाई",
    summary:
      "कारोबारों, HOA और अपार्टमेंट के लिए कचरे के डंपस्टर और उनकी जगह की प्रेशर वॉशिंग।",
  },
  "holiday-light-installation": {
    name: "त्योहारों की लाइटें लगाना",
    summary:
      "हम छत के किनारे आपकी लाइटें लगाते हैं, और त्योहारों के बाद उतारकर रख देते हैं।",
  },
  "permanent-lighting-installation": {
    name: "स्थायी लाइटें लगाना",
    summary:
      "LED लाइटें जो प्लग में लगती हैं और सालभर छत के किनारे लगी रहती हैं, हर त्योहार और हर रात के लिए।",
  },
  "gate-and-garage-door-repair": {
    name: "गेट और गैराज डोर की मरम्मत",
    summary:
      "हम ऐसे गेट, गेट मोटर और गैराज डोर ठीक करते हैं जो लटक जाते हैं, अटकते हैं या बंद नहीं होते।",
  },
  "mailbox-repair-and-replacement": {
    name: "मेलबॉक्स की मरम्मत और बदलाव",
    summary:
      "हम पोल सीधे करते हैं, टूटे दरवाज़े और झंडियाँ ठीक करते हैं, और पुराने मेलबॉक्स बदलते हैं।",
  },
  "welding-repairs": {
    name: "वेल्डिंग से मरम्मत",
    summary:
      "हम घर और यार्ड के गेट, रेलिंग, ब्रैकेट और धातु के दूसरे टूटे हिस्से वेल्ड करते हैं।",
  },
  "stump-grinding": {
    name: "पेड़ के ठूँठ पीसना",
    summary:
      "हम पेड़ के ठूँठ को ज़मीन के नीचे तक पीस देते हैं ताकि आप ऊपर पौधे लगा सकें या घास काट सकें।",
  },
  "junk-removal": {
    name: "पुराना सामान हटाना",
    summary:
      "हम पुराना फ़र्नीचर, यार्ड का कचरा और गैराज का सामान लादकर ले जाते हैं।",
  },
  handyman: {
    name: "मेंटेनेंस के काम",
    summary: "कचरे के डिब्बे, फ़ुटपाथ, ग्रैफ़िटी, छत पर काई और दूसरे काम।",
  },
};

/** Hindi headings for the service groups on the services page. */
export const groups: Translation["groups"] = {
  gutters: "गटर",
  home: "घर की सफ़ाई",
  concrete: "ड्राइववे और कंक्रीट",
  yard: "यार्ड",
  lighting: "लाइटें",
  repairs: "मरम्मत और सामान हटाना",
};
