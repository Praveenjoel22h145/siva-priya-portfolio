#!/usr/bin/env python3
"""
Reusable poster processing pipeline for Siva Priya's portfolio.

Usage:
    python scripts/process-posters.py
    python scripts/process-posters.py --source "C:\\priya portfolio\\Posters" --out "public/posters"

What it does:
1. Scans all subfolders inside the source directory for images (.png, .jpg, .jpeg,
   .webp, .bmp, .tif, .tiff) and PDFs (page 1 if PyMuPDF/fitz is available).
2. Shuffles deterministically and interleaves groups so consecutive posters are
   visually varied (without saving any folder/brand/file names anywhere).
3. Exports optimized WebP copies:
   - Full view: p-001.webp (max 1600px)
   - Thumbnail: p-001-thumb.webp (max 600px)
4. Generates a 1200x630 Open Graph collage (public/og-image.jpg) using 4 posters.
5. Writes src/data/posters.json containing only neutral paths & dimensions.

Originals in the source directory are NEVER modified, moved, or deleted.
"""

from __future__ import annotations

import argparse
import json
import random
from collections import defaultdict
from pathlib import Path
from typing import List, Optional, Tuple

from PIL import Image, ImageDraw, ImageFilter, ImageOps

SUPPORTED_IMAGE_EXTS = {".png", ".jpg", ".jpeg", ".webp", ".bmp", ".tif", ".tiff"}
SUPPORTED_PDF_EXTS = {".pdf"}

DEFAULT_SOURCE = Path(r"C:\priya portfolio\Posters")
PROJECT_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_OUT_DIR = PROJECT_ROOT / "public" / "posters"
DEFAULT_JSON = PROJECT_ROOT / "src" / "data" / "posters.json"
DEFAULT_OG = PROJECT_ROOT / "public" / "og-image.jpg"


def load_image(path: Path) -> Optional[Image.Image]:
    """Load an image (or page 1 of a PDF) as an EXIF-corrected RGB/RGBA Image."""
    ext = path.suffix.lower()
    if ext in SUPPORTED_IMAGE_EXTS:
        with Image.open(path) as img:
            img = ImageOps.exif_transpose(img)
            # Flatten transparency onto deep plum so PNG edges blend cleanly
            if img.mode in ("RGBA", "LA", "P"):
                rgba = img.convert("RGBA")
                bg = Image.new("RGBA", rgba.size, (26, 10, 20, 255))
                bg.alpha_composite(rgba)
                return bg.convert("RGB")
            return img.convert("RGB")

    if ext in SUPPORTED_PDF_EXTS:
        try:
            import fitz  # PyMuPDF
        except ImportError:
            print(f"[warn] Skipping PDF (install pymupdf to convert): {path.name}")
            return None
        doc = fitz.open(path)
        if len(doc) == 0:
            return None
        page = doc[0]
        pix = page.get_pixmap(dpi=200, alpha=False)
        img = Image.frombytes("RGB", [pix.width, pix.height], pix.samples)
        doc.close()
        return img

    return None


def resize_max(img: Image.Image, max_side: int) -> Image.Image:
    """Resize proportionally so the longest dimension is at most max_side."""
    w, h = img.size
    longest = max(w, h)
    if longest <= max_side:
        return img.copy()
    scale = max_side / float(longest)
    new_size = (max(1, round(w * scale)), max(1, round(h * scale)))
    return img.resize(new_size, Image.Resampling.LANCZOS)


def interleave_deterministically(files: List[Path], source_root: Path, seed: int = 2026) -> List[Path]:
    """Shuffle within groups and round-robin interleave so no group clusters together."""
    rng = random.Random(seed)
    buckets = defaultdict(list)

    for f in sorted(files):
        rel_parent = str(f.parent.relative_to(source_root))
        buckets[rel_parent].append(f)

    bucket_keys = sorted(buckets.keys())
    rng.shuffle(bucket_keys)
    for k in bucket_keys:
        rng.shuffle(buckets[k])

    # Strict round-robin interleave so posters mix cleanly across rows AND columns
    result: List[Path] = []
    round_idx = 0
    while any(buckets.values()):
        key = bucket_keys[round_idx % len(bucket_keys)]
        if buckets[key]:
            result.append(buckets[key].pop(0))
        round_idx += 1

    return result


