import type { Translation } from "@/content/i18n";

/**
 * Words used across the Ukrainian pages: header, menu, footer, buttons, the
 * phone bar, the analytics choice panel and the no-JavaScript form replies.
 * Page text is in src/content/uk/pages.ts.
 *
 * Draft translation, Dec 9, 2026. Not yet read by a Ukrainian speaker; see
 * docs/TRANSLATIONS.md. Polite "ви" throughout. Counted words are written
 * with a colon ("Час: 3") so they never need Ukrainian plural endings.
 */
export const ui: Translation["ui"] = {
  skipLink: "Перейти до основного вмісту",
  homeLabel: "головна сторінка",
  tagline: "Водостоки та догляд за домом",
  menu: "Меню",
  mainNavLabel: "Основне",
  newTab: "(відкриється в новій вкладці)",
  nav: { services: "Послуги", pricing: "Ціни", contact: "Контакти" },
  englishOnly: {
    short: "Обслуговування англійською",
    full: "Ми розмовляємо англійською мовою. Дзвінки, повідомлення та візити — англійською.",
    detail:
      "На цих сторінках можна переглянути ціни. Якщо ви напишете нам SMS, текст уже буде англійською, щоб ми могли його прочитати.",
  },
  translationNote:
    "Ці сторінки — переклад нашого англомовного сайту. Якщо є розбіжності, діє англійська версія.",
  call: "Зателефонувати",
  callUs: "Зателефонуйте за номером",
  text: "SMS",
  textPhotos: "Надішліть нам фото в SMS",
  seePrice: "Дізнатися ціну",
  seeMyPrice: "Дізнатися мою ціну",
  bookOnline: "Ціни та запис",
  getQuote: "Запитати ціну",
  sendPhotos: "Надіслати фото й дізнатися ціну",
  inEnglish: "(англійською)",
  from: "Від",
  quoted: "Після огляду",
  moreInfo: "Докладніше",
  textBodyNote:
    "Повідомлення вже написане англійською: «Добрий день, хочу дізнатися ціну. Ось фото роботи». Просто додайте фото й надішліть.",
  openAlways: "Працюємо цілодобово, без вихідних",
  callBarLabel: "Зателефонувати, написати або дізнатися ціну",
  breadcrumbHome: "Головна",
  otherLanguages: "Інші мови",
};

export const footer: Translation["footer"] = {
  based:
    "Ми знаходимося в {city}, {state}. Працюємо в районі затоки Сан-Франциско та в містах {radius}.",
  basedNoRadius:
    "Ми знаходимося в {city}, {state}. Працюємо в районі затоки Сан-Франциско та в сусідніх округах.",
  textAt: "Пишіть SMS на номер",
  pages: "Сторінки українською",
  english: "Сторінки англійською",
  englishLinks: [
    { href: "/privacy", label: "Політика конфіденційності" },
    { href: "/terms", label: "Умови" },
    { href: "/cookies", label: "Політика щодо cookie" },
    { href: "/accessibility", label: "Доступність" },
  ],
  findUs: "Ми в інтернеті",
  rights:
    "Чищення водостоків і вікон та догляд за домом у районі затоки Сан-Франциско.",
  cookieSettings: "Налаштування cookie",
};

export const consent: Translation["consent"] = {
  heading: "Можна врахувати ваш візит?",
  body: "Ми використовуємо Vercel Web Analytics, щоб розуміти, які сторінки корисні. Без cookie, без стеження на інших сайтах, і цей інструмент ніколи не бачить, що ви вводите.",
  countedNow: " Зараз ваші візити враховуються.",
  notCountedNow: " Зараз ваші візити не враховуються.",
  policy: "Політика щодо cookie (англійською)",
  yes: "Враховувати мій візит",
  no: "Не враховувати мій візит",
};

export const server: Translation["server"] = {
  notSent: "Вашу заявку не надіслано",
  fix: "Деякі дані потрібно виправити",
  back: "Повернутися до форми",
  or: "або зателефонуйте за номером",
  unavailable: "Онлайн-заявки зараз недоступні.",
};
