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
    "textures/paper-manuscript.png":     ([400, 735], 84, True, 0),   # handwritten letter
    "ornaments/botanical-fern.png":      ([300, 600], 86, True),
    "ornaments/botanical-flower2.png":   ([300, 600], 86, True),      # burgundy roses (for Contact)
    # The homepage portrait is published through scripts/approved-assets.json
    # ("hero-portrait", kind "portrait"): see publish_approved.
    "ornaments/frame-gilt.png":          ([700, 1100], 86, False),
    "vignettes/vignette-medieval.png":   ([400, 800], 86, True),
    "vignettes/vignette-2.png":          ([300, 600], 86, True),   # rabbit with trumpet
    "vignettes/vignette-3.png":          ([300, 600], 86, True),   # fox carrying a goose
    # Leather and walnut: made into seamless tiles by seamless_textures() below.
    "banners/banner-illustration.png":   ([900, 1400, 1800], 82, False),
    "ornaments/botanical-flower1.png":   ([300, 600], 86, True),
    "ornaments/seal-wax.png":            ([160, 320], 88, True),
    # Kept uncropped: the four corners sit where CSS border-image expects them.
    "ornaments/photo-corner.png":        ([300], 90, False),
}

# Web copies named after what they show rather than after the supplied file
# (master path -> output folder/stem under src/assets/img/). The masters keep
# their own names, as the external backup does.
OUTPUT_NAMES = {
    "vignettes/vignette-medieval.png":   "drolleries/drollery-dragon",
    "vignettes/vignette-2.png":          "drolleries/drollery-rabbit",
    "vignettes/vignette-3.png":          "drolleries/drollery-fox",
    "ornaments/botanical-fern.png":      "botanicals/botanical-fern",
    "ornaments/botanical-flower1.png":   "botanicals/botanical-pressed-flower",
    "ornaments/botanical-flower2.png":   "botanicals/botanical-roses",
}

# Deckle-edged parchment, trimmed flush to its torn edge so CSS border-image
# can slice the edges off and stretch only the paper in between.
PAPER = "textures/paper-scrap.png"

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


# Leather and walnut are repeated across the page, so each is made into a
# seamless tile: the original is crossfaded, near its edges only, with a copy
# of itself offset by half its size (whose edges are the original's middle,
# so the result wraps without a join). Nothing is generated or retouched;
# the grain is the supplied texture's own. Name -> (master, quality, band).
SEAMLESS = {
    "texture-leather-tile": ("textures/texture-leather.jpg", 84, 0.22),
    "texture-walnut-tile": ("textures/texture-walnut.jpg", 82, 0.18),
}


