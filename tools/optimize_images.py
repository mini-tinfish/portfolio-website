"""
Generate web-optimised copies of the supplied master images.

Masters (the files you supply) are never modified. Derivatives are written
next to them with a width suffix, e.g. hero-portrait.jpg -> hero-portrait-640.webp.
All metadata (EXIF, XMP, Canva IDs) is stripped from the derivatives.

Usage (from the repository root, with Pillow installed):
    python tools/optimize_images.py

Re-run it whenever you replace a master image.
"""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "assets" / "img"

# master path -> (widths, quality, crop-to-visible-pixels)
JOBS = {
    "portraits/hero-portrait.jpg":     ([640, 1000], 84, False),
    "ornaments/frame-gilt.png":        ([700, 1100], 86, False),
    "brand/emblem-tinfish.png":        ([160, 480], 88, True),
    "vignettes/vignette-medieval.png": ([400, 800], 86, True),
    "textures/texture-walnut.jpg":     ([1200], 78, False),
}


def crop_to_content(im: Image.Image, pad: int = 8) -> Image.Image:
    """Trim fully transparent margins so CSS can position the artwork precisely."""
    if im.mode != "RGBA":
        return im
    box = im.getchannel("A").point(lambda a: 255 if a > 8 else 0).getbbox()
    if not box:
        return im
    l, t, r, b = box
    return im.crop((max(l - pad, 0), max(t - pad, 0),
                    min(r + pad, im.width), min(b + pad, im.height)))


def clean_copy(im: Image.Image) -> Image.Image:
    """Return a copy with pixel data only (drops EXIF/XMP/ICC text chunks)."""
    mode = "RGBA" if im.mode in ("RGBA", "LA", "P") else "RGB"
    out = Image.new(mode, im.size)
    out.paste(im.convert(mode))
    return out


def run() -> None:
    for rel, (widths, quality, crop) in JOBS.items():
        src = IMG / rel
        if not src.exists():
            print(f"skip (missing): {rel}")
            continue
        im = clean_copy(Image.open(src))
        if crop:
            im = crop_to_content(im)
        for w in widths:
            w = min(w, im.width)
            h = round(im.height * w / im.width)
            out = im.resize((w, h), Image.LANCZOS)
            dest = src.with_name(f"{src.stem}-{w}.webp")
            out.save(dest, "WEBP", quality=quality, method=6)
            print(f"{rel} -> {dest.relative_to(ROOT)} ({w}x{h}, {dest.stat().st_size // 1024} KB)")

    # Frieze tiles from the ornament rule: trimmed tight to the artwork so that
    # repeated copies join edge to edge, plus a vertical (rotated) version.
    rule_src = IMG / "ornaments/ornament-rule.png"
    if rule_src.exists():
        rule = crop_to_content(clean_copy(Image.open(rule_src)), pad=0)
        alpha = rule.getchannel("A")
        tile = Image.new("RGBA", rule.size, (0, 0, 0, 0))
        tile.putalpha(alpha)
        tile = tile.resize((800, round(tile.height * 800 / tile.width)), Image.LANCZOS)
        for name, im in (("ornament-rule-tile.webp", tile),
                         ("ornament-rule-tile-vertical.webp", tile.rotate(90, expand=True))):
            dest = rule_src.with_name(name)
            im.save(dest, "WEBP", lossless=True, method=6)
            print(f"frieze -> {dest.relative_to(ROOT)} ({im.width}x{im.height}, {dest.stat().st_size // 1024} KB)")

    # Favicons from the emblem (square canvas, fish centred)
    fish = crop_to_content(clean_copy(Image.open(IMG / "brand/emblem-tinfish.png")), pad=0)

    def square(size: int, bg=None, scale: float = 0.92) -> Image.Image:
        canvas = Image.new("RGBA", (size, size), bg or (0, 0, 0, 0))
        fw = round(size * scale)
        fh = round(fish.height * fw / fish.width)
        canvas.alpha_composite(fish.resize((fw, fh), Image.LANCZOS),
                               ((size - fw) // 2, (size - fh) // 2))
        return canvas

    square(256).save(ROOT / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
    square(180, bg=(44, 33, 27, 255), scale=0.8).convert("RGB").save(ROOT / "apple-touch-icon.png")
    print("favicon.ico, apple-touch-icon.png")


if __name__ == "__main__":
    run()
