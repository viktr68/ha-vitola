"""Draw a picture for each made-up cigar in the demo, into tools/demo/photos.

    .venv/bin/python tools/demo/draw_cigars.py

The brands are invented, so there is nothing to photograph: these are computed drawings (needs numpy
and Pillow). The pictures are committed; run this again only to change them.
"""

from __future__ import annotations

from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

OUT = Path(__file__).resolve().parent / "photos"
SIZE = 900
SS = 2  # drawn at twice the size, then scaled down
FONTS = ("/System/Library/Fonts/Supplemental/Georgia Bold.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf")

GOLD, CREAM, INK = (214, 176, 92), (244, 234, 208), (40, 28, 20)
# key: name, wrapper color, radius, head, band color, letter color, band edge, background
CIGARS = {
    "car": ("CASA ALMENDRO", (92, 54, 32), 182, "round", (132, 24, 30), GOLD, GOLD, "oak"),
    "cac": ("CASA ALMENDRO", (140, 82, 46), 176, "round", (28, 84, 62), GOLD, GOLD, "oak"),
    "tro": ("RÍOVERDE", (54, 32, 22), 176, "point", (18, 60, 58), CREAM, GOLD, "slate"),
    "mlc": ("MONTE LUCERO", (190, 140, 86), 146, "round", (30, 62, 122), CREAM, GOLD, "walnut"),
    "mlm": ("MONTE LUCERO", (62, 36, 24), 164, "round", (30, 30, 36), GOLD, GOLD, "oak"),
    "fsc": ("FINCA SOLANA", (198, 150, 94), 170, "round", (226, 146, 34), INK, CREAM, "slate"),
    "fsh": ("FINCA SOLANA", (134, 80, 44), 128, "pigtail", (196, 84, 30), CREAM, CREAM, "slate"),
    "dba": ("DON BALTASAR", (108, 64, 38), 176, "point", (92, 26, 84), GOLD, GOLD, "walnut"),
    "vms": ("VEGA MARISOL", (116, 70, 42), 150, "round", (24, 118, 138), CREAM, CREAM, "oak"),
    "lcn": ("LA CUMBRE NEGRA", (126, 64, 36), 170, "round", (22, 22, 24), CREAM, (190, 190, 196), "walnut"),
}
WOOD = {"oak": (168, 122, 78), "walnut": (88, 58, 40), "slate": (66, 72, 78)}


def font(size: int) -> ImageFont.FreeTypeFont:
    for path in FONTS:
        if Path(path).exists():
            return ImageFont.truetype(path, size)
    return ImageFont.load_default(size)


