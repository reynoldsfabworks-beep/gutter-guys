import type { Translation } from "@/content/i18n";

/**
 * Ukrainian names and one-line summaries for the services in
 * config/services.ts, keyed by slug. A service that is turned on must have
 * an entry here (tests/languages.test.ts checks), so a new service never shows
 * up in English on the Ukrainian pages.
 *
 * Draft translation, Dec 9, 2026. Not yet read by a Ukrainian speaker; see
 * docs/TRANSLATIONS.md.
 */
export const services: Translation["services"] = {
  "gutter-cleaning": {
    name: "Чищення водостоків",
    summary:
      "Прибираємо листя, хвою й бруд, щоб дощова вода стікала у водостічні труби.",
  },
  "downspout-flushing": {
    name: "Прочищення водостічних труб",
    summary:
      "Знаходимо й прибираємо засмічення у водостічних трубах та їхніх колінах.",
  },
  "gutter-repair": {
    name: "Ремонт водостоків",
    summary:
      "Лагодимо жолоби, що провисли, стики, що протікають, і водостічні труби, що відходять.",
  },
  "gutter-guard-installation": {
    name: "Встановлення захисних сіток на водостоки",
    summary: "Сітки, які не пускають велике листя в жолоби.",
  },
  "roof-edge-debris-removal": {
    name: "Очищення краю даху",
    summary:
      "Прибираємо сміття з краю та ендов даху, поки воно не потрапило в жолоби.",
  },
  "window-cleaning": {
    name: "Миття вікон",
    summary:
      "Чисте скло, рами й підвіконня всередині та зовні, а за бажанням також москітні сітки й напрямні.",
  },
  "dryer-vent-cleaning": {
    name: "Чищення вентиляції сушильної машини",
    summary:
      "Прибираємо ворс із витяжного каналу, щоб сушильна машина нормально дихала.",
  },
  "soft-washing": {
    name: "М'яке миття",
    summary: "Дбайливе миття сайдингу, штукатурки та дерев'яних парканів.",
  },
  "solar-panel-cleaning": {
    name: "Чищення сонячних панелей",
    summary: "Прибираємо з панелей пил, пилок і пташиний послід.",
  },
  "driveway-and-concrete-cleaning": {
    name: "Чищення під'їзних доріжок і бетону",
    summary:
      "Миття під тиском, плями оливи та іржі й просочення для доріжок, тротуарів і патіо.",
  },
  "yard-care-and-landscaping": {
    name: "Догляд за садом",
    summary:
      "Стрижка газону, обрізка, прополювання, свіжа мульча й прибирання листя.",
  },
  "artificial-turf-cleaning": {
    name: "Чищення штучного газону",
    summary:
      "Прибираємо листя й сміття, усуваємо запах від тварин і розчісуємо газон, щоб ворс піднявся.",
  },
  "bbq-grill-cleaning": {
    name: "Чищення гриля",
    summary:
      "Очищуємо, знежирюємо й відтираємо решітки, пальники та гриль усередині, потім збираємо його й перевіряємо розпалювання.",
  },
  "dumpster-area-cleaning": {
    name: "Миття майданчиків для сміттєвих баків",
    summary:
      "Миття під тиском сміттєвих баків і майданчиків для бізнесу, ОСББ (HOA) та багатоквартирних будинків.",
  },
  "holiday-light-installation": {
    name: "Встановлення святкового освітлення",
    summary:
      "Розвішуємо гірлянди по краю даху, а після свят знімаємо й складаємо їх.",
  },
  "permanent-lighting-installation": {
    name: "Встановлення постійного освітлення",
    summary:
      "Світлодіоди, які цілий рік залишаються на краю даху, на кожне свято й щовечора.",
  },
  "gate-and-garage-door-repair": {
    name: "Ремонт воріт і гаражних дверей",
    summary:
      "Лагодимо ворота, приводи воріт і гаражні двері, які провисають, заїдають або не зачиняються.",
  },
  "mailbox-repair-and-replacement": {
    name: "Ремонт і заміна поштових скриньок",
    summary:
      "Вирівнюємо стовпчики, лагодимо дверцята й прапорці та міняємо зношені скриньки.",
  },
  "welding-repairs": {
    name: "Зварювальний ремонт",
    summary:
      "Зварюємо зламані ворота, поручні, кронштейни та інші металеві деталі дому й двору.",
  },
  "stump-grinding": {
    name: "Подрібнення пнів",
    summary:
      "Подрібнюємо пні нижче рівня землі, щоб на цьому місці можна було садити або косити.",
  },
  "junk-removal": {
    name: "Вивезення сміття",
    summary:
      "Вантажимо й вивозимо старі меблі, садове сміття та все, що захаращує гараж.",
  },
  handyman: {
    name: "Дрібні роботи",
    summary:
      "Сміттєві баки, тротуари, графіті, мох на даху та інші дрібні роботи.",
  },
};

/** Ukrainian headings for the service groups on the services page. */
export const groups: Translation["groups"] = {
  gutters: "Водостоки",
  home: "Чищення дому",
  concrete: "Доріжки й бетон",
  yard: "Сад",
  lighting: "Освітлення",
  repairs: "Ремонт і вивезення сміття",
};
