"""
Generate web-optimised copies of the supplied master images.

Masters live in masters/<group>/ (git-ignored: they carry Canva metadata) and
are never modified. Derivatives are written to src/assets/img/<group>/ with a
width suffix, e.g. masters/portraits/hero-portrait.jpg ->
src/assets/img/portraits/hero-portrait-640.webp. Favicons go to public/.
All metadata (EXIF, XMP, ICC, Canva IDs) is stripped from the derivatives.

Usage (from the repository root, with Pillow installed in a venv):
    python tools/optimize_images.py

Re-run it whenever you replace or add a master image.
"""
from pathlib import Path

from PIL import Image, ImageOps, ImageStat

ROOT = Path(__file__).resolve().parent.parent
MASTERS = ROOT / "masters"
OUT = ROOT / "src" / "assets" / "img"
PUBLIC = ROOT / "public"

# master path -> (widths, quality, crop-to-visible-pixels[, crop padding in px])
# Widths larger than the (cropped) artwork are capped at its own width, and
# the file is named after the width actually written. Padding defaults to 8;
# 0 trims flush (needed where CSS positions text against the artwork).
JOBS = {
    # November 2026, second set
    "ornaments/frame-nameplate.png":     ([800, 1109], 90, True, 0),  # name sits in its interior
    "ornaments/ribbon-bookmark.png":     ([149], 88, True, 0),        # ribbon with bead and key
    "ornaments/ornament-paperclip.png":  ([140, 283], 90, True, 0),   # brass bulldog clip
    "ornaments/ornament-lace.png":       ([800, 1200], 86, True, 0),  # scalloped lace trim
    "textures/texture-leather.jpg":      ([1200], 80, False),         # not seamless: used at cover size
    "textures/paper-manuscript.png":     ([400, 735], 84, True, 0),   # handwritten letter
    "ornaments/botanical-fern.png":      ([300, 600], 86, True),
    "ornaments/botanical-flower2.png":   ([300, 600], 86, True),      # burgundy roses (for Contact)
    "portraits/hero-portrait.jpg":       ([640, 1000], 84, False),
    "ornaments/frame-gilt.png":          ([700, 1100], 86, False),
    "vignettes/vignette-medieval.png":   ([400, 800], 86, True),
    "vignettes/vignette-2.png":          ([300, 600], 86, True),   # rabbit with trumpet
    "vignettes/vignette-3.png":          ([300, 600], 86, True),   # fox carrying a goose
    "textures/texture-walnut.jpg":       ([1200], 78, False),
    "banners/banner-illustration.png":   ([900, 1400, 1800], 82, False),
    "ornaments/botanical-flower1.png":   ([300, 600], 86, True),
    "ornaments/seal-wax.png":            ([160, 320], 88, True),
    # Kept uncropped: the four corners sit where CSS border-image expects them.
    "ornaments/photo-corner.png":        ([300], 90, False),
}

# Deckle-edged parchment, trimmed flush to its torn edge so CSS border-image
# can slice the edges off and stretch only the paper in between.
PAPER = "textures/paper-scrap.png"

# Photographs from the previous site (public/images/, already published) that
# the new pages use. Clean copies, metadata stripped, go to src/assets/img/photos/.
# Not used: ncae2026_postComp.jpg (a whiteboard in it shows credentials).
LEGACY = ROOT / "public" / "images"
PHOTOS = {
    "band2025_performance.jpg": ("wind-ensemble", [600, 1000], 82),
    "gwc2025_execBoard.jpg":    ("gwc-board", [600, 1000], 82),
}

# The botanical wallpaper repeats every ~722.4 x 430.3 px (measured by
# self-similarity). One repeat is cut out so CSS can tile it without seams.
BOTANICAL_REPEAT = (722, 430)
BOTANICAL_ORIGIN = (240, 300)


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


def dest_for(rel: str, name: str) -> Path:
    d = OUT / Path(rel).parent
    d.mkdir(parents=True, exist_ok=True)
    return d / name


def alpha_mask(im: Image.Image) -> Image.Image:
    """Keep only the alpha channel (black pixels), for use as a CSS mask."""
    tile = Image.new("RGBA", im.size, (0, 0, 0, 0))
    tile.putalpha(im.getchannel("A"))
    return tile


