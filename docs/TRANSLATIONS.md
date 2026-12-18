# Other languages

The site works in other languages two ways.

## 1. Every language: the translate button

Persian, Japanese, Portuguese, Khmer, Armenian, Simplified Chinese and the
rest read the English pages with the translate button built into their phone or browser
(Chrome, Safari, Edge, Samsung Internet, the Google app).

The business name, phone number, email address and prices are marked
`translate="no"` (the `Keep` component in `src/components/ui/Keep.tsx`), so
those translators leave them alone instead of turning "Gutter Guys" into
words like "Chicos de la canaleta". When you add a new place on the site
that shows the phone number, a price or the name, wrap it the same way:
`<Keep>{business.phone.display}</Keep>`.

## 2. Eleven languages with real pages

After English, the most spoken languages at home in the Bay Area are
Spanish, Chinese, Tagalog and Vietnamese. On December 8, 2026 you also
asked for Hindi, Punjabi and Arabic, and on December 9 for French,
Russian, Ukrainian and Korean. Each of the eleven has its own pages, under
its own folder:

| Language | Folder | Shown as |
| --- | --- | --- |
| Spanish | `/es` | Español |
| Chinese (Traditional) | `/zh` | 中文 |
| Tagalog | `/tl` | Tagalog |
| Vietnamese | `/vi` | Tiếng Việt |
| Hindi | `/hi` | हिन्दी |
| Punjabi (Gurmukhi) | `/pa` | ਪੰਜਾਬੀ |
| Arabic | `/ar` | العربية |
| French | `/fr` | Français |
| Russian | `/ru` | Русский |
| Ukrainian | `/uk` | Українська |
| Korean | `/ko` | 한국어 |

Every language has the same pages. Spanish came first, so its addresses
are in Spanish; the others use the English page names:

| Page | Spanish | Every other language (Chinese shown) | English page |
| --- | --- | --- | --- |
| Home | `/es` | `/zh` | `/` |
| Services | `/es/servicios` | `/zh/services` | `/services` |
| Each service (21) | `/es/servicios/gutter-cleaning` | `/zh/services/gutter-cleaning` | `/services/gutter-cleaning` |
| Prices | `/es/precios` | `/zh/pricing` | `/pricing` |
| Contact | `/es/contacto` | `/zh/contact` | `/contact` |
| Photo quote form | `/es/cotizacion` | `/zh/quote` | `/quote` |
| Thank-you page | `/es/cotizacion/enviada` | `/zh/quote/sent` | `/quote/sent` |
| Booking form | `/es/reservar` | `/zh/book` | `/book` |
| About | `/es/nosotros` | `/zh/about` | `/about` |
| Questions | `/es/preguntas` | `/zh/faq` | `/faq` |
| Service areas | `/es/zonas` | `/zh/service-areas` | `/service-areas` |

Each service page says what the service is, what it includes and leaves
out, and its price, and links to the longer English page for the steps and
the questions and answers. The address keeps the English service name
(`gutter-cleaning`) in every language, so each page maps to the others.

The About, Questions and Service areas pages were added on December 9,
2026. The About page tells your story and your promises from
`config/business.ts` in each language; change the English and the
translations together (the tests check that the numbers match). The
Questions page answers the questions that hold no prices or hours (how
often to clean, when to book, gutter guards and so on) and points to the
price page for the rest. The Service areas page lists every county and
city and links to the English county and city pages.

Still English only, marked "(in English)" where a translated page links to
them: the privacy policy, terms, cookie policy and accessibility page
(legal wording a lawyer should read before it is translated), the county
and city pages, the guides, and the longer English service pages.

The Chinese pages use **Traditional** characters (中文), which most Bay Area
Chinese families read: Cantonese and Taiwanese speakers, and San
Francisco's own city notices. Readers of Simplified characters can read
them too, or use the translate button on the English pages.

The Punjabi pages use **Gurmukhi** letters (ਪੰਜਾਬੀ), which Punjabi readers
from India, most of the Bay Area's Punjabi speakers, read. The Arabic pages
are Modern Standard Arabic and run **right to left**; the name, phone
number, email and prices still read left to right inside them. Dates on
the Arabic pages use the same digits as the prices (1, 2, 3).

