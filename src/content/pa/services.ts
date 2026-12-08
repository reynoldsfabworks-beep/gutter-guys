import type { Translation } from "@/content/i18n";

/**
 * Punjabi names and one-line summaries for the services in
 * config/services.ts, keyed by slug. A service that is turned on must have
 * an entry here (tests/languages.test.ts checks).
 *
 * Draft translation, Dec 8, 2026. Not yet read by a Punjabi speaker; see
 * docs/TRANSLATIONS.md.
 */
export const services: Translation["services"] = {
  "gutter-cleaning": {
    name: "ਗਟਰਾਂ ਦੀ ਸਫ਼ਾਈ",
    summary:
      "ਅਸੀਂ ਪੱਤੇ, ਪਾਈਨ ਦੀਆਂ ਸੂਈਆਂ ਅਤੇ ਮਿੱਟੀ ਕੱਢਦੇ ਹਾਂ ਤਾਂ ਜੋ ਮੀਂਹ ਦਾ ਪਾਣੀ ਡਾਊਨਸਪਾਊਟ ਵੱਲ ਵਹੇ।",
  },
  "downspout-flushing": {
    name: "ਡਾਊਨਸਪਾਊਟ ਖੋਲ੍ਹਣਾ",
    summary:
      "ਅਸੀਂ ਡਾਊਨਸਪਾਊਟਾਂ ਅਤੇ ਉਹਨਾਂ ਦੇ ਮੋੜਾਂ ਵਿੱਚ ਫਸੀ ਰੁਕਾਵਟ ਲੱਭ ਕੇ ਕੱਢਦੇ ਹਾਂ।",
  },
  "gutter-repair": {
    name: "ਗਟਰਾਂ ਦੀ ਮੁਰੰਮਤ",
    summary: "ਅਸੀਂ ਲਟਕਦੇ ਗਟਰ, ਚੋਂਦੇ ਜੋੜ ਅਤੇ ਢਿੱਲੇ ਡਾਊਨਸਪਾਊਟ ਠੀਕ ਕਰਦੇ ਹਾਂ।",
  },
  "gutter-guard-installation": {
    name: "ਗਟਰ ਗਾਰਡ ਲਗਾਉਣਾ",
    summary: "ਅਜਿਹੇ ਕਵਰ ਜੋ ਵੱਡੇ ਪੱਤਿਆਂ ਨੂੰ ਗਟਰਾਂ ਵਿੱਚ ਜਾਣ ਨਹੀਂ ਦਿੰਦੇ।",
  },
  "roof-edge-debris-removal": {
    name: "ਛੱਤ ਦੇ ਕਿਨਾਰੇ ਦੀ ਸਫ਼ਾਈ",
    summary:
      "ਅਸੀਂ ਛੱਤ ਦੇ ਕਿਨਾਰਿਆਂ ਅਤੇ ਵੈਲੀਆਂ ਤੋਂ ਕੂੜਾ ਹਟਾਉਂਦੇ ਹਾਂ, ਇਸ ਤੋਂ ਪਹਿਲਾਂ ਕਿ ਉਹ ਗਟਰ ਵਿੱਚ ਡਿੱਗੇ।",
  },
  "window-cleaning": {
    name: "ਖਿੜਕੀਆਂ ਦੀ ਸਫ਼ਾਈ",
    summary:
      "ਅੰਦਰੋਂ ਅਤੇ ਬਾਹਰੋਂ ਸਾਫ਼ ਸ਼ੀਸ਼ੇ, ਫ਼ਰੇਮ ਅਤੇ ਸਿੱਲਾਂ, ਅਤੇ ਜੇ ਚਾਹੋ ਤਾਂ ਜਾਲੀਆਂ ਅਤੇ ਟਰੈਕ ਵੀ।",
  },
  "dryer-vent-cleaning": {
    name: "ਡ੍ਰਾਇਰ ਵੈਂਟ ਦੀ ਸਫ਼ਾਈ",
    summary: "ਅਸੀਂ ਵੈਂਟ ਡਕਟ ਵਿੱਚੋਂ ਲਿੰਟ ਕੱਢਦੇ ਹਾਂ ਤਾਂ ਜੋ ਡ੍ਰਾਇਰ ਨੂੰ ਹਵਾ ਮਿਲੇ।",
  },
  "soft-washing": {
    name: "ਸੌਫ਼ਟ ਵਾਸ਼ਿੰਗ",
    summary: "ਸਾਈਡਿੰਗ, ਸਟੱਕੋ ਅਤੇ ਲੱਕੜ ਦੀਆਂ ਵਾੜਾਂ ਲਈ ਹਲਕੇ ਦਬਾਅ ਨਾਲ ਧੁਆਈ।",
  },
  "solar-panel-cleaning": {
    name: "ਸੋਲਰ ਪੈਨਲਾਂ ਦੀ ਸਫ਼ਾਈ",
    summary:
      "ਅਸੀਂ ਤੁਹਾਡੇ ਪੈਨਲਾਂ ਤੋਂ ਧੂੜ, ਪਰਾਗ ਅਤੇ ਪੰਛੀਆਂ ਦੀਆਂ ਬਿੱਠਾਂ ਹਟਾਉਂਦੇ ਹਾਂ।",
  },
  "driveway-and-concrete-cleaning": {
    name: "ਡਰਾਈਵਵੇਅ ਅਤੇ ਕੰਕਰੀਟ ਦੀ ਸਫ਼ਾਈ",
    summary:
      "ਡਰਾਈਵਵੇਅ, ਫ਼ੁੱਟਪਾਥ ਅਤੇ ਵਿਹੜਿਆਂ ਦੀ ਪ੍ਰੈਸ਼ਰ ਵਾਸ਼ਿੰਗ, ਤੇਲ ਅਤੇ ਜੰਗਾਲ ਦੇ ਦਾਗ਼, ਅਤੇ ਸੀਲਿੰਗ।",
  },
  "yard-care-and-landscaping": {
    name: "ਯਾਰਡ ਦੀ ਦੇਖਭਾਲ",
    summary: "ਘਾਹ ਕੱਟਣਾ, ਛਾਂਟੀ, ਨਦੀਨ ਕੱਢਣਾ, ਨਵੀਂ ਮਲਚ ਅਤੇ ਪੱਤਿਆਂ ਦੀ ਸਫ਼ਾਈ।",
  },
  "artificial-turf-cleaning": {
    name: "ਨਕਲੀ ਘਾਹ ਦੀ ਸਫ਼ਾਈ",
    summary:
      "ਅਸੀਂ ਪੱਤੇ ਅਤੇ ਕੂੜਾ ਹਟਾਉਂਦੇ ਹਾਂ, ਪਾਲਤੂ ਜਾਨਵਰਾਂ ਦੀ ਬੋ ਲਈ ਟਰੀਟਮੈਂਟ ਲਗਾਉਂਦੇ ਹਾਂ ਅਤੇ ਘਾਹ ਨੂੰ ਬੁਰਸ਼ ਕਰਕੇ ਮੁੜ ਖੜ੍ਹਾ ਕਰਦੇ ਹਾਂ।",
  },
  "bbq-grill-cleaning": {
    name: "BBQ ਗਰਿੱਲ ਦੀ ਸਫ਼ਾਈ",
    summary:
      "ਅਸੀਂ ਗਰੇਟਾਂ, ਬਰਨਰਾਂ ਅਤੇ ਗਰਿੱਲ ਦੇ ਅੰਦਰਲੇ ਹਿੱਸੇ ਨੂੰ ਖੁਰਚਦੇ, ਚਿਕਨਾਈ ਹਟਾਉਂਦੇ ਅਤੇ ਰਗੜਦੇ ਹਾਂ, ਫਿਰ ਜੋੜ ਕੇ ਬਾਲ ਕੇ ਦੇਖਦੇ ਹਾਂ।",
  },
  "dumpster-area-cleaning": {
    name: "ਡੰਪਸਟਰ ਏਰੀਏ ਦੀ ਸਫ਼ਾਈ",
    summary:
      "ਕਾਰੋਬਾਰਾਂ, HOA ਅਤੇ ਅਪਾਰਟਮੈਂਟਾਂ ਲਈ ਕੂੜੇ ਦੇ ਡੰਪਸਟਰਾਂ ਅਤੇ ਉਹਨਾਂ ਦੀ ਥਾਂ ਦੀ ਪ੍ਰੈਸ਼ਰ ਵਾਸ਼ਿੰਗ।",
  },
  "holiday-light-installation": {
    name: "ਤਿਉਹਾਰਾਂ ਦੀਆਂ ਲਾਈਟਾਂ ਲਗਾਉਣਾ",
    summary:
      "ਅਸੀਂ ਛੱਤ ਦੇ ਕਿਨਾਰੇ ਤੁਹਾਡੀਆਂ ਲਾਈਟਾਂ ਲਗਾਉਂਦੇ ਹਾਂ, ਅਤੇ ਤਿਉਹਾਰਾਂ ਤੋਂ ਬਾਅਦ ਉਤਾਰ ਕੇ ਸਾਂਭ ਦਿੰਦੇ ਹਾਂ।",
  },
  "permanent-lighting-installation": {
    name: "ਪੱਕੀਆਂ ਲਾਈਟਾਂ ਲਗਾਉਣਾ",
    summary:
      "LED ਲਾਈਟਾਂ ਜੋ ਪਲੱਗ ਵਿੱਚ ਲੱਗਦੀਆਂ ਹਨ ਅਤੇ ਸਾਰਾ ਸਾਲ ਛੱਤ ਦੇ ਕਿਨਾਰੇ ਲੱਗੀਆਂ ਰਹਿੰਦੀਆਂ ਹਨ, ਹਰ ਤਿਉਹਾਰ ਅਤੇ ਹਰ ਰਾਤ ਲਈ।",
  },
  "gate-and-garage-door-repair": {
    name: "ਗੇਟ ਅਤੇ ਗੈਰਾਜ ਡੋਰ ਦੀ ਮੁਰੰਮਤ",
    summary:
      "ਅਸੀਂ ਅਜਿਹੇ ਗੇਟ, ਗੇਟ ਮੋਟਰਾਂ ਅਤੇ ਗੈਰਾਜ ਡੋਰ ਠੀਕ ਕਰਦੇ ਹਾਂ ਜੋ ਲਟਕ ਜਾਂਦੇ ਹਨ, ਅਟਕਦੇ ਹਨ ਜਾਂ ਬੰਦ ਨਹੀਂ ਹੁੰਦੇ।",
  },
  "mailbox-repair-and-replacement": {
    name: "ਮੇਲਬਾਕਸ ਦੀ ਮੁਰੰਮਤ ਅਤੇ ਬਦਲੀ",
    summary:
      "ਅਸੀਂ ਖੰਭੇ ਸਿੱਧੇ ਕਰਦੇ ਹਾਂ, ਟੁੱਟੇ ਦਰਵਾਜ਼ੇ ਅਤੇ ਝੰਡੀਆਂ ਠੀਕ ਕਰਦੇ ਹਾਂ, ਅਤੇ ਪੁਰਾਣੇ ਮੇਲਬਾਕਸ ਬਦਲਦੇ ਹਾਂ।",
  },
  "welding-repairs": {
    name: "ਵੈਲਡਿੰਗ ਨਾਲ ਮੁਰੰਮਤ",
    summary:
      "ਅਸੀਂ ਘਰ ਅਤੇ ਯਾਰਡ ਦੇ ਗੇਟ, ਰੇਲਿੰਗਾਂ, ਬਰੈਕਟਾਂ ਅਤੇ ਧਾਤ ਦੇ ਹੋਰ ਟੁੱਟੇ ਹਿੱਸੇ ਵੈਲਡ ਕਰਦੇ ਹਾਂ।",
  },
  "stump-grinding": {
    name: "ਦਰਖ਼ਤਾਂ ਦੇ ਮੁੱਢ ਪੀਸਣਾ",
    summary:
      "ਅਸੀਂ ਦਰਖ਼ਤ ਦੇ ਮੁੱਢ ਨੂੰ ਜ਼ਮੀਨ ਦੇ ਹੇਠਾਂ ਤੱਕ ਪੀਸ ਦਿੰਦੇ ਹਾਂ ਤਾਂ ਜੋ ਤੁਸੀਂ ਉੱਪਰ ਬੂਟੇ ਲਗਾ ਸਕੋ ਜਾਂ ਘਾਹ ਕੱਟ ਸਕੋ।",
  },
  "junk-removal": {
    name: "ਪੁਰਾਣਾ ਸਮਾਨ ਚੁੱਕਣਾ",
    summary:
      "ਅਸੀਂ ਪੁਰਾਣਾ ਫ਼ਰਨੀਚਰ, ਯਾਰਡ ਦਾ ਕੂੜਾ ਅਤੇ ਗੈਰਾਜ ਦਾ ਸਮਾਨ ਲੱਦ ਕੇ ਲੈ ਜਾਂਦੇ ਹਾਂ।",
  },
  handyman: {
    name: "ਮੇਨਟੇਨੈਂਸ ਦੇ ਕੰਮ",
    summary: "ਕੂੜੇਦਾਨ, ਫ਼ੁੱਟਪਾਥ, ਗ੍ਰੈਫ਼ਿਟੀ, ਛੱਤ 'ਤੇ ਕਾਈ ਅਤੇ ਹੋਰ ਕੰਮ।",
  },
};

/** Punjabi headings for the service groups on the services page. */
export const groups: Translation["groups"] = {
  gutters: "ਗਟਰ",
  home: "ਘਰ ਦੀ ਸਫ਼ਾਈ",
  concrete: "ਡਰਾਈਵਵੇਅ ਅਤੇ ਕੰਕਰੀਟ",
  yard: "ਯਾਰਡ",
  lighting: "ਲਾਈਟਾਂ",
  repairs: "ਮੁਰੰਮਤ ਅਤੇ ਸਮਾਨ ਚੁੱਕਣਾ",
};