def report(dest: Path, im: Image.Image) -> None:
    print(f"  -> {dest.relative_to(ROOT)} ({im.width}x{im.height}, {dest.stat().st_size // 1024} KB)")


def run() -> None:
    for rel, (widths, quality, crop, *rest) in JOBS.items():
        src = MASTERS / rel
        if not src.exists():
            print(f"skip (missing): {rel}")
            continue
        print(rel)
        im = clean_copy(Image.open(src))
        if crop:
            im = crop_to_content(im, pad=rest[0] if rest else 8)
        for w in widths:
            w = min(w, im.width)
            h = round(im.height * w / im.width)
            out = im.resize((w, h), Image.LANCZOS)
            dest = dest_for(rel, f"{src.stem}-{w}.webp")
            out.save(dest, "WEBP", quality=quality, method=6)
            report(dest, out)

    # Parchment scrap for paper labels (see PAPER above).
    if (MASTERS / PAPER).exists():
        print(PAPER)
        paper = crop_to_content(clean_copy(Image.open(MASTERS / PAPER)), pad=0)
        w = 900
        out = paper.resize((w, round(paper.height * w / paper.width)), Image.LANCZOS)
        dest = dest_for(PAPER, f"paper-scrap-{w}.webp")
        out.save(dest, "WEBP", quality=82, method=6)
        report(dest, out)

        # Clean-cut paper of any shape: the centre of the same sheet (no torn
        # edge), mirrored 2×2 so it repeats without seams.
        W, H = paper.size
        middle = paper.crop((int(W * 0.2), int(H * 0.2), int(W * 0.8), int(H * 0.8))).convert("RGB")
        mw, mh = middle.size
        tile = Image.new("RGB", (mw * 2, mh * 2))
        tile.paste(middle, (0, 0))
        tile.paste(ImageOps.mirror(middle), (mw, 0))
        tile.paste(ImageOps.flip(middle), (0, mh))
        tile.paste(ImageOps.flip(ImageOps.mirror(middle)), (mw, mh))
        tile = tile.resize((800, round(tile.height * 800 / tile.width)), Image.LANCZOS)
        dest = dest_for(PAPER, "paper-sheet-tile.webp")
        tile.save(dest, "WEBP", quality=80, method=6)
        report(dest, tile)

    # Frieze tile from the ornament rule: trimmed tight to the artwork so that
    # repeated copies join edge to edge.
    rel = "ornaments/ornament-rule.png"
    if (MASTERS / rel).exists():
        print(rel)
        rule = alpha_mask(crop_to_content(clean_copy(Image.open(MASTERS / rel)), pad=0))
        rule = rule.resize((800, round(rule.height * 800 / rule.width)), Image.LANCZOS)
        dest = dest_for(rel, "ornament-rule-tile.webp")
        rule.save(dest, "WEBP", lossless=True, method=6)
        report(dest, rule)

        # The centrepiece alone, for the small ornament beneath section headings:
        # the two mirrored scrolls where they meet, cut at the sparsest columns of
        # the engraving (so no flourish is sliced through), at a larger scale.
        art = alpha_mask(crop_to_content(clean_copy(Image.open(MASTERS / rel)), pad=0))
        a = art.getchannel("A")
        w, h = art.size
        col = [ImageStat.Stat(a.crop((x, 0, x + 1, h))).sum[0] for x in range(w)]

        def sparsest(lo, hi):
            return min(range(int(w * lo), int(w * hi)), key=lambda x: col[x])

        left, right = sparsest(0.22, 0.30), sparsest(0.70, 0.78)
        centre = crop_to_content(art.crop((left, 0, right, h)), pad=2)
        out_h = 120
        centre = centre.resize((round(centre.width * out_h / centre.height), out_h), Image.LANCZOS)
        dest = dest_for(rel, "ornament-rule-centre.webp")
        centre.save(dest, "WEBP", lossless=True, method=6)
        report(dest, centre)

    # Personal photographs: every image in masters/photos/<album>/ (see personal_photos)
    personal_photos()

    # Photographs from the previous site
    for name, (slug, widths, quality) in PHOTOS.items():
        src = LEGACY / name
        if not src.exists():
            print(f"skip (missing): {name}")
            continue
        print(f"public/images/{name}")
        photo = clean_copy(ImageOps.exif_transpose(Image.open(src)))
        for w in widths:
            w = min(w, photo.width)
            out = photo.resize((w, round(photo.height * w / photo.width)), Image.LANCZOS)
            dest = OUT / "photos" / f"{slug}-{w}.webp"
            dest.parent.mkdir(parents=True, exist_ok=True)
            out.save(dest, "WEBP", quality=quality, method=6)
            report(dest, out)

    # Corner ornament: black line art -> alpha-only mask, trimmed flush to the
    # artwork so it sits exactly in a corner. Drawn as a bottom-left corner;
    # CSS mirrors it for the other three.
    rel = "ornaments/ornament-corner.png"
    if (MASTERS / rel).exists():
        print(rel)
        corner = alpha_mask(crop_to_content(clean_copy(Image.open(MASTERS / rel)), pad=0))
        dest = dest_for(rel, "ornament-corner-mask.webp")
        corner.save(dest, "WEBP", lossless=True, method=6)
        report(dest, corner)

    # Botanical wallpaper: one seamless repeat, full resolution.
    rel = "textures/texture-botanical.jpg"
    if (MASTERS / rel).exists():
        print(rel)
        wall = clean_copy(Image.open(MASTERS / rel))
        x, y = BOTANICAL_ORIGIN
        w, h = BOTANICAL_REPEAT
        tile = wall.crop((x, y, x + w, y + h))
        dest = dest_for(rel, f"texture-botanical-tile-{w}.webp")
        tile.save(dest, "WEBP", quality=82, method=6)
        report(dest, tile)

    # Favicons: a plain typographic "EMT" monogram (Almendra Bold, brass on walnut)
    monogram_icons()


