#!/usr/bin/env python3
"""一覧用壁紙プレビュー JPG に SAMPLE 透かしを焼き込む（原本 PNG は触らない）。"""

from __future__ import annotations

import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
PREVIEW_DIR = ROOT / "public/designshelf/images/odd/wallpaper/preview"


def _load_font(size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    candidates = [
        "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
        "/System/Library/Fonts/Helvetica.ttc",
        "/Library/Fonts/Arial Unicode.ttf",
    ]
    for path in candidates:
        if Path(path).is_file():
            try:
                return ImageFont.truetype(path, size=size)
            except OSError:
                continue
    return ImageFont.load_default()


def watermark(path: Path) -> None:
    base = Image.open(path).convert("RGBA")
    w, h = base.size
    overlay = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)

    main_font = _load_font(max(28, w // 10))
    sub_font = _load_font(max(14, w // 22))

    main_text = "SAMPLE"
    sub_text = "プレビュー用"

    main_bbox = draw.textbbox((0, 0), main_text, font=main_font)
    main_tw = main_bbox[2] - main_bbox[0]
    main_th = main_bbox[3] - main_bbox[1]

    sub_bbox = draw.textbbox((0, 0), sub_text, font=sub_font)
    sub_tw = sub_bbox[2] - sub_bbox[0]

    block_h = main_th + int(h * 0.02) + (sub_bbox[3] - sub_bbox[1])
    block_w = max(main_tw, sub_tw)

    tile = Image.new("RGBA", (block_w + 40, block_h + 40), (0, 0, 0, 0))
    tile_draw = ImageDraw.Draw(tile)
    tile_draw.text((20, 10), main_text, font=main_font, fill=(255, 255, 255, 72))
    tile_draw.text((20, 10 + main_th + int(h * 0.015)), sub_text, font=sub_font, fill=(255, 255, 255, 56))
    rotated = tile.rotate(35, expand=True, resample=Image.Resampling.BICUBIC)

    step_x = max(rotated.width, int(w * 0.55))
    step_y = max(rotated.height, int(h * 0.35))
    for y in range(-step_y, h + step_y, step_y):
        for x in range(-step_x, w + step_x, step_x):
            overlay.alpha_composite(rotated, (x, y))

    center_text = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    center_draw = ImageDraw.Draw(center_text)
    cx, cy = w // 2, h // 2
    center_draw.text(
        (cx - main_tw // 2, cy - block_h // 2),
        main_text,
        font=main_font,
        fill=(30, 30, 30, 100),
        stroke_width=2,
        stroke_fill=(255, 255, 255, 140),
    )
    center_draw.text(
        (cx - sub_tw // 2, cy - block_h // 2 + main_th + int(h * 0.015)),
        sub_text,
        font=sub_font,
        fill=(40, 40, 40, 90),
        stroke_width=1,
        stroke_fill=(255, 255, 255, 120),
    )
    overlay = Image.alpha_composite(overlay, center_text)

    out = Image.alpha_composite(base, overlay).convert("RGB")
    out.save(path, format="JPEG", quality=88, optimize=True)
    print(f"watermarked {path.name}")


def main() -> None:
    paths = sorted(PREVIEW_DIR.glob("*.jpg"))
    if not paths:
        raise SystemExit(f"no preview JPG in {PREVIEW_DIR}")
    for path in paths:
        watermark(path)


if __name__ == "__main__":
    main()