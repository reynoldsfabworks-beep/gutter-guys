"""Yard sign artwork, 24 x 18 in trim plus 0.125 in bleed, all text as outlines.

Usage: python3 -I build_sign.py <Rubik-ExtraBold.woff> <Barlow-SemiBold.ttf> <out-dir> [--trim]

Writes yard-sign.svg (yard-sign-trim.svg with --trim, exactly 24 x 18 in).
Units are points (72 per inch). The same art goes on both sides.

Sized to read from the street: the phone number runs the full width, with
capitals about 1.9 in tall (a common sign rule of thumb is about 25 feet of
reading distance per inch of letter height). Every edge keeps 1 in clear,
the bottom for the wire stake.
"""

import io
import math
import os
import sys

import segno
import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

RUBIK, BARLOW, OUT_DIR = sys.argv[1:4]
TRIM_ONLY = "--trim" in sys.argv

NAVY = "#102A48"
SKY = "#3BC1F0"
WHITE = "#FFFFFF"
STEEL_LIGHT = "#B9C0C9"

PHONE = "(510) 371-4872"
SITE = "thegutter-guys.com"
SITE_URL = "https://thegutter-guys.com/"

IN = 72.0
BLEED = 0 if TRIM_ONLY else 0.125 * IN
W_IN, H_IN = 24.0, 18.0
PW, PH = W_IN * IN + 2 * BLEED, H_IN * IN + 2 * BLEED
MARGIN = 1.0  # inches of no text at every edge


class Font:
    def __init__(self, path):
        tt = TTFont(path)
        tt.flavor = None
        buf = io.BytesIO()
        tt.save(buf)
        self.tt = TTFont(io.BytesIO(buf.getvalue()))
        self.glyphs = self.tt.getGlyphSet()
        self.upm = self.tt["head"].unitsPerEm
        self.cap = self.tt["OS/2"].sCapHeight
        self.hb_font = hb.Font(hb.Face(hb.Blob(buf.getvalue())))
        self.order = self.tt.getGlyphOrder()

    def shape(self, text, size, tracking=0.0):
        """Glyph outlines for one line, origin at (0, baseline). Returns (d, width)."""
        buf = hb.Buffer()
        buf.add_str(text)
        buf.guess_segment_properties()
        hb.shape(self.hb_font, buf, {"kern": True, "liga": True})
        s = size / self.upm
        x = 0.0
        parts = []
        n = len(buf.glyph_infos)
        for i, (info, pos) in enumerate(zip(buf.glyph_infos, buf.glyph_positions)):
            pen = SVGPathPen(self.glyphs)
            gx = x + pos.x_offset * s
            gy = -pos.y_offset * s
            # Font units are y-up; SVG is y-down.
            self.glyphs[self.order[info.codepoint]].draw(TransformPen(pen, (s, 0, 0, -s, gx, gy)))
            parts.append(pen.getCommands())
            x += pos.x_advance * s
            if i < n - 1:
                x += tracking * size
        return " ".join(p for p in parts if p), x


rubik = Font(RUBIK)
barlow = Font(BARLOW)
parts = [f'<rect x="0" y="0" width="{PW:.2f}" height="{PH:.2f}" fill="{NAVY}"/>']
used = []  # (left, top, right, bottom) of every text line in inches, to catch overlaps


def text(font, s, cap_in, x_in, baseline_in, fill, align="left", tracking=0.0, skew=0.0, max_w_in=None):
    size = cap_in * IN * font.upm / font.cap
    d, w = font.shape(s, size, tracking)
    if max_w_in and w > max_w_in * IN:
        size *= max_w_in * IN / w
        d, w = font.shape(s, size, tracking)
    cap = size * font.cap / font.upm
    x0 = BLEED + x_in * IN - {"left": 0, "center": w / 2, "right": w}[align]
    y0 = BLEED + baseline_in * IN
    tf = f"translate({x0:.2f} {y0:.2f})"
    if skew:
        tf = f"translate({x0 + math.tan(math.radians(skew)) * cap / 2:.2f} {y0:.2f}) skewX({skew})"
    parts.append(f'<path transform="{tf}" fill="{fill}" d="{d}"/>')
    left = (x0 - BLEED) / IN
    box = (left, baseline_in - cap / IN, left + w / IN, baseline_in)
    if box[0] < MARGIN - 0.01 or box[2] > W_IN - MARGIN + 0.01 or box[1] < MARGIN - 0.01 or box[3] > H_IN - MARGIN + 0.01:
        raise SystemExit(f"{s!r} runs into the edge margin: {box}")
    used.append((s, box))
    return w / IN, cap / IN


def rect(x, y, w, h, fill, rx=0.0):
    parts.append(
        f'<rect x="{BLEED + x * IN:.2f}" y="{BLEED + y * IN:.2f}" width="{w * IN:.2f}" height="{h * IN:.2f}" rx="{rx * IN:.2f}" fill="{fill}"/>'
    )


