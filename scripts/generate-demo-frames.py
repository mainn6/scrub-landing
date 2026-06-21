#!/usr/bin/env python3
"""Generate the sample demo scroll-scrub sequence.

Writes 30 desktop + 30 mobile WebP frames plus a poster into public/frames/demo.
Each frame is a dark background with a smoothly shifting radial glow and a
moving orb, so scrolling produces a continuous animated reveal. Replace these
with your own footage via scripts/video-to-frames.sh.
"""
import colorsys
import math
import os

from PIL import Image

FRAMES = 30
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "frames", "demo")

# Brand indigo, roughly hue 0.66 in HSV. We sweep a small range around it.
BG = (8, 8, 14)


def lerp(a, b, t):
    return a + (b - a) * t


def make_frame(w, h, i):
    img = Image.new("RGB", (w, h), BG)
    px = img.load()
    t = i / (FRAMES - 1)  # 0..1

    # Moving glow centre travels diagonally across the canvas.
    cx = lerp(0.25, 0.75, t) * w
    cy = lerp(0.65, 0.35, t) * h
    radius = max(w, h) * 0.55

    # Hue sweeps a small indigo->violet range with progress.
    hue = 0.66 + 0.08 * math.sin(t * math.pi)

    # Sample on a coarse grid then resize up — keeps generation fast & file small.
    gw, gh = w // 4, h // 4
    small = Image.new("RGB", (gw, gh), BG)
    sp = small.load()
    scx, scy, sr = cx / 4, cy / 4, radius / 4
    for y in range(gh):
        for x in range(gw):
            d = math.hypot(x - scx, y - scy) / sr
            glow = max(0.0, 1.0 - d)
            glow = glow * glow  # falloff
            val = 0.05 + 0.85 * glow
            sat = 0.55 + 0.25 * glow
            r, g, b = colorsys.hsv_to_rgb(hue, sat, val)
            sp[x, y] = (
                int(r * 255 + BG[0] * (1 - glow)),
                int(g * 255 + BG[1] * (1 - glow)),
                int(b * 255 + BG[2] * (1 - glow)),
            )
    img = small.resize((w, h), Image.BILINEAR)
    return img


def main():
    for variant, width in (("desktop", 1600), ("mobile", 960)):
        height = int(width * 9 / 16)
        d = os.path.join(OUT, variant)
        os.makedirs(d, exist_ok=True)
        for i in range(FRAMES):
            frame = make_frame(width, height, i)
            frame.save(os.path.join(d, f"{i:04d}.webp"), "WEBP", quality=80, method=4)
        print(f"{variant}: wrote {FRAMES} frames @ {width}x{height}")

    # Poster = first desktop frame.
    poster = make_frame(1600, 900, 0)
    poster.save(os.path.join(OUT, "poster.webp"), "WEBP", quality=82, method=4)
    print("poster: wrote poster.webp")


if __name__ == "__main__":
    main()
