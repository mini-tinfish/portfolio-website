"""
Redact sensitive areas of photographs before they are published.

Regions are painted over with a solid colour sampled from nearby clean
background (never blurred: blurred text can sometimes be recovered). The
originals are never modified; full-resolution redacted copies, metadata
stripped, are written to masters/photos/redacted/ (git-ignored) for review,
and a cropped variant alongside. Web derivatives are made from these by
tools/optimize_images.py.

This file records only rectangle coordinates, never what was underneath.

Usage (from the repository root, with Pillow installed in a venv):
    python tools/redact_photos.py
"""
from pathlib import Path

from PIL import Image, ImageFilter, ImageStat

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "masters" / "photos" / "redacted"

# source -> {"regions": [(left, top, right, bottom, sample_box)], "crop": box or None}
# Coordinates are in the original image's pixels (2880 x 2160).
REDACTIONS = {
    # NCAE Cyber Games, after the regional results: a whiteboard behind the team
    # shows credentials (above and either side of the left-hand team member).
    "public/images/ncae2026_postComp.jpg": {
        "regions": [
            (290, 465, 810, 682, (120, 470, 280, 680)),   # main block above the heads
            (318, 682, 381, 805, (120, 690, 280, 800)),   # left of the first head
            (538, 700, 680, 762, (690, 700, 790, 760)),   # right of the first head (upper)
            (549, 762, 680, 832, (690, 760, 790, 830)),   # right of the first head (lower)
        ],
        "crop": (0, 560, 2880, 2160),                    # also offer a tighter crop
    },
}


def redact(path: str, spec: dict) -> None:
    src = ROOT / path
    im = Image.open(src).convert("RGB")             # pixel data only: no EXIF/ICC/XMP
    mask = Image.new("L", im.size, 0)
    painted = im.copy()
    for left, top, right, bottom, sample in spec["regions"]:
        colour = tuple(round(c) for c in ImageStat.Stat(im.crop(sample)).median)
        painted.paste(colour, (left, top, right, bottom))
        mask.paste(255, (left, top, right, bottom))
    # Soften only the outermost 2px of each patch so it sits in the board;
    # the interior stays solid, so nothing underneath survives.
    soft = mask.filter(ImageFilter.GaussianBlur(1.5))
    soft = Image.composite(mask, soft, mask.point(lambda v: 255 if v == 255 else 0).filter(ImageFilter.MinFilter(7)))
    out = Image.composite(painted, im, soft)

    OUT.mkdir(parents=True, exist_ok=True)
    stem = Path(path).stem
    full = OUT / f"{stem}-redacted.jpg"
    out.save(full, "JPEG", quality=90, optimize=True)
    print(f"{path} -> {full.relative_to(ROOT)} ({out.width}x{out.height})")
    if spec.get("crop"):
        cropped = out.crop(spec["crop"])
        dest = OUT / f"{stem}-redacted-cropped.jpg"
        cropped.save(dest, "JPEG", quality=90, optimize=True)
        print(f"{path} -> {dest.relative_to(ROOT)} ({cropped.width}x{cropped.height})")


if __name__ == "__main__":
    for source, spec in REDACTIONS.items():
        redact(source, spec)
