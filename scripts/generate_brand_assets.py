#!/usr/bin/env python3
"""
Generate transparent logo cut-outs and browser/app icons from
public/brand/arch-sthira-original.png.
"""

from pathlib import Path
from PIL import Image
import math

ROOT = Path(__file__).resolve().parent.parent
ORIGINAL = ROOT / "public" / "brand" / "arch-sthira-original.png"
BRAND_DIR = ROOT / "public" / "brand"
APP_DIR = ROOT / "src" / "app"

BG_CREAM = (250, 245, 234)
IVORY = (248, 245, 238)
FOREST = (31, 61, 43)


def clamp(val: float, lo: float, hi: float) -> float:
    return max(lo, min(hi, val))


def color_to_alpha(im: Image.Image) -> Image.Image:
    """Remove cream background smoothly and unmix foreground color to avoid halos."""
    rgba = im.convert("RGBA")
    w, h = rgba.size
    src = rgba.load()
    out = Image.new("RGBA", (w, h))
    dst = out.load()

    bg_r, bg_g, bg_b = BG_CREAM
    low_dist = 16.0
    high_dist = 64.0

    for y in range(h):
        for x in range(w):
            r, g, b, _ = src[x, y]
            dr = r - bg_r
            dg = g - bg_g
            db = b - bg_b
            dist = math.sqrt(dr * dr + dg * dg + db * db)

            if dist <= low_dist:
                dst[x, y] = (0, 0, 0, 0)
                continue

            alpha_f = clamp((dist - low_dist) / (high_dist - low_dist), 0.0, 1.0)
            # Smoothstep for cleaner anti-aliasing
            alpha_f = alpha_f * alpha_f * (3.0 - 2.0 * alpha_f)
            alpha_u8 = int(round(alpha_f * 255))

            if alpha_f < 0.99:
                # Decontaminate cream tint from semi-transparent edge pixels
                ur = int(clamp((r - (1.0 - alpha_f) * bg_r) / alpha_f, 0, 255))
                ug = int(clamp((g - (1.0 - alpha_f) * bg_g) / alpha_f, 0, 255))
                ub = int(clamp((b - (1.0 - alpha_f) * bg_b) / alpha_f, 0, 255))
            else:
                ur, ug, ub = r, g, b

            dst[x, y] = (ur, ug, ub, alpha_u8)

    return out


def recolor_dark_green_to_ivory(im: Image.Image) -> Image.Image:
    """Recolor dark green pixels to ivory #F8F5EE while preserving gold gradient and alpha."""
    w, h = im.size
    src = im.load()
    out = Image.new("RGBA", (w, h))
    dst = out.load()

    ir, ig, ib = IVORY

    for y in range(h):
        for x in range(w):
            r, g, b, a = src[x, y]
            if a == 0:
                dst[x, y] = (0, 0, 0, 0)
                continue

            # Warm gold pixels have higher red than blue (r - b > ~8) and higher saturation.
            # Dark green pixels have low brightness and r - b <= ~6.
            goldness = clamp((r - b - 6.0) / 52.0, 0.0, 1.0)
            # Smoothstep for a silky gradient transition along the S swoosh
            goldness = goldness * goldness * (3.0 - 2.0 * goldness)
            nr = int(round(ir * (1.0 - goldness) + r * goldness))
            ng = int(round(ig * (1.0 - goldness) + g * goldness))
            nb = int(round(ib * (1.0 - goldness) + b * goldness))
            dst[x, y] = (nr, ng, nb, a)

    return out


def find_emblem_split_y(im: Image.Image) -> int:
    """Find the vertical gap row between the emblem and the wordmark."""
    w, h = im.size
    px = im.load()
    row_has_ink = []
    for y in range(h):
        has_ink = any(px[x, y][3] > 20 for x in range(w))
        row_has_ink.append(has_ink)

    # Find first ink block (emblem), then the blank gap after it
    in_first_block = False
    for y, ink in enumerate(row_has_ink):
        if ink:
            in_first_block = True
        elif in_first_block and not ink:
            # Verify there is ink below (the wordmark)
            if any(row_has_ink[y + 1 :]):
                return y
    raise RuntimeError("Could not detect gap between emblem and wordmark")


def crop_tight(im: Image.Image, pad: int = 20) -> Image.Image:
    bbox = im.getbbox()
    if not bbox:
        raise RuntimeError("Image has no non-transparent pixels")
    left, top, right, bottom = bbox
    left = max(0, left - pad)
    top = max(0, top - pad)
    right = min(im.width, right + pad)
    bottom = min(im.height, bottom + pad)
    return im.crop((left, top, right, bottom))


def make_square_icon(emblem: Image.Image, size: int, padding_ratio: float = 0.16) -> Image.Image:
    canvas = Image.new("RGBA", (size, size), (*IVORY, 255))
    max_dim = int(round(size * (1.0 - 2.0 * padding_ratio)))
    ew, eh = emblem.size
    scale = min(max_dim / ew, max_dim / eh)
    nw = max(1, int(round(ew * scale)))
    nh = max(1, int(round(eh * scale)))
    resized = emblem.resize((nw, nh), Image.Resampling.LANCZOS)
    ox = (size - nw) // 2
    oy = (size - nh) // 2
    canvas.alpha_composite(resized, (ox, oy))
    return canvas


def main() -> None:
    if not ORIGINAL.exists():
        raise FileNotFoundError(f"Missing original logo: {ORIGINAL}")

    orig = Image.open(ORIGINAL)
    lockup_full = color_to_alpha(orig)

    lockup_dark = crop_tight(lockup_full, pad=24)
    lockup_dark.save(BRAND_DIR / "arch-sthira-lockup-dark.png")

    split_y = find_emblem_split_y(lockup_full)
    emblem_region = lockup_full.crop((0, 0, lockup_full.width, split_y))
    emblem_dark = crop_tight(emblem_region, pad=20)
    emblem_dark.save(BRAND_DIR / "arch-sthira-emblem-dark.png")

    emblem_light = recolor_dark_green_to_ivory(emblem_dark)
    emblem_light.save(BRAND_DIR / "arch-sthira-emblem-light.png")

    icon_512 = make_square_icon(emblem_dark, 512)
    icon_512.save(APP_DIR / "icon.png")

    apple_180 = make_square_icon(emblem_dark, 180)
    apple_180.save(APP_DIR / "apple-icon.png")

    # Verification composites in /tmp
    preview_light = Image.new("RGBA", (emblem_light.width + 80, emblem_light.height + 80), (*FOREST, 255))
    preview_light.alpha_composite(emblem_light, (40, 40))
    preview_light.save("/tmp/preview-light-on-forest.png")

    preview_dark = Image.new("RGBA", (emblem_dark.width + 80, emblem_dark.height + 80), (*IVORY, 255))
    preview_dark.alpha_composite(emblem_dark, (40, 40))
    preview_dark.save("/tmp/preview-dark-on-ivory.png")

    print("Generated brand assets:")
    for p in [
        BRAND_DIR / "arch-sthira-emblem-dark.png",
        BRAND_DIR / "arch-sthira-emblem-light.png",
        BRAND_DIR / "arch-sthira-lockup-dark.png",
        APP_DIR / "icon.png",
        APP_DIR / "apple-icon.png",
    ]:
        im = Image.open(p)
        print(f"  {p.relative_to(ROOT)}: {im.size}")


if __name__ == "__main__":
    main()
