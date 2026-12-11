# Site audit (search engines)

Last run: December 11, 2026, on https://www.thegutter-guys.com.

The checks follow the audit steps of the seo-god skill
(github.com/AKCodez/seo-god): broken links first, then titles and
descriptions, then noindex, canonical and orphan pages, then thin pages,
headings and image alt text, then speed. Its crawler (OpenSEO, run in
Docker) started, but from the cloud machine this run used it could not reach
the internet (it fetched nothing), so a small crawler did the same checks
from the home page and the sitemap, and Google's Lighthouse test measured
speed. OpenSEO works on a computer with ordinary internet access.

## What was checked

- 711 addresses: 447 pages, plus 264 links with a `?` part (for example
  `/quote?service=...`). Every `?` link points search engines to its plain
  page or is kept out of search.
- 444 addresses in the sitemap.

## All clear

- No broken links, no error pages, no redirect chains, no broken images or
  files.
- Every page has a title and a description, and exactly one main heading.
- No skipped heading levels. Every image has alt text.
- Every page is 3 clicks or fewer from the home page.
- Every page in the sitemap can be found in search; the only page kept out is
  `/review` (a link that sends customers to Google reviews), on purpose.
- No thin pages once words are counted correctly for each language. The
  shortest are Korean pages at about 210 to 245 words, which is normal for
  Korean.
- Speed (Lighthouse, phone settings, live site): 93 to 97 out of 100 on the
  home, quote, pricing, contact, gutter cleaning, window cleaning, service
  areas, Fremont and Spanish home pages. The main picture or text shows in
  about 1.1 seconds and nothing jumps around while loading. Accessibility,
  best practices and search scores are 100 on every one of them.

## Fixed in this run

1. **Booking pages that copied the quote page.** While online booking is
   off, `/book` and the booking page in each of the 11 other languages show
   the quote form with the quote page's title and description. Search
   engines saw 12 pairs of duplicate pages. Now each booking page tells
   search engines the quote page is the one to show, and the booking pages
   are out of the sitemap. When online booking is turned on, they become
   their own pages again by themselves.
2. **Booking pages only in the sitemap.** The 11 translated booking pages
   had no links from the site (only from the sitemap). Fixed by item 1.
3. **Titles too long for search results.** 46 titles ran past about 60
   characters, mostly French, Spanish, Russian and Ukrainian service pages
   with " | Gutter Guys" at the end. A title that would run long now leaves
   off " | Gutter Guys" (Google still shows the site name). 6 are left (see
   below).

## Still to do

1. **6 titles still over 60 characters**, because the service name itself is
   long. A fluent reader can shorten them (see docs/TRANSLATIONS.md):
   - /fr/services/mailbox-repair-and-replacement (74)
   - /fr/services/gate-and-garage-door-repair (68)
   - /es/servicios/gate-and-garage-door-repair (65)
   - /fr home page (63)
   - /es/servicios/gutter-guard-installation (62)
   - /fr/services/dryer-vent-cleaning (61)
2. **7 short descriptions** (61 to 69 characters) on Vietnamese, Hindi and
   Arabic service pages. Google has no minimum, so this is optional. A
   fluent reader could add "in the Bay Area" in each language.
3. **Speed (optional).** Done on December 11: the business settings files
   no longer go to the browser, about 6 KB less on most pages and 12 KB
   less on the home, contact and quote pages (compressed). Still possible:
   a smaller form checker in the quote form (about 13 KB more); it guards
   the estimate form, so it was left as it is.
4. **Google Search Console** (seo-god's "measure" step): once the site is
   verified there, clicks, searches and positions can be checked each week.
