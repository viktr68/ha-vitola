"""Cut the wrapper leaf strips the cigar drawing is filled with (SPEC §9l).

Reads art/leaf-originals/<shade>.jpeg (21:9 pictures of a flat leaf, made with Google Gemini, not in
the repo because of their size) and writes custom_components/vitola/frontend/leaf/<shade>.webp:

    .venv/bin/python tools/leaf/make_leaves.py

Each strip shows 210 × 30 mm of leaf. Uneven light is taken out, the average becomes the drawing's
own colour for that shade (SHADES in frontend/src/cigar-shape.ts), the veins are laid flatter, and the
two ends are blended so that the strip repeats without a seam.
"""

from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).parents[2]
SOURCE = ROOT / "art/leaf-originals"
TARGET = ROOT / "custom_components/vitola/frontend/leaf"

# The same names, order and colours as LEAVES and SHADES in cigar-shape.ts.
SHADES = {
    "candela": "7d8c4a",
    "claro": "cfa66b",
    "colorado-claro": "b07a44",
    "colorado": "8d5a2f",
    "colorado-maduro": "6c4126",
    "maduro": "4b2d1b",
    "oscuro": "2f1d13",
}
# These came out more wrinkled than the rest.
CALMER = {"colorado", "colorado-claro", "maduro"}

WIDTH, HEIGHT = 1400, 200
OVERLAP = 120  # px of the strip blended into its other end


def strip(name: str, colour: str) -> Image.Image:
    image = Image.open(SOURCE / f"{name}.jpeg").convert("RGB")
    pixels = np.asarray(image, float)
    light = np.asarray(image.filter(ImageFilter.GaussianBlur(110)), float)
    detail = pixels / np.maximum(light, 1) - 1
    if name in CALMER:
        detail *= 0.8
    target = np.array([int(colour[i : i + 2], 16) for i in (0, 2, 4)], float)
    even = Image.fromarray(np.clip((1 + detail) * target, 0, 255).astype("uint8"))

    # Twice as much height as the scale asks for, squashed: veins at 45° end up flatter, as on a rolled cigar.
    top = (even.height - 875) // 2
    wide = np.asarray(
        even.crop((0, top, even.width, top + 875)).resize((WIDTH + OVERLAP, HEIGHT), Image.LANCZOS), float
    )
    fade = np.linspace(0, 1, OVERLAP)[None, :, None]
    out = wide[:, :WIDTH].copy()
    out[:, :OVERLAP] = wide[:, :OVERLAP] * fade + wide[:, WIDTH:] * (1 - fade)
    return Image.fromarray(np.clip(out, 0, 255).astype("uint8"))


def main() -> None:
    TARGET.mkdir(parents=True, exist_ok=True)
    total = 0
    for name, colour in SHADES.items():
        path = TARGET / f"{name}.webp"
        strip(name, colour).save(path, quality=68, method=6)
        total += path.stat().st_size
        print(f"{path.name}: {path.stat().st_size / 1000:.0f} KB")
    print(f"total: {total / 1000:.0f} KB")


if __name__ == "__main__":
    main()
