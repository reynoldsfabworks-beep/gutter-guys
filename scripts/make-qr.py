"""
Makes the QR code on the contact page: public/qr/links.svg (on the page)
and public/qr/links.png (for people to save or print). It opens the same
address as the QR code on the truck magnets, thegutter-guys.com/links
(public/links/index.html), so one code works everywhere.

Run from the repository root after changing the address:
    python3 scripts/make-qr.py
Needs segno (pip install segno). Scan the result with a phone before
publishing.
"""
import segno

URL = "https://thegutter-guys.com/links"
NAVY = "#102A48"

qr = segno.make(URL, error="m", micro=False)
qr.save(
    "public/qr/links.svg",
    scale=8,
    border=4,
    dark=NAVY,
    light="#FFFFFF",
    xmldecl=False,
    svgns=True,
    title=URL,
    nl=False,
    omitsize=True,
)
qr.save("public/qr/links.png", scale=24, border=4, dark=NAVY, light="#FFFFFF")
print("QR code for", URL, "size", qr.symbol_size(scale=1, border=0))
