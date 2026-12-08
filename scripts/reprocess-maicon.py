#!/usr/bin/env python3
"""Reprocess MAICON photos from full-res sources in assets/source/."""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets"
SOURCE = ASSETS / "source"

HERO_BOTTOM_CROP_FRACTION = 0.20
HERO_MAX_WIDTH = 2400
HERO_JPEG_QUALITY = 82
HERO_WEBP_QUALITY = 82

SPEAKING_MAX_WIDTH = 1600
SPEAKING_JPEG_QUALITY = 80
SPEAKING_WEBP_QUALITY = 80

OG_SIZE = (1200, 630)


def resize_max_width(img: Image.Image, max_width: int) -> Image.Image:
    w, h = img.size
    if w <= max_width:
        return img
    new_h = round(h * max_width / w)
    return img.resize((max_width, new_h), Image.Resampling.LANCZOS)


def crop_hero_bottom(img: Image.Image) -> Image.Image:
    w, h = img.size
    keep_h = round(h * (1 - HERO_BOTTOM_CROP_FRACTION))
    return img.crop((0, 0, w, keep_h))


def center_crop_cover(img: Image.Image, target_w: int, target_h: int) -> Image.Image:
    sw, sh = img.size
    scale = max(target_w / sw, target_h / sh)
    nw, nh = round(sw * scale), round(sh * scale)
    resized = img.resize((nw, nh), Image.Resampling.LANCZOS)
    left = (nw - target_w) // 2
    top = (nh - target_h) // 2
    return resized.crop((left, top, left + target_w, top + target_h))


def save_jpeg_webp(img: Image.Image, base_path: Path, jpeg_q: int, webp_q: int) -> None:
    rgb = img.convert("RGB")
    rgb.save(base_path.with_suffix(".jpg"), "JPEG", quality=jpeg_q, optimize=True)
    rgb.save(base_path.with_suffix(".webp"), "WEBP", quality=webp_q, method=6)


def main() -> None:
    hero_src = SOURCE / "vsosa-speaking-maicon2.jpeg"
    speaking_src = SOURCE / "vsosa-speaking-maicon.jpeg"

    with Image.open(hero_src) as im:
        hero = crop_hero_bottom(im)
        hero = resize_max_width(hero, HERO_MAX_WIDTH)
        save_jpeg_webp(hero, ASSETS / "hero-maicon", HERO_JPEG_QUALITY, HERO_WEBP_QUALITY)
        og = center_crop_cover(hero, *OG_SIZE)
        og.convert("RGB").save(ASSETS / "og-image.jpg", "JPEG", quality=85, optimize=True)

    with Image.open(speaking_src) as im:
        speaking = resize_max_width(im, SPEAKING_MAX_WIDTH)
        save_jpeg_webp(speaking, ASSETS / "speaking-maicon", SPEAKING_JPEG_QUALITY, SPEAKING_WEBP_QUALITY)


if __name__ == "__main__":
    main()