def monogram_icons() -> None:
    """favicon.ico and apple-touch-icon.png: "EMT" in Almendra Bold, brass on walnut."""
    from PIL import ImageDraw, ImageFont
    font_path = ROOT / "src" / "assets" / "fonts" / "almendra-bold-latin.woff2"

    def tile(size: int, border: bool) -> Image.Image:
        im = Image.new("RGBA", (size, size), (44, 33, 27, 255))
        draw = ImageDraw.Draw(im)
        if border:                           # a single brass rule, only where it stays crisp
            inset = round(size * 0.07)
            draw.rectangle((inset, inset, size - 1 - inset, size - 1 - inset), outline=(184, 155, 101, 255), width=max(1, size // 40))
        target = size * (0.74 if border else 0.94)
        font_size = size
        font = ImageFont.truetype(str(font_path), font_size)
        while font.getbbox("EMT")[2] - font.getbbox("EMT")[0] > target:
            font_size -= 1
            font = ImageFont.truetype(str(font_path), font_size)
        l, t, r, b = font.getbbox("EMT")
        draw.text(((size - (r - l)) / 2 - l, (size - (b - t)) / 2 - t), "EMT", font=font, fill=(212, 188, 138, 255))
        return im

    big = tile(256, border=False)
    big.save(PUBLIC / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
    tile(180, border=True).convert("RGB").save(PUBLIC / "apple-touch-icon.png")
    print("favicon.ico, apple-touch-icon.png -> public/ (EMT monogram)")


PHOTO_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp", ".tif", ".tiff"}
PROTECTED_ALBUM = "originals"   # masters/photos/originals/: kept for the record, never published
PHOTO_WIDTHS = [600, 1200]


def to_srgb(im: Image.Image) -> Image.Image:
    """Convert from an embedded colour profile (e.g. iPhone Display P3) to sRGB,
    so stripping the profile does not change how the colours look."""
    icc = im.info.get("icc_profile")
    if not icc:
        return im.convert("RGB")
    try:
        from io import BytesIO
        from PIL import ImageCms
        source = ImageCms.ImageCmsProfile(BytesIO(icc))
        return ImageCms.profileToProfile(im.convert("RGB"), source, ImageCms.createProfile("sRGB"), outputMode="RGB")
    except Exception as error:   # unreadable profile: keep the pixels as they are
        print(f"  (colour profile not converted: {error})")
        return im.convert("RGB")


def personal_photos() -> None:
    """
    Personal photographs live in masters/photos/<album>/ (git-ignored), e.g.
    masters/photos/study-abroad/rome-colosseum.jpg. Each becomes
    src/assets/img/photos/<album>/<name>-600.webp and -1200.webp: upright
    (camera orientation applied), sRGB, and stripped of all metadata
    (EXIF, GPS, camera details, XMP, colour profile). Originals are never
    modified. HEIC files must be exported as JPEG first.
    """
    root = MASTERS / "photos"
    if not root.exists():
        return
    for src in sorted(root.rglob("*")):
        # Protected originals (e.g. the unredacted NCAE photo) are never processed.
        if PROTECTED_ALBUM in src.relative_to(root).parts:
            continue
        if src.suffix.lower() == ".heic":
            print(f"skip (export as JPEG first): {src.relative_to(ROOT)}")
            continue
        if not src.is_file() or src.suffix.lower() not in PHOTO_EXTENSIONS:
            continue
        album = src.parent.relative_to(root)
        slug = "".join(c if c.isalnum() else "-" for c in src.stem.lower()).strip("-")
        print(f"photos/{album.as_posix()}/{src.name}")
        im = Image.open(src)
        if 0x8825 in im.getexif():
            print("  note: the original contains GPS location data (removed from the web copies)")
        im = to_srgb(ImageOps.exif_transpose(im))
        for w in PHOTO_WIDTHS:
            w = min(w, im.width)
            out = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
            dest = OUT / "photos" / album / f"{slug}-{w}.webp"
            dest.parent.mkdir(parents=True, exist_ok=True)
            clean = Image.new("RGB", out.size)
            clean.paste(out)                      # pixel data only
            clean.save(dest, "WEBP", quality=82, method=6)
            report(dest, clean)


SCREENSHOT_EXTENSIONS = {".png", ".jpg", ".jpeg", ".webp"}
SCREENSHOT_WIDTHS = [800, 1600]


def project_screenshots(src_root: Path | None = None, out_dir: Path | None = None) -> None:
    """
    Project screenshots live in masters/projects/ (git-ignored), e.g.
    grc-dashboard.png, grc-dashboard-2.png. Each becomes
    src/assets/img/projects/<name>-800.webp and -1600.webp (never upscaled,
    aspect ratio kept), sRGB, stripped of all metadata, and is listed with its
    size in screenshots.json. A screenshot appears on the site only once its
    project in src/data/projects.js names it and gives it alt text.

    Every previous derivative is deleted first: the site bundles whatever is
    in the folder, so a screenshot removed from masters/ must not linger.
    Check each screenshot for confidential content (workplace data, names,
    internal systems) before adding it; use fictional data only.
    """
    import json
    root = src_root or MASTERS / "projects"
    out = out_dir or OUT / "projects"
    out.mkdir(parents=True, exist_ok=True)
    for old in out.glob("*.webp"):
        old.unlink()
    manifest = {}
    for src in sorted(root.glob("*")) if root.exists() else []:
        if not src.is_file() or src.suffix.lower() not in SCREENSHOT_EXTENSIONS:
            continue
        slug = "".join(c if c.isalnum() else "-" for c in src.stem.lower()).strip("-")
        print(f"projects/{src.name}")
        im = ImageOps.exif_transpose(Image.open(src))
        if im.mode in ("RGBA", "LA", "P"):
            im = im.convert("RGBA")
            flat = Image.new("RGBA", im.size, (255, 255, 255, 255))
            flat.alpha_composite(im)
            im = flat
        im = to_srgb(im)
        widths = sorted({min(w, im.width) for w in SCREENSHOT_WIDTHS})
        for w in widths:
            resized = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
            clean = Image.new("RGB", resized.size)
            clean.paste(resized)                  # pixel data only
            dest = out / f"{slug}-{w}.webp"
            clean.save(dest, "WEBP", quality=88, method=6)
            report(dest, clean)
        largest = widths[-1]
        manifest[slug] = {"width": largest, "height": round(im.height * largest / im.width), "widths": widths}
    (out / "screenshots.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    print(f"screenshots.json: {len(manifest)} screenshot(s)")


if __name__ == "__main__":
    run()
    project_screenshots()
