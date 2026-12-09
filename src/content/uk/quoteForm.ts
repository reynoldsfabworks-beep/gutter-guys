import { MAX_PHOTO_BYTES, MAX_PHOTOS, NOT_SURE } from "@/lib/quoteSchema";
import type { QuoteFormWords } from "@/content/quoteForm";
import { discountNumbers } from "@/lib/seniorMilitary";
import { services } from "./services";

/**
 * The photo quote form in Ukrainian, on /uk/quote. Same keys as the English
 * words in src/content/quoteForm.ts.
 *
 * Draft translation, Dec 9, 2026. Not yet read by a Ukrainian speaker; see
 * docs/TRANSLATIONS.md.
 */
export const quoteForm: QuoteFormWords = {
  messages: {
    name: "Вкажіть ваше ім'я.",
    nameLong: "Ім'я задовге.",
    phone: "Вкажіть 10-значний номер телефону.",
    email: "Вкажіть правильну адресу e-mail.",
    location: "Вкажіть ваше місто або поштовий індекс.",
    service: "Виберіть послугу.",
    messageLong: "Повідомлення має бути коротшим за 2000 символів.",
    consent: "Поставте позначку, щоб ми могли зв'язатися з вами щодо заявки.",
    phoneOrEmail: "Вкажіть телефон або e-mail, щоб ми могли вам відповісти.",
    photoCount: `Додайте не більше ${MAX_PHOTOS} фото.`,
    photoType: "Фото мають бути у форматі JPEG, PNG, WebP або HEIC.",
    photoSize: "Фото завеликі. Додайте менші фото або меншу кількість.",
  },
  serviceNames: {
    ...Object.fromEntries(
      Object.entries(services).map(([slug, s]) => [slug, s.name]),
    ),
    [NOT_SURE]: "Поки не знаю",
  },
  required: "(обов'язково)",
  optional: "(необов'язково)",
  name: "Ваше ім'я",
  phone: "Телефон",
  phoneHint: "Потрібен телефон або e-mail.",
  email: "E-mail",
  location: "Місто або поштовий індекс",
  locationHint:
    "Адреса поки не потрібна. Ми питаємо її лише для запису на візит.",
  service: "Послуга",
  chooseService: "Виберіть послугу",
  message: "Яка робота вам потрібна?",
  messageHint:
    "Наприклад: скільки в будинку поверхів, чи є над дахом великі дерева, що потрібно полагодити або які дні вам підходять. Можна писати українською; ми відповідаємо англійською.",
  photos: "Фото роботи",
  photosOptional: `(необов'язково, до ${MAX_PHOTOS})`,
  photosHint: `JPEG, PNG, WebP або HEIC, до ${MAX_PHOTO_BYTES / 1024 / 1024} МБ разом. Перед надсиланням фото зменшуються, і з них видаляється приховане місцезнаходження.`,
  consentBefore: "Я даю згоду, щоб",
  consentAfter:
    "зв'язалися зі мною англійською мовою телефоном, SMS або e-mail щодо цієї заявки.",
  consentHint:
    "Ми використовуємо ваші дані лише для цієї заявки й ніколи не надсилаємо рекламу чогось іншого. Дивіться",
  privacy: "політику конфіденційності",
  privacyHref: "/privacy",
  linkNote: "(англійською)",
  sending: "Надсилання...",
  send: "Запитати ціну",
  termsBefore: "Надсилаючи форму, ви приймаєте",
  terms: "умови використання",
  termsHref: "/terms",
  checkOne: "Перевірте це поле:",
  checkMany: "Перевірте ці поля:",
  failBefore: "Зателефонуйте за номером",
  failAfter: "— ми запишемо ваші дані телефоном, англійською.",
  rateLimited:
    "Ви надіслали кілька заявок за короткий час. Зачекайте кілька хвилин або зателефонуйте нам.",
  notSent: "Зараз не вдалося надіслати вашу заявку.",
  offline: "Не вдалося надіслати заявку. Перевірте підключення до інтернету.",
  sentHeading: "Дякуємо, ми отримали вашу заявку",
  sentAfterName:
    "відповідять вам англійською на телефон або e-mail, які ви вказали.",
  sentUrgent: "Якщо терміново, зателефонуйте за номером",
  discount: `Мені ${discountNumbers.age} років або більше, я військовослужбовець чи ветеран або працівник екстрених служб`,
  discountHint: `Знижка ${discountNumbers.percent}% на разову роботу. Вона не поєднується з іншими знижками: ви отримуєте ту, що заощаджує більше. Під час візиту ми можемо попросити показати посвідчення.`,
};
