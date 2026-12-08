# Other languages

The site works in other languages two ways.

## 1. Every language: the translate button

Chinese (simplified and traditional, which covers Taiwanese and Cantonese
readers), Vietnamese, Tagalog, Hindi, Korean, Arabic, French, Portuguese,
Persian, Hebrew, Russian, Punjabi, Japanese, Khmer, Armenian and the rest
read the English pages with the translate button built into their phone or
browser (Chrome, Safari, Edge, Samsung Internet, the Google app).

The business name, phone number, email address and prices are marked
`translate="no"` (the `Keep` component in `src/components/ui/Keep.tsx`), so
those translators leave them alone instead of turning "Gutter Guys" into
words like "Chicos de la canaleta". When you add a new place on the site
that shows the phone number, a price or the name, wrap it the same way:
`<Keep>{business.phone.display}</Keep>`.

## 2. Spanish: real pages in /es

| Page | Spanish address | English page |
| --- | --- | --- |
| Home | `/es` | `/` |
| Services | `/es/servicios` | `/services` |
| Prices | `/es/precios` | `/pricing` |
| Contact | `/es/contacto` | `/contact` |

Every English page has an **Español** link at the top, in the menu and in
the footer. It opens the Spanish version of that page, or the Spanish home
page when there is none. The Spanish pages have an **English** link the
same way.

The photo quote form is in Spanish at `/es/cotizacion` (the "Pedir un
precio" buttons go there). Its words are in `src/content/es/quoteForm.ts`.
The request reaches you by email like any other, with a line saying it came
from the Spanish page; the message may be in Spanish, so use your phone's
translate button to read it. The form says you reply in English.

The booking form is still in English. On the Spanish pages its buttons say
"(en inglés)". Booking agrees to the terms, which are in English only, so a
Spanish booking page waits until the lawyer answers the question in
`docs/LEGAL_REVIEW.md`, section 20. Once it is built at `/es/reservar`,
`bookingForm: true` in `config/languages.ts` points every Spanish booking
button to it.

### You speak English only, and the pages say so

Every Spanish page says, near the top: "Hablamos inglés. Las llamadas, los
mensajes de texto y las visitas son en inglés." (We speak English. Calls,
texts and visits are in English.) The header says it too, and the build
stops if a Spanish page leaves it out. The text message button on the
Spanish pages fills in the message in English, so you can read it, and the
page tells the customer what it says.

### They stay out of Google until a Spanish speaker reads them

Claude wrote the Spanish on December 8, 2026. Nobody fluent has checked it
yet. Until someone does:

- every Spanish page is `noindex`, so Google does not list it;
- the sitemap and the English pages do not point to it;
- the footer says that if anything differs, the English page is the one
  that counts.

When a Spanish speaker you trust has read every Spanish page and you have
fixed what reads wrong, set `reviewed: true` for `es` in
`config/languages.ts`. Google can then list the pages, and each English
page tells Google about its Spanish version (hreflang).

### Where the Spanish words are

| To change | File |
| --- | --- |
| Menus, buttons, footer, the English-only note, the cookie panel | `src/content/es/ui.ts` |
| Page titles, headings and opening answers, the three steps | `src/content/es/pages.ts` |
| Service names and one-line summaries | `src/content/es/services.ts` |
| Job names and descriptions on the prices page | `src/content/es/offers.ts` |
| The re-clean promise, insurance and travel area, in Spanish | `es` near the bottom of `config/business.ts` |

Prices, the phone number and the email are never typed in Spanish files:
they come from the same config as the English pages, so they always match.
Change the re-clean promise, the insurance or the travel area in English,
and the build fails until the Spanish line in `config/business.ts` says the
same numbers. Add a service or a job, and the tests fail until it has a
Spanish name.

## Adding another language later

Copy what Spanish does: a `(xx)` folder in `src/app` with its own layout
(`<html lang>`), a folder of words in `src/content/xx/`, an entry in
`config/languages.ts`, and the same "we speak English" note. Right-to-left
languages (Arabic, Persian, Hebrew) also need `dir="rtl"` on `<html>` and a
check of every page in that direction. Ask Claude.
