import { MAX_PHOTO_BYTES, MAX_PHOTOS, NOT_SURE } from "@/lib/quoteSchema";
import type { QuoteFormWords } from "@/content/quoteForm";
import { discountNumbers } from "@/lib/seniorMilitary";
import { services } from "./services";

/**
 * The photo quote form in Russian, on /ru/quote. Same keys as the English
 * words in src/content/quoteForm.ts.
 *
 * Draft translation, Dec 9, 2026. Not yet read by a Russian speaker; see
 * docs/TRANSLATIONS.md.
 */
export const quoteForm: QuoteFormWords = {
  messages: {
    name: "Укажите ваше имя.",
    nameLong: "Имя слишком длинное.",
    phone: "Укажите 10-значный номер телефона.",
    email: "Укажите правильный адрес e-mail.",
    location: "Укажите ваш город или почтовый индекс.",
    service: "Выберите услугу.",
    messageLong: "Сообщение должно быть короче 2000 символов.",
    consent: "Отметьте галочку, чтобы мы могли связаться с вами по заявке.",
    phoneOrEmail: "Укажите телефон или e-mail, чтобы мы могли вам ответить.",
    photoCount: `Добавьте не больше ${MAX_PHOTOS} фото.`,
    photoType: "Фото должны быть в формате JPEG, PNG, WebP или HEIC.",
    photoSize: "Фото слишком большие. Добавьте фото поменьше или меньше фото.",
  },
  serviceNames: {
    ...Object.fromEntries(
      Object.entries(services).map(([slug, s]) => [slug, s.name]),
    ),
    [NOT_SURE]: "Пока не знаю",
  },
  required: "(обязательно)",
  optional: "(необязательно)",
  name: "Ваше имя",
  phone: "Телефон",
  phoneHint: "Нужен телефон или e-mail.",
  email: "E-mail",
  location: "Город или почтовый индекс",
  locationHint:
    "Адрес пока не нужен. Мы спрашиваем его только для записи на визит.",
  service: "Услуга",
  chooseService: "Выберите услугу",
  message: "Какая работа вам нужна?",
  messageHint:
    "Например: сколько в доме этажей, есть ли над крышей большие деревья, что нужно починить или какие дни вам подходят. Можно писать по-русски; мы отвечаем на английском.",
  photos: "Фото работы",
  photosOptional: `(необязательно, до ${MAX_PHOTOS})`,
  photosHint: `JPEG, PNG, WebP или HEIC, до ${MAX_PHOTO_BYTES / 1024 / 1024} МБ в сумме. Перед отправкой фото уменьшаются, и при этом из них удаляется скрытое местоположение.`,
  consentBefore: "Я даю согласие, чтобы",
  consentAfter:
    "связались со мной на английском языке по телефону, SMS или e-mail по этой заявке.",
  consentHint:
    "Мы используем ваши данные только для этой заявки и никогда не присылаем рекламу чего-то другого. Смотрите",
  privacy: "политику конфиденциальности",
  privacyHref: "/privacy",
  linkNote: "(на английском)",
  sending: "Отправка...",
  send: "Запросить цену",
  termsBefore: "Отправляя форму, вы принимаете",
  terms: "условия использования",
  termsHref: "/terms",
  checkOne: "Проверьте это поле:",
  checkMany: "Проверьте эти поля:",
  failBefore: "Позвоните по номеру",
  failAfter: "— мы запишем ваши данные по телефону, на английском.",
  rateLimited:
    "Вы отправили несколько заявок за короткое время. Подождите несколько минут или позвоните нам.",
  notSent: "Сейчас не удалось отправить вашу заявку.",
  offline: "Не удалось отправить заявку. Проверьте подключение к интернету.",
  sentHeading: "Спасибо, мы получили вашу заявку",
  sentAfterName:
    "ответят вам на английском по телефону или e-mail, которые вы указали.",
  sentUrgent: "Если срочно, позвоните по номеру",
  discount: `Мне ${discountNumbers.age} лет или больше, я военнослужащий или ветеран либо сотрудник экстренных служб`,
  discountHint: `Скидка ${discountNumbers.percent}% на разовую работу. Она не суммируется с другими скидками: вы получаете ту, что экономит больше. При визите мы можем попросить показать удостоверение.`,
};