def build_og_collage(images: List[Image.Image], output_path: Path) -> None:
    """Create a 1200x630 Open Graph preview image using up to 4 posters."""
    canvas_w, canvas_h = 1200, 630
    bg = Image.new("RGB", (canvas_w, canvas_h), (26, 10, 20))

    # Subtle magenta radial glow
    glow = Image.new("RGB", (canvas_w, canvas_h), (0, 0, 0))
    draw_glow = ImageDraw.Draw(glow)
    draw_glow.ellipse((780, -180, 1460, 500), fill=(195, 18, 130))
    draw_glow.ellipse((-260, 260, 420, 940), fill=(120, 10, 76))
    glow = glow.filter(ImageFilter.GaussianBlur(120))
    bg = Image.blend(bg, glow, 0.55)

    picks = images[:4]
    if not picks:
        bg.save(output_path, "JPEG", quality=88)
        return

    # Arrange 4 posters cleanly across the 1200x630 frame with rounded corners
    padding = 40
    gap = 24
    col_w = (canvas_w - padding * 2 - gap * 3) // 4
    card_h = canvas_h - padding * 2 - 40

    draw = ImageDraw.Draw(bg)
    for idx, src in enumerate(picks):
        fitted = ImageOps.fit(src, (col_w, card_h), method=Image.Resampling.LANCZOS)
        mask = Image.new("L", (col_w, card_h), 0)
        mask_draw = ImageDraw.Draw(mask)
        mask_draw.rounded_rectangle((0, 0, col_w, card_h), radius=20, fill=255)

        x = padding + idx * (col_w + gap)
        y = padding + (20 if idx % 2 == 0 else 0)
        bg.paste(fitted, (x, y), mask)
        draw.rounded_rectangle((x, y, x + col_w, y + card_h), radius=20, outline=(246, 198, 220), width=1)

    output_path.parent.mkdir(parents=True, exist_ok=True)
    bg.save(output_path, "JPEG", quality=88, optimize=True)


def main() -> None:
    parser = argparse.ArgumentParser(description="Process portfolio posters into WebP gallery assets.")
    parser.add_argument("--source", type=Path, default=DEFAULT_SOURCE, help="Root folder containing poster subfolders")
    parser.add_argument("--out", type=Path, default=DEFAULT_OUT_DIR, help="Output folder for generated WebP files")
    parser.add_argument("--json", type=Path, default=DEFAULT_JSON, help="Output JSON manifest path")
    parser.add_argument("--og", type=Path, default=DEFAULT_OG, help="Output Open Graph image path")
    parser.add_argument("--seed", type=int, default=2026, help="Deterministic shuffle seed")
    args = parser.parse_args()

    if not args.source.exists():
        raise SystemExit(f"Source directory not found: {args.source}")

    raw_files = [
        p for p in args.source.rglob("*")
        if p.is_file() and p.suffix.lower() in (SUPPORTED_IMAGE_EXTS | SUPPORTED_PDF_EXTS)
    ]

    if not raw_files:
        raise SystemExit(f"No supported poster files found in: {args.source}")

    ordered_files = interleave_deterministically(raw_files, args.source, seed=args.seed)

    # Clear previously generated neutral WebP files before rewriting
    args.out.mkdir(parents=True, exist_ok=True)
    for existing in args.out.glob("p-*.webp"):
        existing.unlink()

    manifest = []
    og_sources: List[Image.Image] = []

    for index, path in enumerate(ordered_files, start=1):
        img = load_image(path)
        if img is None:
            continue

        pid = f"p-{len(manifest) + 1:03d}"
        full_img = resize_max(img, 1600)
        thumb_img = resize_max(img, 600)

        full_path = args.out / f"{pid}.webp"
        thumb_path = args.out / f"{pid}-thumb.webp"

        full_img.save(full_path, "WEBP", quality=84, method=6)
        thumb_img.save(thumb_path, "WEBP", quality=80, method=6)

        manifest.append(
            {
                "id": pid,
                "src": f"/posters/{pid}.webp",
                "thumb": f"/posters/{pid}-thumb.webp",
                "width": full_img.width,
                "height": full_img.height,
            }
        )

        # Pick spaced posters for the OG collage
        if len(og_sources) < 4:
            og_sources.append(thumb_img.copy())

    args.json.parent.mkdir(parents=True, exist_ok=True)
    args.json.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")

    build_og_collage(og_sources, args.og)

    print(f"Processed {len(manifest)} posters -> {args.out}")
    print(f"Manifest written -> {args.json}")
    print(f"Open Graph image written -> {args.og}")


if __name__ == "__main__":
    main()
