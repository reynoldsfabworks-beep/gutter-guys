# Go live: put the site on thegutter-guys.com

The site is finished and waiting in the GitHub repository
`reynoldsfabworks-beep/gutter-guys`.
Nothing is hosting it yet: going live means connecting it to Vercel, the
company that runs the website, and pointing your domain at it. Only you can
do this, because it needs your accounts. Plan on 30 to 45 minutes.

Only one thing here costs money, and it is your call: a paid Vercel plan.
Vercel's free Hobby plan is only for non-commercial sites, so a business
belongs on a paid one; check vercel.com/pricing. Resend (email) and Upstash
(the booking calendar's database) have free plans that are enough to
start.

## 1. Create the Vercel project (10 minutes)

1. Go to **vercel.com**, sign up with **Continue with GitHub**, and pick a
   plan.
2. Choose **Add New > Project**, find `reynoldsfabworks-beep/gutter-guys`, and click
   **Import**. (If you can't see it, click **Adjust GitHub App
   Permissions** and allow that repository.)
3. On the configure screen, set **Project Name** to `gutter-guys` and leave
   everything else as it is.
4. Open **Environment Variables** and add these three:

   | Name                  | Value                                                                    |
   | --------------------- | ------------------------------------------------------------------------ |
   | `SITE_URL`            | `https://thegutter-guys.com`                                             |
   | `ADMIN_PASSWORD`      | A password for your owner page, 12 or more characters. Write it down.    |
   | `BOOKING_LINK_SECRET` | Any long random text, e.g. 40 letters and numbers mashed on the keyboard |

5. Click **Deploy**. In a few minutes you get a `something.vercel.app`
   address to check the site on.

From then on, every change Claude pushes to the `main` branch goes live by
itself a few minutes later. If a change ever breaks the build, the last working
version stays up.

## 2. Turn on email, so quote requests reach you (10 minutes)

Follow "Quote form email (Resend)" in `README.md`: create a free Resend
account, copy the API key, and add it in Vercel as `RESEND_API_KEY`. Then
open **Deployments**, click the **...** on the top one, and **Redeploy**.

Until this is done, people can still call and text you, but the quote form
and online booking can't send you anything. So, in every language, the
quote pages show a "Text us your photos" box with your phone number and
email in place of the form. The form comes back on its own with the
redeploy.

## 3. Turn on online booking (10 minutes)

Follow `docs/BOOKING_SETUP.md`: in Vercel, **Storage**, connect **Upstash
for Redis** (free plan), then redeploy. Sign in at
`thegutter-guys.com/admin` with your `ADMIN_PASSWORD`.

## 4. Connect your domain (10 minutes, then up to a day to take effect)

Follow "Connect your domain" in `README.md`: add `thegutter-guys.com` and
`www.thegutter-guys.com` under **Settings > Domains**, then copy the records
Vercel shows into your domain registrar's DNS page, exactly as shown.

## 5. Check it

Work through `docs/LAUNCH_CHECKLIST.md` section 2 on your phone: call
button, a test quote with a photo, a test booking, then cancel it.

Then set up your free Google Business Profile (`docs/GOOGLE_PROFILE_KIT.md`).
It is the biggest free source of customers, and it needs the live website
address.
