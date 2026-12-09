import type { Translation } from "@/content/i18n";

/**
 * Russian names and one-line summaries for the services in
 * config/services.ts, keyed by slug. A service that is turned on must have
 * an entry here (tests/languages.test.ts checks), so a new service never shows
 * up in English on the Russian pages.
 *
 * Draft translation, Dec 9, 2026. Not yet read by a Russian speaker; see
 * docs/TRANSLATIONS.md.
 */
export const services: Translation["services"] = {
  "gutter-cleaning": {
    name: "Чистка водостоков",
    summary:
      "Убираем листья, хвою и грязь, чтобы дождевая вода стекала в водосточные трубы.",
  },
  "downspout-flushing": {
    name: "Прочистка водосточных труб",
    summary: "Находим и убираем засоры в водосточных трубах и их коленах.",
  },
  "gutter-repair": {
    name: "Ремонт водостоков",
    summary:
      "Чиним провисшие желоба, протекающие стыки и отходящие водосточные трубы.",
  },
  "gutter-guard-installation": {
    name: "Установка защитных сеток на водостоки",
    summary: "Сетки, которые не пускают крупные листья в желоба.",
  },
  "roof-edge-debris-removal": {
    name: "Очистка края крыши",
    summary: "Убираем мусор с края и ендов крыши, пока он не попал в желоба.",
  },
  "window-cleaning": {
    name: "Мойка окон",
    summary:
      "Чистые стёкла, рамы и подоконники внутри и снаружи, а по желанию также москитные сетки и направляющие.",
  },
  "dryer-vent-cleaning": {
    name: "Чистка вентиляции сушильной машины",
    summary:
      "Убираем ворс из вытяжного канала, чтобы сушильная машина нормально дышала.",
  },
  "soft-washing": {
    name: "Мягкая мойка",
    summary: "Бережная мойка сайдинга, штукатурки и деревянных заборов.",
  },
  "solar-panel-cleaning": {
    name: "Чистка солнечных панелей",
    summary: "Убираем с панелей пыль, пыльцу и птичий помёт.",
  },
  "driveway-and-concrete-cleaning": {
    name: "Чистка подъездных дорожек и бетона",
    summary:
      "Мойка под давлением, пятна масла и ржавчины и пропитка для дорожек, тротуаров и патио.",
  },
  "yard-care-and-landscaping": {
    name: "Уход за садом",
    summary:
      "Стрижка газона, обрезка, прополка, свежая мульча и уборка листьев.",
  },
  "artificial-turf-cleaning": {
    name: "Чистка искусственного газона",
    summary:
      "Убираем листья и мусор, устраняем запах от животных и расчёсываем газон, чтобы ворс поднялся.",
  },
  "bbq-grill-cleaning": {
    name: "Чистка гриля",
    summary:
      "Очищаем, обезжириваем и оттираем решётки, горелки и гриль изнутри, затем собираем его и проверяем розжиг.",
  },
  "dumpster-area-cleaning": {
    name: "Мойка площадок для мусорных баков",
    summary:
      "Мойка под давлением мусорных баков и площадок для бизнеса, ТСЖ (HOA) и многоквартирных домов.",
  },
  "holiday-light-installation": {
    name: "Установка праздничной подсветки",
    summary:
      "Развешиваем гирлянды по краю крыши, а после праздников снимаем и складываем их.",
  },
  "permanent-lighting-installation": {
    name: "Установка постоянной подсветки",
    summary:
      "Светодиоды, которые круглый год остаются на краю крыши, на каждый праздник и каждый вечер.",
  },
  "gate-and-garage-door-repair": {
    name: "Ремонт ворот и гаражных дверей",
    summary:
      "Чиним ворота, приводы ворот и гаражные двери, которые провисают, заедают или не закрываются.",
  },
  "mailbox-repair-and-replacement": {
    name: "Ремонт и замена почтовых ящиков",
    summary:
      "Выпрямляем столбы, чиним дверцы и флажки и меняем изношенные ящики.",
  },
  "welding-repairs": {
    name: "Сварочный ремонт",
    summary:
      "Свариваем сломанные ворота, перила, кронштейны и другие металлические детали дома и двора.",
  },
  "stump-grinding": {
    name: "Измельчение пней",
    summary:
      "Измельчаем пни ниже уровня земли, чтобы на этом месте можно было сажать или косить.",
  },
  "junk-removal": {
    name: "Вывоз мусора",
    summary:
      "Грузим и вывозим старую мебель, садовый мусор и всё, что загромождает гараж.",
  },
  handyman: {
    name: "Мелкие работы",
    summary:
      "Мусорные баки, тротуары, граффити, мох на крыше и другие мелкие работы.",
  },
};

/** Russian headings for the service groups on the services page. */
export const groups: Translation["groups"] = {
  gutters: "Водостоки",
  home: "Чистка дома",
  concrete: "Дорожки и бетон",
  yard: "Сад",
  lighting: "Освещение",
  repairs: "Ремонт и вывоз мусора",
};