def seamless_tile(im: Image.Image, band: float) -> Image.Image:
    im = im.convert("RGB")
    w, h = im.size
    from PIL import ImageChops
    shifted = ImageChops.offset(im, w // 2, h // 2)
    # weight: 1 in the middle, easing to 0 within `band` of any edge
    ramp_w, ramp_h = max(1, int(w * band)), max(1, int(h * band))
    def ease(t: float) -> float:
        t = min(max(t, 0.0), 1.0)
        return t * t * (3 - 2 * t)
    xs = [ease(min(x, w - 1 - x) / ramp_w) for x in range(w)]
    ys = [ease(min(y, h - 1 - y) / ramp_h) for y in range(h)]
    mask = Image.new("L", (w, h))
    mask.putdata([round(255 * min(xv, yv)) for yv in ys for xv in xs])
    return Image.composite(im, shifted, mask)


def seamless_textures() -> None:
    for name, (rel, quality, band) in SEAMLESS.items():
        src = MASTERS / rel
        if not src.exists():
            print(f"skip (missing): {rel}")
            continue
        tile = seamless_tile(clean_copy(Image.open(src)), band)
        dest = dest_for(rel, f"{name}-{tile.width}.webp")
        tile.save(dest, "WEBP", quality=quality, method=6)
        report(dest, tile)
        stale = dest_for(rel, f"{Path(rel).stem}-{tile.width}.webp")   # the old, non-tiling copy
        if stale.exists():
            stale.unlink()
            print(f"  removed: {stale.relative_to(ROOT)}")


def run() -> None:
    seamless_textures()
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
            out_rel = OUTPUT_NAMES.get(rel, str(Path(rel).with_suffix("")))
            dest = dest_for(out_rel, f"{Path(out_rel).name}-{w}.webp")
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
MANIFEST = ROOT / "scripts" / "approved-assets.json"
BLOCKED = ROOT / "scripts" / "blocked-assets.json"
REGISTER = OUT / "published.json"
PUBLISHABLE = {"approved", "preview"}
WIDTHS = {"photo": [600, 1200], "screenshot": [800, 1600, 1920], "cover": [180, 360], "portrait": [640, 1000]}
QUALITY = {"photo": 82, "screenshot": 88, "cover": 80, "portrait": 84}
FOLDERS = {"screenshot": "projects", "cover": "covers", "portrait": "portraits"}   # photos go to photos/<album>/
VIDEO_EXTENSIONS = {".mp4", ".mov", ".m4v", ".webm"}

# How a video derivative is made. Without redaction the original streams are
# copied untouched (no quality loss); with redaction the picture must be
# re-encoded, at a quality that keeps interface text crisp. Either way the
# metadata is dropped and the index moved to the front ("fast start") so a
# browser can show the first frame and start playing before the whole file
# has arrived. A keyframe every 10 s (plus x264's own at scene cuts) keeps the
# size of mostly still screen recordings down at a quality (CRF 20) that keeps
# interface text crisp. Change "version" whenever these settings change.
VIDEO_RECIPE = {
    "version": 3,
    "encode": ["-c:v", "libx264", "-preset", "slow", "-crf", "20", "-tune", "animation",
               "-profile:v", "high", "-level:v", "4.2", "-pix_fmt", "yuv420p", "-g", "600",
               "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv"],
    "copy": ["-c:v", "copy"],
    "audio_copy": ["-c:a", "copy"],
    "audio_trimmed": ["-c:a", "aac", "-b:a", "96k"],      # a trimmed track must be re-encoded
    "common": ["-map_metadata", "-1", "-map_chapters", "-1",
               "-fflags", "+bitexact", "-flags:v", "+bitexact", "-flags:a", "+bitexact",
               "-movflags", "+faststart"],
}


def make_video(src: Path, dest: Path, entry: dict) -> dict:
    """Write a web copy of a video (see VIDEO_RECIPE) and return its size,
    dimensions and duration. Redaction patches are solid boxes, never blur:
    "redact": [{"frames": [first, last], "box": [x, y, w, h]}, ...] with
    0-based frame numbers of the ORIGINAL, painted in "redactColor".
    "trimStart": a frame number: the copy starts there (the patches are
    painted before the trim, so their numbers never change)."""
    import subprocess
    import imageio_ffmpeg   # pip install imageio-ffmpeg (tooling venv only)
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    patches = entry.get("redact", [])
    colour = entry.get("redactColor", "#000000").lstrip("#")
    start = entry.get("trimStart", 0)
    cmd = [ffmpeg, "-hide_banner", "-loglevel", "error", "-y", "-i", str(src), "-map", "0:v:0", "-map", "0:a:0?"]
    filters = [
        f"drawbox=x={x}:y={y}:w={w}:h={h}:color=0x{colour}:t=fill:enable='between(n,{a},{b})'"
        for p in patches for (a, b), (x, y, w, h) in [(p["frames"], p["box"])]
    ]
    if start:
        filters.append(f"trim=start_frame={start},setpts=PTS-STARTPTS")
        probe = imageio_ffmpeg.read_frames(str(src))
        fps = next(probe)["fps"]
        probe.close()
        cmd += ["-af", f"atrim=start={start / fps:.6f},asetpts=PTS-STARTPTS", *VIDEO_RECIPE["audio_trimmed"]]
    else:
        cmd += VIDEO_RECIPE["audio_copy"]
    if filters:
        cmd += ["-vf", ",".join(filters), *VIDEO_RECIPE["encode"]]
    else:
        cmd += VIDEO_RECIPE["copy"]
    dest.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run([*cmd, *VIDEO_RECIPE["common"], str(dest)], check=True)
    reader = imageio_ffmpeg.read_frames(str(dest))
    meta = next(reader)
    reader.close()
    return {"width": meta["size"][0], "height": meta["size"][1], "duration": round(meta["duration"], 2),
            "bytes": dest.stat().st_size}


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


def flatten(im: Image.Image) -> Image.Image:
    """Transparent areas (e.g. in a PNG screenshot) become white, not black."""
    if im.mode in ("RGBA", "LA", "P"):
        im = im.convert("RGBA")
        flat = Image.new("RGBA", im.size, (255, 255, 255, 255))
        flat.alpha_composite(im)
        return flat
    return im


def publish_approved(manifest_path: Path = MANIFEST) -> None:
    """
    Photographs and project screenshots are PRIVATE unless
    scripts/approved-assets.json lists them with status "approved" (cleared
    for the public site) or "preview" (development and preview builds only).

    1. Every previous derivative in src/assets/img/photos/ and projects/ is
       deleted (the site bundles whatever is there, so nothing stale or
       withdrawn may linger). Masters are never touched.
    2. Each publishable photo/screenshot is made into metadata-free WebP
       (upright, sRGB, never upscaled, aspect ratio kept):
         photo       src/assets/img/photos/<album>/<id>-600|1200.webp
         screenshot  src/assets/img/projects/<id>-800|1600|1920.webp
       and each publishable video into one fast-start MP4 without metadata,
       redacted where its entry lists patches (see make_video):
         video       src/assets/img/videos/<id>.mp4
    3. src/assets/img/published.json records each derivative's asset id,
       size and SHA-256; scripts/prerender.js checks dist/ against it.
    4. Files in masters/photos/ and masters/projects/ without a publishable
       entry are listed as private, and nothing is made from them.
    """
    import hashlib, json, shutil
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))["assets"]
    blocked = set(json.loads(BLOCKED.read_text(encoding="utf-8"))["sha256"])
    previous = json.loads(REGISTER.read_text(encoding="utf-8")) if REGISTER.exists() else {}

    for folder in ("photos", "projects", "covers", "portraits"):
        if (OUT / folder).exists():
            shutil.rmtree(OUT / folder)
    register = {}
    used_sources = set()

    def publish_video(asset_id, entry, src):
        """Videos take minutes to encode, so an existing copy is kept when the
        source, the redaction and the recipe are unchanged and the file still
        matches its fingerprint. Anything else in videos/ is deleted below."""
        dest = OUT / "videos" / f"{asset_id}.mp4"
        rel = dest.relative_to(OUT).as_posix()
        recipe = hashlib.sha256(json.dumps({
            "source": hashlib.sha256(src.read_bytes()).hexdigest(),
            "redact": entry.get("redact", []), "colour": entry.get("redactColor"), "trim": entry.get("trimStart", 0),
            "recipe": VIDEO_RECIPE,
        }, sort_keys=True).encode()).hexdigest()
        old = previous.get(rel)
        if old and old.get("recipe") == recipe and dest.exists() \
                and hashlib.sha256(dest.read_bytes()).hexdigest() == old["sha256"]:
            register[rel] = old
            print(f"  unchanged: {rel}")
            return
        info = make_video(src, dest, entry)
        register[rel] = {"asset": asset_id, "kind": "video", **info, "recipe": recipe,
                         "sha256": hashlib.sha256(dest.read_bytes()).hexdigest()}
        print(f"  {rel}: {info['width']}x{info['height']}, {info['duration']} s, {info['bytes'] / 1e6:.1f} MB")

    def write_copies(im, kind, folder, name, asset_id):
        folder.mkdir(parents=True, exist_ok=True)
        for w in sorted({min(w, im.width) for w in WIDTHS[kind]}):
            out = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
            clean = Image.new("RGB", out.size)
            clean.paste(out)                      # pixel data only
            dest = folder / f"{name}-{w}.webp"
            clean.save(dest, "WEBP", quality=QUALITY[kind], method=6)
            register[dest.relative_to(OUT).as_posix()] = {
                "asset": asset_id, "kind": kind, "width": clean.width, "height": clean.height,
                "sha256": hashlib.sha256(dest.read_bytes()).hexdigest(),
            }

    for asset_id, entry in manifest.items():
        kind, status = entry.get("kind"), entry.get("status", "private")
        if (kind not in WIDTHS and kind != "video") or status not in PUBLISHABLE or entry.get("legacyOnly"):
            continue
        if entry.get("collection"):
            # A collection (book covers): only the files named in its list are made.
            listed = json.loads((ROOT / entry["list"]).read_text(encoding="utf-8"))["books"]
            names = [b["cover"]["file"] for b in listed if b.get("cover")]
            for name in names:
                src = ROOT / entry["collection"] / f"{name}.jpg"
                used_sources.add(src.relative_to(ROOT).as_posix())
                if src.exists():
                    write_copies(to_srgb(flatten(Image.open(src))), kind, OUT / kind.replace("cover", "covers"), name, asset_id)
            print(f"{asset_id} ({status}): {len(names)} covers")
            continue
        src = (ROOT / entry["source"]).resolve()
        rel = src.relative_to(ROOT).as_posix()
        used_sources.add(rel)
        if PROTECTED_ALBUM in src.relative_to(ROOT).parts:
            raise SystemExit(f"refused: {rel} is in a protected originals folder")
        if not src.exists():
            print(f"skip (missing source): {asset_id} -> {rel}")
            continue
        if hashlib.sha256(src.read_bytes()).hexdigest() in blocked and not entry.get("redact"):
            # A blocked original may only be the source of a redacted copy.
            raise SystemExit(f"refused: {rel} is listed in scripts/blocked-assets.json")
        print(f"{asset_id} ({status}) <- {rel}")
        if kind == "video":
            publish_video(asset_id, entry, src)
            continue
        im = Image.open(src)
        if 0x8825 in im.getexif():
            print("  note: the original contains GPS location data (removed from the web copies)")
        im = to_srgb(flatten(ImageOps.exif_transpose(im)))
        folder = OUT / "photos" / entry["album"] if kind == "photo" else OUT / FOLDERS[kind]
        folder.mkdir(parents=True, exist_ok=True)
        for w in sorted({min(w, im.width) for w in WIDTHS[kind]}):
            out = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
            clean = Image.new("RGB", out.size)
            clean.paste(out)                      # pixel data only
            dest = folder / f"{asset_id}-{w}.webp"
            clean.save(dest, "WEBP", quality=QUALITY[kind], method=6)
            report(dest, clean)
            register[dest.relative_to(OUT).as_posix()] = {
                "asset": asset_id, "kind": kind, "width": clean.width, "height": clean.height,
                "sha256": hashlib.sha256(dest.read_bytes()).hexdigest(),
            }

    # Withdrawn or replaced videos: nothing stale may stay where the site bundles it.
    for f in sorted((OUT / "videos").rglob("*")) if (OUT / "videos").exists() else []:
        if f.is_file() and f.relative_to(OUT).as_posix() not in register:
            f.unlink()
            print(f"  removed: {f.relative_to(OUT).as_posix()}")

    REGISTER.write_text(json.dumps(register, indent=2) + "\n", encoding="utf-8")
    print(f"published.json: {len(register)} derivative(s)")

    # Anything supplied but not cleared stays private: say so.
    for root in (MASTERS / "photos", MASTERS / "projects", MASTERS / "videos", MASTERS / "portraits"):
        for f in sorted(root.rglob("*")) if root.exists() else []:
            if f.is_file() and f.suffix.lower() in PHOTO_EXTENSIONS | VIDEO_EXTENSIONS | {".heic"}:
                rel = f.relative_to(ROOT).as_posix()
                if rel not in used_sources:
                    print(f"private (not in the approved list): {rel}")


if __name__ == "__main__":
    run()
    publish_approved()
