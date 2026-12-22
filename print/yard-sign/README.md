# Gutter Guys yard sign, 24 × 18 in

A lawn sign to put in front of a home while you work there, or for a few days
after, with the homeowner's OK. Neighbors see the work and the phone number.

| File | Use it for |
| --- | --- |
| `Gutter-Guys-yard-sign-24x18-with-bleed.pdf` | **Send this one.** One page, 24.25 × 18.25 in: the 24 × 18 in sign plus 1/8 in of extra background on every side for trimming. Print the same page on both sides. |
| `Gutter-Guys-yard-sign-24x18-no-bleed.pdf` | Only if the printer asks for the exact 24 × 18 in size. |
| `Gutter-Guys-yard-sign-proof.png` | To look at on your phone. Not for printing. |

## What it says

"GUTTER GUYS" with the logo, then "GUTTER CLEANING" in big letters, then
"Windows · Dryer vents · Soft washing". The blue bottom half has
"Call or text, 24/7", the phone number across the whole sign (letters about
2 in tall, so it reads from the street), "Free estimates", the website, and a
QR code that opens the home page with the estimate form
(`https://thegutter-guys.com/`). It promises nothing else and names no price,
so it does not go out of date.

## Ordering

- Ask for a 24 × 18 in corrugated plastic ("coroplast") yard sign, 4 mm,
  printed on both sides, with H-shaped wire stakes.
- Ask for the flutes (the little channels inside) to run up and down, so
  the stake slides in from the bottom. The bottom inch has no text for
  that reason.
- Ordering costs money, so nothing has been ordered. Two to five signs is a
  sensible start.
- Scan the QR code on the proof with your phone before you order.
- Colors are RGB; ask the printer for a proof if the blue matters to you.

## Where you may put it

- Only on the customer's own lawn, and only after they say yes. Take it
  with you, or pick it up within a few days.
- Never on the planter strip between the sidewalk and the street, on
  poles, medians or any public land. That strip usually belongs to the
  city, and Bay Area cities remove or fine signs there.
- Some HOAs ban lawn signs. If the home is in an HOA, ask the homeowner.

## Changing it

`source/build_sign.py` draws the sign (text turned into shapes, so the
printer needs no fonts). It stops with an error if any line runs into the
edges, the QR code or another line. `source/render.cjs` makes the PDFs and
the proof with Chromium (Playwright). Ask Claude to change the wording and
rebuild.

```bash
cd print/yard-sign/source
python3 -I build_sign.py ../../../src/assets/fonts/Rubik-ExtraBold.woff ../../../src/assets/fonts/Barlow-SemiBold.ttf out
```