def badge(x, y, size):
    """The site's GG mark (viewBox 100), top-left at (x, y) inches."""
    k = size * IN / 100
    parts.append(
        f'<g transform="translate({BLEED + x * IN:.2f} {BLEED + y * IN:.2f}) scale({k:.4f})">'
        f'<rect width="100" height="100" rx="18" fill="{SKY}"/>'
        f'<path d="M46.5 26.75H16.75V58.75H42.25V42.75H30" fill="none" stroke="{NAVY}" stroke-width="8.5" stroke-linejoin="round"/>'
        f'<path d="M87.5 26.75H57.75V58.75H83.25V42.75H71" fill="none" stroke="{NAVY}" stroke-width="8.5" stroke-linejoin="round"/>'
        f'<rect x="12.5" y="72" width="75" height="5.5" rx="2.75" fill="{NAVY}"/></g>'
    )


def qr(x, y, size, data):
    """QR code as one vector path, navy on a white square with a quiet zone."""
    matrix = [list(row) for row in segno.make(data, error="m", micro=False).matrix]
    n, quiet = len(matrix), 2
    cell = size * IN / (n + 2 * quiet)
    ox, oy = BLEED + x * IN + quiet * cell, BLEED + y * IN + quiet * cell
    d = [
        f"M{ox + c * cell:.3f} {oy + r * cell:.3f}h{cell:.3f}v{cell:.3f}h{-cell:.3f}z"
        for r, row in enumerate(matrix)
        for c, v in enumerate(row)
        if v
    ]
    rect(x, y, size, size, WHITE, rx=0.12)
    parts.append(f'<path fill="{NAVY}" d="{"".join(d)}"/>')


# Brand row.
badge(MARGIN, MARGIN, 2.6)
text(rubik, "GUTTER GUYS", 1.35, MARGIN + 3.1, MARGIN + 1.75, WHITE, tracking=0.02, skew=-10, max_w_in=W_IN - 2 * MARGIN - 3.2)
text(barlow, "GUTTERS, WINDOWS & HOME CARE", 0.38, MARGIN + 3.1, MARGIN + 2.5, STEEL_LIGHT, tracking=0.16)

# What we do, big.
text(rubik, "GUTTER CLEANING", 1.9, W_IN / 2, 7.1, WHITE, align="center", max_w_in=W_IN - 2 * MARGIN)
text(barlow, "Windows  ·  Dryer vents  ·  Soft washing", 0.62, W_IN / 2, 8.35, STEEL_LIGHT, align="center", max_w_in=W_IN - 2 * MARGIN)

# Sky band: how to reach us. Full width, into the bleed at the bottom.
BAND = 9.6
parts.append(f'<rect x="0" y="{BLEED + BAND * IN:.2f}" width="{PW:.2f}" height="{PH - BLEED - BAND * IN:.2f}" fill="{SKY}"/>')
text(barlow, "CALL OR TEXT, 24/7", 0.5, MARGIN, BAND + 1.0, NAVY, tracking=0.12)
_, cap = text(rubik, PHONE, 2.0, MARGIN, BAND + 3.6, NAVY, max_w_in=W_IN - 2 * MARGIN)
QS = 3.3
QX, QY = W_IN - MARGIN - QS, H_IN - MARGIN - QS
qr(QX, QY, QS, SITE_URL)
col = QX - MARGIN - 0.6  # width left of the QR code
text(barlow, "Free estimates  ·  Scan the code", 0.55, MARGIN, BAND + 5.0, NAVY, max_w_in=col)
text(rubik, SITE, 0.75, MARGIN, BAND + 6.35, NAVY, max_w_in=col)
if QY < BAND + 3.6 + 0.35:
    raise SystemExit("the QR code runs into the phone number")

# No two lines may touch.
for i, (a, ba) in enumerate(used):
    for b, bb in used[i + 1 :]:
        if ba[0] < bb[2] and bb[0] < ba[2] and ba[1] < bb[3] and bb[1] < ba[3]:
            raise SystemExit(f"{a!r} overlaps {b!r}")
for s, b in used:
    if b[2] > QX - 0.3 and b[3] > QY and b[1] < QY + QS:
        raise SystemExit(f"{s!r} runs into the QR code")

os.makedirs(OUT_DIR, exist_ok=True)
name = "yard-sign-trim.svg" if TRIM_ONLY else "yard-sign.svg"
svg = "\n".join(
    [f'<svg xmlns="http://www.w3.org/2000/svg" width="{PW / IN}in" height="{PH / IN}in" viewBox="0 0 {PW:.2f} {PH:.2f}">']
    + parts
    + ["</svg>"]
)
open(os.path.join(OUT_DIR, name), "w").write(svg)
print(f"{name}: {PW / IN:.3f} x {PH / IN:.3f} in, phone capitals {cap:.2f} in")