def noise(rng: np.random.Generator, h: int, w: int, cy: int, cx: int) -> np.ndarray:
    """Smooth noise, -1..1, with cells about cy by cx pixels."""
    small = rng.random((max(2, h // cy + 2), max(2, w // cx + 2))).astype(np.float32)
    big = Image.fromarray((small * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC)
    return np.asarray(big, np.float32) / 127.5 - 1


def background(rng: np.random.Generator, kind: str, n: int) -> np.ndarray:
    base = np.array(WOOD[kind], np.float32)
    if kind == "slate":
        tone = 0.06 * noise(rng, n, n, 160, 160) + 0.05 * noise(rng, n, n, 9, 9) + 0.04 * noise(rng, n, n, 3, 3)
    else:
        tone = 0.10 * noise(rng, n, n, 14, 700) + 0.08 * noise(rng, n, n, 5, 420) + 0.06 * noise(rng, n, n, 60, 900)
        y = np.arange(n)[:, None] % (n // 3)
        tone = tone - 0.45 * np.exp(-((y - 6) ** 2) / 14)
    return base * (1 + tone)[..., None]


def band(name: str, color: tuple, letter: tuple, edge: tuple, w: int, h: int) -> np.ndarray:
    """The band laid flat: the half that shows is w wide."""
    img = Image.new("RGB", (w, h), color)
    g = ImageDraw.Draw(img)
    for y0, y1 in ((0, 0.06), (0.10, 0.12), (0.88, 0.90), (0.94, 1)):
        g.rectangle((0, y0 * h, w, y1 * h), fill=edge)
    cx, cy, rx, ry = w / 2, h * 0.41, h * 0.25, h * 0.25
    g.ellipse((cx - rx, cy - ry, cx + rx, cy + ry), fill=edge)
    g.ellipse((cx - rx * 0.88, cy - ry * 0.88, cx + rx * 0.88, cy + ry * 0.88), fill=color)
    initial = name.split()[-1][0] if not name.startswith("LA ") else "N"
    g.text((cx, cy), initial, font=font(int(h * 0.36)), fill=letter, anchor="mm")
    for side in (-1, 1):
        for k in range(1, 5):
            x = cx + side * (rx + k * h * 0.11)
            r = h * 0.032
            g.polygon([(x, cy - r * 1.6), (x + r, cy), (x, cy + r * 1.6), (x - r, cy)], fill=edge)
    size = int(h * 0.15)
    while g.textlength(name, font=font(size)) > w * 0.66:
        size -= 1
    g.text((cx, h * 0.775), name, font=font(size), fill=letter, anchor="mm")
    return np.asarray(img, np.float32)


def draw(key: str) -> Image.Image:
    name, wrapper, radius, head, color, letter, edge, back = CIGARS[key]
    rng = np.random.default_rng(sum(map(ord, key)))
    n, R = SIZE * SS, radius * SS
    img = background(rng, back, n)
    yy, xx = np.mgrid[0:n, 0:n].astype(np.float32)
    lean = np.radians(20)
    tip = (n * 0.655, n * (0.10 if head == "pigtail" else 0.06))
    dx, dy = xx - tip[0], yy - tip[1]
    s = -dx * np.sin(lean) + dy * np.cos(lean)  # along the cigar, from the head
    t = dx * np.cos(lean) + dy * np.sin(lean)  # across it

    length = R * (2.3 if head == "point" else 0.95)
    k = np.clip(s / length, 0, 1)
    outline = (0.10 + 0.90 * np.sin(k * np.pi / 2) ** 0.85) if head == "point" else np.sqrt(1 - (1 - k) ** 2)
    r = np.where(s > 0, R * outline, 0)
    inside = (s > 0) & (np.abs(t) < r)

    # The shadow falls down and to the right.
    mask = Image.fromarray((inside * 255).astype(np.uint8))
    shade = Image.new("L", (n, n), 0)
    shade.paste(mask, (int(0.16 * R), int(0.14 * R)))
    soft = np.asarray(shade.filter(ImageFilter.GaussianBlur(0.13 * R)), np.float32) / 255
    img *= (1 - 0.62 * soft)[..., None]

    v = np.clip(t / np.maximum(r, 1), -1, 1)
    angle = np.arcsin(v)
    light = np.clip(np.cos(angle + 0.55), 0, 1)
    gloss = np.exp(-(((angle + 0.62) / 0.20) ** 2))

    # The leaf, laid out flat (along by around), then wound on at an angle.
    tex = 0.10 * noise(rng, n, n, 150, 110) + 0.07 * noise(rng, n, n, 46, 9) + 0.06 * noise(rng, n, n, 7, 5)
    along = np.clip(s, 0, n - 1)
    ti = ((along + angle * R * 0.55) % n).astype(int)
    tj = ((angle * R + n / 2 + along * 0.25) % n).astype(int)
    tone = 1 + tex[ti, tj]
    for m in range(9):  # veins
        d = (along + angle * R * (0.62 + 0.03 * m) - m * 0.62 * R - rng.uniform(0, 0.3) * R) / (0.013 * R)
        tone -= rng.uniform(0.05, 0.11) * np.exp(-(d**2))
    turn = (along * 0.42 - angle * R * 0.55) % (1.55 * R)  # the edge of the leaf
    tone -= 0.16 * np.exp(-((turn / (0.022 * R)) ** 2))
    cap = R * (1.75 if head == "point" else 0.72)
    tone -= 0.20 * np.exp(-(((s - cap - 0.05 * R * np.cos(angle * 2)) / (0.02 * R)) ** 2))
    leaf = np.array(wrapper, np.float32) * tone[..., None]
    lit = leaf * (0.30 + 0.92 * light)[..., None] + (gloss * 34)[..., None]

    # The band, a little proud of the leaf.
    top, height = R * (2.75 if head == "point" else 1.75), R * 1.28
    u = (s - top) / height
    on = inside & (u >= 0) & (u < 1)
    flat = band(name, color, letter, edge, int(np.pi * R), int(height))
    bi = np.clip(u * flat.shape[0], 0, flat.shape[0] - 1).astype(int)
    bj = np.clip((angle / np.pi + 0.5) * flat.shape[1], 0, flat.shape[1] - 1).astype(int)
    paper = flat[bi, bj] * (0.36 + 0.80 * light)[..., None] + (gloss * 52)[..., None]
    edge_shadow = 1 - 0.45 * np.exp(-(np.clip((u - 1) * height, 0, None) / (0.05 * R))) * (u >= 1)
    lit = np.where(on[..., None], paper, lit * edge_shadow[..., None])
    img = np.where(inside[..., None], lit, img)

    out = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8))
    if head == "pigtail":
        g = ImageDraw.Draw(out)
        dark, mid = tuple(int(c * 0.55) for c in wrapper), tuple(int(c * 1.05) for c in wrapper)
        pts = [(tip[0] + R * (0.16 * a + 0.20 * np.sin(a * 4.2)), tip[1] + R * (0.10 - 0.30 * a)) for a in np.linspace(0, 1.5, 40)]
        g.line(pts, fill=dark, width=int(R * 0.17), joint="curve")
        g.line([(x - R * 0.02, y - R * 0.01) for x, y in pts], fill=mid, width=int(R * 0.09), joint="curve")
    return out.resize((SIZE, SIZE), Image.LANCZOS)


if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    for key in CIGARS:
        draw(key).save(OUT / f"{key}.jpg", quality=86)
