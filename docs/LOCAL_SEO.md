# Local search: name, place and phone (NAP)

Google, Yelp and Facebook compare what your listings say with what your
website says. When the name, phone, area, hours and category match word for
word everywhere, Google trusts them more and you show up higher on the map.

The website reads all of these from one file, `config/business.ts`. The
title, footer, contact page, map block and structured data all come from
it, and the build fails if a page writes the phone or email any other way
(`scripts/check-html.mjs`). Change a value there, never on one page.

## The values to copy, exactly

| What                                       | Write it exactly like this                                              |
| ------------------------------------------ | ----------------------------------------------------------------------- |
| Business name                              | `Gutter Guys` (nothing added, no "LLC", no city)                        |
| Phone                                      | `(510) 371-4872`                                                        |
| Website                                    | `https://www.thegutter-guys.com`                                        |
| Email                                      | `thegutterguys2026@gmail.com`                                           |
| Location                                   | Service-area business based in `Newark, CA`. No street address shown    |
| Service area                               | The Bay Area counties and cities listed in `docs/GOOGLE_PROFILE_KIT.md` |
| Hours                                      | Open 24 hours, every day                                                |
| Primary category                           | `Gutter cleaning service`                                               |
| Opening date                               | 2024                                                                    |
| Legal name (only where a form asks for it) | `Reynolds Fabworks LLC`                                                 |

`https://www.thegutter-guys.com` (without `www`) also works: it forwards to the
`www` address. Use the `www` one so every listing matches.

## Off-site checklist (you do these; the website can't)

### Google Business Profile

- [ ] Business name is exactly `Gutter Guys`.
- [ ] Primary category is `Gutter cleaning service`. If you change it, change
      `categories.primary` in `config/business.ts` to the same words.
- [ ] Additional categories: pick from the list in
      `docs/GOOGLE_PROFILE_KIT.md`, then copy them word for word into
      `categories.additional` in `config/business.ts`.
- [ ] Address hidden (service-area business). Service areas set to your
      cities.
- [ ] Phone `(510) 371-4872`. Hours: Open 24 hours, every day.
- [ ] Website:
      `https://www.thegutter-guys.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp`
- [ ] Booking link: `https://www.thegutter-guys.com/book`
- [ ] Once the profile is verified, copy the "Ask for reviews" link into
      `googleReviewUrl` in `config/business.ts`. Until then the site's "Leave
      a Google review" button goes to `/review`.
- [ ] Optional: in Google Maps, open your profile, then Share, then Embed a
      map. Copy only the `src="..."` address into `mapEmbedUrl` in
      `config/business.ts`. Until then the map shows Newark, CA.
- [ ] Optional: copy your Google star rating and review count into
      `googleRating` (with today's date) and update it every month or so.
      The site shows it only when it is filled in.

### Yelp (yelp.com/biz/gutter-guys-newark)

- [ ] Name `Gutter Guys`, phone `(510) 371-4872`, website as above.
- [ ] Address hidden; service area set to the same cities.
- [ ] Hours: Open 24 hours. Category: the closest match to gutter cleaning.

### Facebook page

- [ ] Page name `Gutter Guys`. Category: gutter cleaning, or the nearest one.
- [ ] Phone, website, email and hours as above. Address hidden; service area
      Newark, CA and the Bay Area.

### Nextdoor and Instagram

- [ ] Nextdoor: the page address says "reynolds-fabworks-llc". Make sure the
      page's display name is `Gutter Guys`, not the LLC name.
- [ ] Instagram bio: `Gutter Guys`, `(510) 371-4872` and the website.

### Anywhere else (Angi, Thumbtack, Bing Places, Apple Business Connect)

- [ ] Same values as the table above, copied, not retyped.

## The estimate form email

Every estimate form request (home page, contact page, quote page) emails
you with the subject `Form submission from estimate form: <job>, <city>`,
and every field in the body. To filter or label them in Gmail, search for
`subject:"Form submission from estimate form"` and choose "Create filter".
The job and city come after the colon so each request gets its own thread.

The form needs these settings in Vercel (Settings, Environment Variables,
Production), then a redeploy:

| Setting            | Needed? | What                                                                                                                                                                                                       |
| ------------------ | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `RESEND_API_KEY`   | Yes     | API key from resend.com (Sending access). Until it is set, the English pages show a short form that opens a filled-in text or email to you (same subject), and the other languages show a text-or-call box |
| `QUOTE_TO_EMAIL`   | No      | Where requests go. Default: the business email                                                                                                                                                             |
| `QUOTE_FROM_EMAIL` | No      | The sender, on a domain verified in Resend. Needed only to email customers a copy                                                                                                                          |

Never paste a key into the code or a chat; it goes only in Vercel.