Every English page lists **Español · 中文 · Tagalog · Tiếng Việt · हिन्दी ·
ਪੰਜਾਬੀ · العربية** at the top (on their own line on a phone), in the menu
and in the footer. Each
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
`docs/LEGAL_REVIEW.md`, section 20). Hindi, Punjabi and Arabic got it the
same day, and French, Russian, Ukrainian and Korean on December 9; tell
the lawyer about those, Korean above all (California's Civil Code 1632
names it). It lives at `/es/reservar`, `/zh/book`, `/hi/book` and so on:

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

Claude wrote the first seven translations on December 8, 2026. The same
day you said "just post them", so all of them are listed (`listed: true`
in `config/languages.ts`). Hindi, Punjabi and Arabic were listed the same
way when you asked for them, and French, Russian, Ukrainian and Korean on
December 9:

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

### Checklist for a fluent reader

Send the reader this list with the language's address (for example
`www.thegutter-guys.com/ko`). Spanish uses Spanish addresses (`/es/reservar`,
`/es/precios`, `/es/servicios`); the others keep the English ones after the
language (`/ko/book`, `/ko/pricing`, `/ko/services`). Go in this order,
since a customer can act on the first ones:

1. **Booking form and its terms** (`/book`): pick a job, then read every
   choice, the price lines, the discount box, and the booking terms beside
   the form. Does anything promise more than the English page?
2. **Prices** (`/pricing`): job names, what each price covers, the
   discount note.
3. **Each service page** (`/services/...`): above all the "not included"
   list, so nobody expects work we do not do.
4. **The photo quote form** (`/quote`) and **contact page** (`/contact`).
5. **About, Questions and Service areas**, then the home page.

Ask them to mark three things: words that are wrong, words that sound
machine-made or rude, and anything that says something the English page
does not. Send their notes to Claude with the language name. Once the
fixes are in, the comment above that language in `config/languages.ts`
should say who checked it and when.

### Where the words are

Each language has a folder: `src/content/es/`, `zh/`, `tl/`, `vi/`, `hi/`,
`pa/`, `ar/`, `fr/`, `ru/`, `uk/` and `ko/`.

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
| About, Questions and Service areas pages, and the senior, military and first responder discount | `infoPages.ts` |
| The re-clean promise, insurance and travel area | `local` near the bottom of `config/business.ts` |

The pages themselves are shared by every language, in
`src/components/intl/`, so a fix to the layout of one fixes them all.

Prices, the phone number and the email are never typed in these files:
they come from the same config as the English pages, so they always match.
Change the re-clean promise, the insurance or the travel area in English,
and the tests fail until every language's line in `config/business.ts`
says the same numbers. Add a service or a job, and the tests fail until it
has a name in every language. A service with an English page also needs
its page words in every language (`serviceDetails.ts`), with as many
"included" and "not included" lines as the English page.

### Letters and fonts

Hindi, Punjabi and Arabic letters are not in the site's two fonts, so
those pages also load Noto Sans Devanagari, Noto Sans Gurmukhi or Noto
Sans Arabic (`src/lib/fontsHi.ts`, `fontsPa.ts` and `fontsAr.ts`). Russian
and Ukrainian headings use the
site's heading font, which has Cyrillic letters; their text loads Noto
Sans for Cyrillic. Korean, like Chinese, uses the phone's or computer's
own font. Chrome has no Punjabi month and day names built in, so the
Punjabi pages spell dates out themselves (`src/lib/localDates.ts`).

Big numbers (square feet, window counts) follow each language's habit:
"2 500" in French, Russian and Ukrainian, "2.500" in Vietnamese, "2,500"
in the rest. Prices stay "$2,500" everywhere, since they are dollars. French
also puts a no-break space before `?`, `!`, `:` and `%`, as French readers
expect.

## Adding another language later

Add an entry to `config/languages.ts`, copy one language's folder in
`src/content/` and translate it, then copy that language's `(xx)` folder in
`src/app` (a layout and the one-line page files) and change the language
code in each. TypeScript stops the build until every word is there, and
the tests stop it until the travel area, insurance and re-clean promise
lines in `config/business.ts` say the same numbers. Another right-to-left language (Persian, Hebrew) copies
the Arabic layout (`dir: "rtl"`); a new alphabet also needs its font, in
a file of its own in `src/lib` (like `fontsAr.ts`) that only that
language's layout imports. In `src/lib/fonts.ts` it would make every
English page download it, and the build check stops that. Ask Claude.
