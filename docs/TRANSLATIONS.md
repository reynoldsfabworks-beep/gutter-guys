# Other languages

The site works in other languages two ways.

## 1. Every language: the translate button

Hindi, Korean, Punjabi, Arabic, Persian, Russian, Japanese, French,
Portuguese, Khmer, Armenian, Simplified Chinese and the rest read the
English pages with the translate button built into their phone or browser
(Chrome, Safari, Edge, Samsung Internet, the Google app).

The business name, phone number, email address and prices are marked
`translate="no"` (the `Keep` component in `src/components/ui/Keep.tsx`), so
those translators leave them alone instead of turning "Gutter Guys" into
words like "Chicos de la canaleta". When you add a new place on the site
that shows the phone number, a price or the name, wrap it the same way:
`<Keep>{business.phone.display}</Keep>`.

## 2. The four most spoken: real pages

After English, the most spoken languages at home in the Bay Area are
Spanish, Chinese, Tagalog and Vietnamese. Each has its own pages:

| Page | Spanish | Chinese | Tagalog | Vietnamese | English page |
| --- | --- | --- | --- | --- | --- |
| Home | `/es` | `/zh` | `/tl` | `/vi` | `/` |
| Services | `/es/servicios` | `/zh/services` | `/tl/services` | `/vi/services` | `/services` |
| Each service (21) | `/es/servicios/gutter-cleaning` | `/zh/services/gutter-cleaning` | `/tl/services/gutter-cleaning` | `/vi/services/gutter-cleaning` | `/services/gutter-cleaning` |
| Prices | `/es/precios` | `/zh/pricing` | `/tl/pricing` | `/vi/pricing` | `/pricing` |
| Contact | `/es/contacto` | `/zh/contact` | `/tl/contact` | `/vi/contact` | `/contact` |
| Photo quote form | `/es/cotizacion` | `/zh/quote` | `/tl/quote` | `/vi/quote` | `/quote` |
| Thank-you page | `/es/cotizacion/enviada` | `/zh/quote/sent` | `/tl/quote/sent` | `/vi/quote/sent` | `/quote/sent` |

Each service page says what the service is, what it includes and leaves
out, and its price, and links to the longer English page for the steps and
the questions and answers. The address keeps the English service name
(`gutter-cleaning`) in every language, so each page maps to the others.

The Chinese pages use **Traditional** characters (中文), which most Bay Area
Chinese families read: Cantonese and Taiwanese speakers, and San
Francisco's own city notices. Readers of Simplified characters can read
them too, or use the translate button on the English pages.

Every English page lists **Español · 中文 · Tagalog · Tiếng Việt** at the
top (on their own line on a phone), in the menu and in the footer. Each
link opens the same page in that language, or its home page when there is
none. The translated pages link back to **English** the same way, and to
the other languages in the menu and footer.

The photo quote form works in every one of these languages. A request
reaches you by email like any other, with a line saying which page it came
from ("Sent from the Vietnamese page"). The message may be in that
language, so use your phone's translate button to read it. The form says
you reply in English.

The booking form works in every one of these languages too, since
December 8, 2026, when you said the lawyer said it is OK (see
`docs/LEGAL_REVIEW.md`, section 20). It lives at `/es/reservar`,
`/zh/book`, `/tl/book` and `/vi/book`:

- the form, the price box, the save-my-price box and the "you are booked"
  screen are in the language, with the same prices as the English form
  (prices always come from `config/offers.ts`);
- the booking terms are translated point by point beside the form, with a
  link to the full English terms, which are the ones that count;
- the customer's confirmation email is in their language, and ends with a
  line saying it is a translation, that calls, texts and visits are in
  English, and that the English terms count if anything differs;
- the cancel link in that email opens the cancel page in their language
  (`/es/reservar/administrar`, `/zh/book/manage` and so on);
- your own email and the calendar on `/admin` stay in English, with a line
  saying which language they booked in ("Language: booked on the Spanish
  page").

The jobs kept off the lists (`quiet` in `config/offers.ts`) have no
translated words, so their links open the English form.

### You speak English only, and the pages say so

Every translated page says, near the top, that you speak English and that
calls, texts and visits are in English. The bar above the header says it
too, and the build stops if a translated page leaves it out. The text
message button on those pages fills in the message in English, so you can
read it, and the page tells the customer what it says.

### They are in Google, though nobody fluent has read them yet

Claude wrote all four translations on December 8, 2026. The same day you
said "just post them", so all four are listed (`listed: true` in
`config/languages.ts`):

- Google can list every translated page (except the thank-you pages);
- the sitemap includes them;
- each English page tells Google about its versions in the other
  languages (hreflang), and each translated page points back;
- the footer of every translated page says that if anything differs, the
  English page is the one that counts.

Nobody fluent has checked them yet. Google can treat poor automatic
translation as low quality, and a customer may book on what a page says,
so have someone you trust who reads the language go through its pages
when you can, starting with the booking form and its terms, the prices
and each service's "not included" list. To take a language back out of Google,
set `listed: false` for it.

### Where the words are

Each language has a folder: `src/content/es/`, `zh/`, `tl/` and `vi/`.

| To change | File in that folder |
| --- | --- |
| Menus, buttons, footer, the English-only note, the cookie panel | `ui.ts` |
| Page titles, headings and opening answers, the three steps, prices page wording | `pages.ts` |
| Service names and one-line summaries | `services.ts` |
| Each service page: opening answer, what is and is not included | `serviceDetails.ts` |
| Job names and descriptions on the prices page | `offers.ts` |
| The booking form, its email, the cancel page, and the booking terms beside the form | `bookingForm.ts` |
| Each job's sizes, add-ons, plans, "what's included" and "how to get ready" on the booking form | `bookingOffers.ts` |
| The photo quote form | `quoteForm.ts` |
| The re-clean promise, insurance and travel area | `local` near the bottom of `config/business.ts` |

The pages themselves are shared by every language, in
`src/components/intl/`, so a fix to the layout of one fixes all four.

Prices, the phone number and the email are never typed in these files:
they come from the same config as the English pages, so they always match.
Change the re-clean promise, the insurance or the travel area in English,
and the tests fail until every language's line in `config/business.ts`
says the same numbers. Add a service or a job, and the tests fail until it
has a name in all four languages. A service with an English page also
needs its page words in all four (`serviceDetails.ts`), with as many
"included" and "not included" lines as the English page.

## Adding another language later

Add an entry to `config/languages.ts`, copy one language's folder in
`src/content/` and translate it, then copy that language's `(xx)` folder in
`src/app` (a layout and six one-line page files) and change the language
code in each. TypeScript stops the build until every word is there. Korean
and Hindi would be the next most spoken. Right-to-left languages (Arabic,
Persian, Hebrew) also need `dir="rtl"` on `<html>` and a check of every
page in that direction. Ask Claude.
