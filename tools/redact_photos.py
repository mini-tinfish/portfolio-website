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
    python tools/redact_photos.py            # every source below
    python tools/redact_photos.py grcsoc1    # only sources whose path contains "grcsoc1"

A region is (left, top, right, bottom, sample): the patch colour is the median
of the sample box, or the sample is an (r, g, b) colour given directly (for a
QR code or a badge, whose own pixels give no sensible colour). "format": "png"
writes a lossless copy (used for the WebP photographs, so the web copies are
not compressed twice); the default is JPEG.
"""
import sys
from pathlib import Path

from PIL import Image, ImageFilter, ImageStat

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "masters" / "photos" / "redacted"

# source -> {"regions": [(left, top, right, bottom, sample_box)], "crop": box or None}
# Coordinates are in each original image's own pixels. A key may instead be a
# name for a second redaction of the same original: give the original as
# "source", and the copy is called <key>-redacted.
CREAM = (226, 221, 210)     # a blank badge or card
PAPER = (230, 230, 226)     # blank paper where a QR code was
CHAT = (2205, 640, 2240, 700)   # NCAE: blank projected chat panel, right of the messages
SIDEBAR = (1050, 640, 1080, 700)   # NCAE: blank projected channel list
REDACTIONS = {
    # NCAE Cyber Games, after the regional results (November 2026 review): the
    # whiteboard's competition passwords covered as well as everything below.
    # Superseded on 29 Nov 2026 by the chat-only copy below; kept for reference.
    "masters/photos/originals/ncae2026_postComp.jpg": {
        "regions": [
            (290, 465, 810, 682, (120, 470, 280, 680)),   # main block above the heads
            (318, 682, 381, 805, (120, 690, 280, 800)),   # left of the first head
            (538, 700, 680, 762, (690, 700, 790, 760)),   # right of the first head (upper)
            (549, 762, 680, 832, (690, 760, 790, 830)),   # right of the first head (lower)
        ],
        "crop": (0, 560, 2880, 2160),                    # also offer a tighter crop
    },
    # Reassessed 29 Nov 2026 with Ericka's context: the whiteboard holds the
    # team's notes for the simulated competition environment, not real systems,
    # so it stays. Covered instead: other competitors' names and messages in the
    # Discord chat projected on the screen, and the names in its voice channel.
    "ncae2026_postComp-chat": {
        "source": "masters/photos/originals/ncae2026_postComp.jpg",
        "regions": [
            (1862, 430, 2245, 765, CHAT),      # chat: names, avatars and messages above the heads
            (1898, 765, 1960, 905, CHAT),      # chat: the lines left of the team member's head
            (1958, 766, 1967, 794, CHAT),      # the end of a reply line beside the hair
            (2108, 765, 2245, 880, CHAT),      # chat: the lines right of it
            (895, 343, 1012, 368, SIDEBAR),    # "<name> and others" under the stage title
            (930, 637, 1035, 742, SIDEBAR),    # the voice channel's participant names
        ],
        "format": "png",
    },

    # ---- November 2026 photographs (reviewed at full resolution, 28 Nov 2026) ----
    # GRC awareness outreach: the lobby sign's contact band (office phone numbers
    # and a compliance email address).
    "masters/photos/professional/grc-soc/grcsoc1.webp": {
        "regions": [(0, 96, 246, 131, (0, 96, 246, 131))],
        "format": "png",
    },
    # Poster on the bulletin board: the QR codes on the other flyers.
    "masters/photos/professional/grc-soc/grcsoc2.webp": {
        "regions": [
            (376, 142, 400, 176, PAPER),
            (544, 149, 580, 192, PAPER),
            (506, 484, 535, 525, PAPER),
            (729, 444, 752, 480, PAPER),
        ],
        "format": "png",
    },
    # SwampHacks: participant badges (handwritten names, a printed card).
    "masters/photos/hackathons/swamphacks/swamphacks1.webp": {
        "regions": [
            (376, 577, 430, 652, CREAM),
            (613, 583, 664, 663, CREAM),
            (766, 547, 830, 628, CREAM),
        ],
        "format": "png",
    },
    "masters/photos/hackathons/swamphacks/swamphacks2.webp": {
        "regions": [
            (587, 494, 629, 575, CREAM),
            (972, 462, 1008, 533, CREAM),
        ],
        "format": "png",
    },
    # VandyHacks: the two open laptop screens (around the hair in front of them).
    "masters/photos/hackathons/vandyhacks/vandyhacks3.webp": {
        "regions": [
            (514, 364, 720, 468, (236, 236, 232)),
            (610, 468, 720, 505, (236, 236, 232)),
            (690, 595, 755, 768, (226, 214, 186)),
            (655, 595, 690, 660, (226, 214, 186)),
            (676, 660, 690, 768, (226, 214, 186)),        # beside the hair
            (575, 468, 610, 481, (236, 236, 232)),
        ],
        "format": "png",
    },
    # ZTA: the university ID card clipped at the waist.
    "masters/photos/leadership/zeta-tau-alpha/zta2.webp": {
        "regions": [(222, 545, 268, 578, CREAM)],
        "format": "png",
    },
}


def redact(path: str, spec: dict) -> None:
    src = ROOT / spec.get("source", path)
    im = to_srgb(Image.open(src))                   # pixel data only: no EXIF/ICC/XMP
    mask = Image.new("L", im.size, 0)
    painted = im.copy()
    for left, top, right, bottom, sample in spec["regions"]:
        colour = sample if len(sample) == 3 else tuple(round(c) for c in ImageStat.Stat(im.crop(sample)).median)
        painted.paste(colour, (left, top, right, bottom))
        mask.paste(255, (left, top, right, bottom))
    # Soften only the outermost 2px of each patch so it sits in the board;
    # the interior stays solid, so nothing underneath survives.
    soft = mask.filter(ImageFilter.GaussianBlur(1.5))
    soft = Image.composite(mask, soft, mask.point(lambda v: 255 if v == 255 else 0).filter(ImageFilter.MinFilter(7)))
    out = Image.composite(painted, im, soft)

    OUT.mkdir(parents=True, exist_ok=True)
    stem = Path(path).stem
    if spec.get("format") == "png":
        full = OUT / f"{stem}-redacted.png"
        out.save(full, "PNG", optimize=True)
    else:
        full = OUT / f"{stem}-redacted.jpg"
        out.save(full, "JPEG", quality=90, optimize=True)
    print(f"{path} -> {full.relative_to(ROOT)} ({out.width}x{out.height})")
    if spec.get("crop"):
        cropped = out.crop(spec["crop"])
        dest = OUT / f"{stem}-redacted-cropped.jpg"
        cropped.save(dest, "JPEG", quality=90, optimize=True)
        print(f"{path} -> {dest.relative_to(ROOT)} ({cropped.width}x{cropped.height})")


def to_srgb(im: Image.Image) -> Image.Image:
    """Convert from an embedded colour profile (e.g. Display P3) to sRGB, so
    dropping the profile does not change how the colours look."""
    icc = im.info.get("icc_profile")
    if not icc:
        return im.convert("RGB")
    from io import BytesIO
    from PIL import ImageCms
    return ImageCms.profileToProfile(im.convert("RGB"), ImageCms.ImageCmsProfile(BytesIO(icc)),
                                     ImageCms.createProfile("sRGB"), outputMode="RGB")


if __name__ == "__main__":
    wanted = sys.argv[1:]
    for source, spec in REDACTIONS.items():
        if not wanted or any(w in source for w in wanted):
            redact(source, spec)
