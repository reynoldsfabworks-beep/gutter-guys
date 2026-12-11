# Free listings kit

> **While online booking is off** (your owner page at /admin says whether
> it is on), the `/book` links open the free estimate form and show no
> price. Until then, change "book online" and "see your price" to "ask for
> a free estimate" before you send or post anything below.

Set these up after your Google Business Profile (`docs/GOOGLE_PROFILE_KIT.md`).
Each one is free, takes about 10 to 20 minutes, and gives people another
place to find you. Search engines and AI assistants also check that your
name, phone and website match everywhere, so copy them exactly from here.

Written December 2026. These sites change their screens often, so a
button may have moved, but what you enter stays the same.

## The details to copy (same on every site)

| Field          | Enter exactly                                                                |
| -------------- | ---------------------------------------------------------------------------- |
| Business name  | `Gutter Guys`                                                                |
| Phone          | `(510) 371-4872`                                                             |
| Website        | `https://www.thegutter-guys.com` (plus the tracking ending for each site, below) |
| Main category  | Gutter cleaning (or the closest one the site has)                            |
| Other services | Window cleaning, pressure washing, dryer vent cleaning, solar panel cleaning |
| Area           | Service area only. Newark, CA, with the Bay Area cities you serve            |
| Payments       | Every option the site offers: cash, checks, cards, mobile payments           |
| Hours          | The same as on Google                                                        |

**Never show your home address.** You work at customers' homes, so on
every site pick the option for a business that goes to its customers, or
"hide my address". If a site will not let you hide it, skip that site.

**Short description** (under 160 characters, for sites with a small box):

> Gutter and window cleaning and home care across the Bay Area. See your
> price and book online. Based in Newark. Call or text (510) 371-4872.

**Long description:** use the same one as on Google (section 2 of
`docs/GOOGLE_PROFILE_KIT.md`).

**Photos:** the same ones as on Google: you at work, before and after
shots, the truck with the magnet. No customers' faces or house numbers.

## Tracking endings for the website link

Add the ending to the website link on each site, so your site's analytics
shows which visits came from where:

| Site     | Website link to enter                                                                     |
| -------- | ----------------------------------------------------------------------------------------- |
| Apple    | `https://www.thegutter-guys.com/?utm_source=apple&utm_medium=organic&utm_campaign=listing`    |
| Bing     | `https://www.thegutter-guys.com/?utm_source=bing&utm_medium=organic&utm_campaign=listing`     |
| Yelp     | `https://www.thegutter-guys.com/?utm_source=yelp&utm_medium=organic&utm_campaign=listing`     |
| Nextdoor | `https://www.thegutter-guys.com/?utm_source=nextdoor&utm_medium=organic&utm_campaign=listing` |
| Facebook | `https://www.thegutter-guys.com/?utm_source=facebook&utm_medium=organic&utm_campaign=listing` |

## 1. Bing Webmaster Tools (Bing search, 5 minutes, do it now)

This is for Bing's search results (and the assistants that use Bing),
not a map listing. It does not need your Google profile to be verified.

1. Go to **bing.com/webmasters** and sign in (a Google account works).
2. On **My Sites**, choose **Import** (from Google Search Console).
3. Sign in with the Google account you use for Search Console and click
   **Allow**.
4. Tick `https://www.thegutter-guys.com/` and import. Bing verifies the
   site from Search Console and copies the sitemap, so there is nothing
   else to add.

The site already tells Bing about new and changed pages on its own
(IndexNow, `npm run indexnow`), so you only need to check in now and then.

## 2. Bing Places (Bing Maps), after Google verifies your profile

1. Go to **bingplaces.com** and sign in.
2. Choose **Import from Google Business Profile**. It copies everything
   in one step, but only once your Google profile is verified.
3. Check the address is hidden, then change the website link to the Bing
   one above.

## 3. Apple Business Connect (Apple Maps), probably not yet

Checked December 2026: Apple's own guide says the address on a Maps
listing must be a place where customers can get your service during open
hours, and Apple has told home-service businesses without a storefront
that Maps only takes businesses people can walk into. Since February 2026
Apple lets businesses without a location sign up for its other tools, but
that is not the same as a pin on Apple Maps.

1. Go to **businessconnect.apple.com** and sign in with an Apple ID you
   will keep for the business.
2. If Apple offers a choice for a business that goes to customers, with
   no address shown, use it and fill in the details above.
3. If it asks for an address customers can visit, **stop**: never enter
   your home or a mailbox store. Try again in a few months.

## 4. Yelp (free listing)

1. Go to **biz.yelp.com** and claim or add Gutter Guys with the details
   above.
2. Pick the option that you go to customers, and list your service area.
3. Under **Specialties**, paste the short description.
4. Yelp's sales team will call to sell ads. You can say no; the free
   listing works on its own.

**Yelp's rules are stricter than Google's:** never ask anyone for a Yelp
review, not even happy customers, and never offer anything for one. Yelp's
software tends to hide reviews that were asked for, and Yelp can put a
warning on a page that pays or pushes for reviews. Just keep the
page up to date and answer any review that comes in, politely. Ask for
reviews on Google only (`docs/LEGAL_REVIEW.md` section 7).

## 5. Nextdoor business page

Neighbors ask each other for home service recommendations on Nextdoor all
the time, so this is one of the best free sources for your kind of work.

1. In the Nextdoor app, open the menu and choose **Create a business
   page** (or go to **business.nextdoor.com**).
2. Enter the details above, with the Nextdoor website link, and choose
   the neighborhoods you serve.
3. Add photos and the short description.
4. Ask happy customers who use Nextdoor to recommend you there ("Fave"),
   the same way you ask for a Google review: free, no reward, no pressure.

For what to post on Nextdoor and in Facebook groups, see
`docs/NEIGHBORHOOD_POSTS.md`.

## 6. Facebook page

1. On Facebook, choose **Pages**, then **Create new page**.
2. **Page name:** `Gutter Guys`. **Category:** Gutter cleaning service,
   or the closest one Facebook offers (add Window cleaning service too).
3. Add the phone, the Facebook website link, your service area (hide the
   address) and the hours.
4. **Bio** (Facebook allows about 100 characters):

   > Gutter and window cleaning across the Bay Area. Book online or call
   > (510) 371-4872.

5. Add a **Book now** button pointing to `https://www.thegutter-guys.com/book`.
6. Post your before and after photos here too; they cost nothing to reuse.

## When each one is live

Send the links to Claude, or paste them into `profiles` in
`config/business.ts` (`yelp`, `nextdoor`, `facebook`, `instagram`). The
site then shows them in the footer and tells search engines they are
yours. As of December 11, 2026 Yelp, Nextdoor, Facebook and Instagram are
already linked; once a year, check that each still shows the details at
the top of this page, with the address hidden.

Angi, Thumbtack and HomeAdvisor charge for each lead, so they cost money.
Decide on those yourself.
