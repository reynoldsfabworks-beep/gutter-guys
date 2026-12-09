import type { Translation } from "@/content/i18n";

/**
 * Words used across the Russian pages: header, menu, footer, buttons, the
 * phone bar, the analytics choice panel and the no-JavaScript form replies.
 * Page text is in src/content/ru/pages.ts.
 *
 * Draft translation, Dec 9, 2026. Not yet read by a Russian speaker; see
 * docs/TRANSLATIONS.md. Polite "вы" throughout. Counted words are written
 * with a colon ("Время: 3") so they never need Russian plural endings.
 */
export const ui: Translation["ui"] = {
  skipLink: "Перейти к основному содержанию",
  homeLabel: "главная страница",
  tagline: "Водостоки и уход за домом",
  menu: "Меню",
  mainNavLabel: "Основное",
  newTab: "(откроется в новой вкладке)",
  nav: { services: "Услуги", pricing: "Цены", contact: "Контакты" },
  englishOnly: {
    short: "Обслуживание на английском",
    full: "Мы говорим на английском языке. Звонки, сообщения и визиты — на английском.",
    detail:
      "На этих страницах можно посмотреть цены. Если вы напишете нам SMS, текст уже будет на английском, чтобы мы могли его прочитать.",
  },
  translationNote:
    "Эти страницы — перевод нашего англоязычного сайта. Если есть расхождения, действует английская версия.",
  call: "Позвонить",
  callUs: "Позвоните по номеру",
  text: "SMS",
  textPhotos: "Отправьте нам фото по SMS",
  seePrice: "Узнать цену",
  seeMyPrice: "Узнать мою цену",
  bookOnline: "Цены и запись",
  getQuote: "Запросить цену",
  sendPhotos: "Отправить фото и узнать цену",
  inEnglish: "(на английском)",
  from: "От",
  quoted: "После осмотра",
  moreInfo: "Подробнее",
  textBodyNote:
    "Сообщение уже написано на английском: «Здравствуйте, хочу узнать цену. Вот фото работы». Просто добавьте фото и отправьте.",
  openAlways: "Работаем круглосуточно, без выходных",
  callBarLabel: "Позвонить, написать или узнать цену",
  breadcrumbHome: "Главная",
  otherLanguages: "Другие языки",
};

export const footer: Translation["footer"] = {
  based:
    "Мы находимся в {city}, {state}. Работаем в районе залива Сан-Франциско и в городах {radius}.",
  basedNoRadius:
    "Мы находимся в {city}, {state}. Работаем в районе залива Сан-Франциско и в соседних округах.",
  textAt: "Пишите SMS на номер",
  pages: "Страницы на русском",
  english: "Страницы на английском",
  englishLinks: [
    { href: "/privacy", label: "Политика конфиденциальности" },
    { href: "/terms", label: "Условия" },
    { href: "/cookies", label: "Политика в отношении cookie" },
    { href: "/accessibility", label: "Доступность" },
  ],
  findUs: "Мы в интернете",
  rights:
    "Чистка водостоков и окон и уход за домом в районе залива Сан-Франциско.",
  cookieSettings: "Настройки cookie",
};

export const consent: Translation["consent"] = {
  heading: "Можно учесть ваше посещение?",
  body: "Мы используем Vercel Web Analytics, чтобы понимать, какие страницы полезны. Без cookie, без отслеживания на других сайтах, и этот инструмент никогда не видит, что вы вводите.",
  countedNow: " Сейчас ваши посещения учитываются.",
  notCountedNow: " Сейчас ваши посещения не учитываются.",
  policy: "Политика в отношении cookie (на английском)",
  yes: "Учитывать моё посещение",
  no: "Не учитывать моё посещение",
};

export const server: Translation["server"] = {
  notSent: "Ваша заявка не отправлена",
  fix: "Некоторые данные нужно исправить",
  back: "Вернуться к форме",
  or: "или позвоните по номеру",
  unavailable: "Онлайн-заявки сейчас недоступны.",
};
