"""
Import Ericka's Goodreads export into the Personal Library.

    python tools/import_library.py [path/to/goodreads_library_export.csv]

The export is PRIVATE: it stays outside the repository (by default in
~/portfolio-private-references/) and is only read. What reaches the site is
src/data/library.json, which holds only the fields switched on in
scripts/library-config.json (reviews, private notes, personal shelf names,
dates and ratings stay private unless approved there).

For each published book the script asks Open Library (politely: one request
a second, a generic User-Agent, every response cached in the git-ignored
masters/library-cache/ so a re-run makes no new requests):
  1. the exact edition by ISBN (/isbn/<isbn>.json) for its cover, and
  2. the work (search.json, by ISBN, else title and author) for its subjects
     and the work's default cover as a fallback ("edition may differ").
Covers are downloaded once into masters/covers/<id>.jpg (git-ignored).
Publishing them is a separate step: tools/optimize_images.py makes web
copies only while scripts/approved-assets.json clears "book-covers".

Spine colours come from each cover; spine height, thickness and finish are
derived deterministically from the cover's proportions, the page count and
the book's id, so they never change between imports.
"""
import csv
import hashlib
import json
import re
import sys
import time
import unicodedata
import urllib.parse
import urllib.request
import zlib
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
CONFIG = json.loads((ROOT / "scripts" / "library-config.json").read_text(encoding="utf-8"))
CACHE = ROOT / "masters" / "library-cache"
COVERS = ROOT / "masters" / "covers"
OUT = ROOT / "src" / "data" / "library.json"
REPORT = ROOT / "drafts" / "library-import-report.json"
STYLES = ROOT / "src" / "styles" / "library-books.css"
USER_AGENT = "portfolio-library-import/1.0 (personal static site; book covers and subjects)"

_last_request = 0.0


def fetch(url: str, binary: bool = False):
    """GET with a cache and at most one network request per second."""
    global _last_request
    key = hashlib.sha256(url.encode()).hexdigest()[:24]
    path = CACHE / (key + (".bin" if binary else ".json"))
    if path.exists():
        data = path.read_bytes()
        return data if binary else json.loads(data or b"null")
    wait = 1.0 - (time.time() - _last_request)
    if wait > 0:
        time.sleep(wait)
    _last_request = time.time()
    request = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    try:
        with urllib.request.urlopen(request, timeout=30) as response:
            data = response.read()
    except Exception as error:   # not found, or the service is unavailable
        print(f"    ({error.__class__.__name__}: {url})")
        data = b"" if binary else b"null"
    CACHE.mkdir(parents=True, exist_ok=True)
    path.write_bytes(data)
    return data if binary else json.loads(data or b"null")


def clean(value: str) -> str:
    return re.sub(r"\s+", " ", (value or "").replace('="', "").replace('"', "")).strip()


def slugify(text: str) -> str:
    text = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")[:60]


def split_series(title: str):
    match = re.match(r"^(.*?)\s*\(([^()]*#[^()]*)\)$", title)
    return (match.group(1).strip(), match.group(2).strip()) if match else (title, None)


GENRES = [   # (genre, subject keywords), in priority order
    ("Poetry", ["poetry", "poems"]),
    ("Romance", ["romance", "love stories", "romantic"]),
    ("Fantasy", ["fantasy", "magic", "fairies", "fairy tales", "dragons", "witches", "mythology", "gods"]),
    ("Science Fiction", ["science fiction", "dystopia", "dystopian"]),
    ("Mystery & Thriller", ["mystery", "thriller", "suspense", "detective"]),
    ("Young Adult", ["young adult", "juvenile fiction", "teen"]),
    ("Nonfiction", ["nonfiction", "non-fiction", "biography", "memoir", "essays", "psychology"]),
]


def genres_for(subjects, year, shelves):
    text = " | ".join(s.lower() for s in subjects)
    found = []
    if year and year <= 1970:
        found.append("Classics")
    if "poetry" in shelves:
        found.append("Poetry")
    if {"soft-romance", "spicy-reads"} & set(shelves):   # her own shelving (the names stay private)
        found.append("Romance")
    for genre, words in GENRES:
        if genre not in found and any(w in text for w in words):
            found.append(genre)
    if not found:
        found.append("Literary Fiction" if "literary" in text or "psychological fiction" in text else "Fiction")
    return found[:2]


def spine_colours(cover: Image.Image):
    """The cover's dominant colour (for the spine), a second colour for the
    bands, and a lettering colour that contrasts with the spine."""
    small = cover.convert("RGB").resize((48, 72))
    palette = small.quantize(colors=6, method=Image.Quantize.MEDIANCUT)
    counts = sorted(palette.getcolors(), reverse=True)
    pal = palette.getpalette()
    colours = [tuple(pal[i * 3:i * 3 + 3]) for _, i in counts]
    spine = colours[0]
    accent = next((c for c in colours[1:] if sum(abs(a - b) for a, b in zip(c, spine)) > 90), colours[min(1, len(colours) - 1)])

    def luminance(c):
        def channel(v):
            v /= 255
            return v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4
        r, g, b = (channel(v) for v in c)
        return 0.2126 * r + 0.7152 * g + 0.0722 * b

    ink = "#1d1510" if luminance(spine) > 0.36 else "#f6eedc"
    hexed = lambda c: "#%02x%02x%02x" % c
    return hexed(spine), hexed(accent), ink


def fallback_colours(seed):
    """For books without a cover: a plain cloth binding chosen from the seed."""
    cloths = [("#5b2a2e", "#c9a96a"), ("#24372c", "#c9a96a"), ("#2b3446", "#d8c08a"), ("#4a3826", "#d9c79c"), ("#3b2b3e", "#cdb27a")]
    spine, accent = cloths[seed % len(cloths)]
    return spine, accent, "#f6eedc"


def write_styles(books):
    """Each book's size and colours as CSS custom properties keyed by
    data-book, so the pre-rendered page needs no inline styles (CSP)."""
    lines = ["/* Generated by tools/import_library.py: each book's size and colours. Do not edit. */"]
    for b in books:
        s = b["spine"]
        lines.append(f'[data-book="{b["id"]}"]{{--book-h:{s["height"]}px;--book-w:{s["thickness"]}px;--book-d:{s["depth"]}px;'
                     f'--spine:{s["color"]};--accent:{s["accent"]};--spine-ink:{s["ink"]}}}')
    STYLES.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"{STYLES.relative_to(ROOT)}: {len(books)} books")


def main():
    if "--styles" in sys.argv:
        return write_styles(json.loads(OUT.read_text(encoding="utf-8"))["books"])
    source = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(CONFIG["source"]).expanduser()
    if not source.exists():
        raise SystemExit(f"Goodreads export not found: {source}")
    publish = CONFIG["publish"]
    rows = list(csv.DictReader(source.open(encoding="utf-8-sig", newline="")))
    COVERS.mkdir(parents=True, exist_ok=True)
    books, report = [], {"source_rows": len(rows), "skipped_shelves": {}, "excluded": [], "no_cover": [], "work_cover": [], "no_subjects": []}

    for row in rows:
        shelf = row["Exclusive Shelf"]
        raw_title = clean(row["Title"])
        if shelf not in CONFIG["shelves"]:
            report["skipped_shelves"][shelf] = report["skipped_shelves"].get(shelf, 0) + 1
            continue
        if raw_title in CONFIG["exclude"]:
            report["excluded"].append(raw_title)
            continue
        title, series = split_series(raw_title)
        author = clean(row["Author"])
        isbn = clean(row["ISBN13"]) or clean(row["ISBN"])
        year = int(row["Original Publication Year"] or row["Year Published"] or 0) or None
        pages = int(row["Number of Pages"] or 0) or None
        shelves = [s.strip() for s in row["Bookshelves"].split(",") if s.strip()]
        slug = slugify(f"{title}-{author.split()[-1]}")
        print(f"{title} — {author}")

        # Open Library: the exact edition first, then the work.
        edition = fetch(f"https://openlibrary.org/isbn/{isbn}.json") if isbn else None
        def search(query):
            result = fetch("https://openlibrary.org/search.json?" + urllib.parse.urlencode(
                {**query, "limit": 1, "fields": "key,title,author_name,cover_i,subject,first_publish_year"}))
            docs = (result or {}).get("docs") or []
            return docs[0] if docs else None

        doc = search({"q": f"isbn:{isbn}"}) if isbn else None
        if doc is None:   # by title and author; it must at least agree on the author
            doc = search({"title": title, "author": author.split()[-1]})
            names = " ".join((doc or {}).get("author_name", [])).lower()
            if doc and author.split()[-1].lower() not in names:
                doc = None
        subjects = (doc or {}).get("subject", [])[:40]
        if not subjects:
            report["no_subjects"].append(title)

        cover_id, cover_source = None, None
        if edition and edition.get("covers") and edition["covers"][0] > 0:
            cover_id, cover_source = edition["covers"][0], "edition"
        elif doc and doc.get("cover_i"):
            cover_id, cover_source = doc["cover_i"], "work"
        cover_path = COVERS / f"{slug}.jpg"
        cover = None
        if cover_id:
            if not cover_path.exists():
                data = fetch(f"https://covers.openlibrary.org/b/id/{cover_id}-L.jpg", binary=True)
                if data and len(data) > 2000:
                    cover_path.write_bytes(data)
            if cover_path.exists():
                cover = Image.open(cover_path)
        if cover is None:
            cover_source = None
            report["no_cover"].append(title)
        elif cover_source == "work":
            report["work_cover"].append(title)

        seed = zlib.crc32(slug.encode())
        if cover is not None:
            ratio = cover.height / cover.width
            spine, accent, ink = spine_colours(cover)
        else:
            ratio = 1.5
            spine, accent, ink = fallback_colours(seed)
        height = max(196, min(262, round(150 * ratio))) + (seed % 13) - 6
        thickness = max(16, min(64, round(12 + (pages or 300) * 0.075)))

        book = {"id": slug}
        if publish["title"]: book["title"] = title
        if publish["series"] and series: book["series"] = series
        if publish["author"]: book["author"] = author
        if publish["originalYear"] and year: book["year"] = year
        if publish["publisher"] and clean(row["Publisher"]): book["publisher"] = clean(row["Publisher"])
        if publish["pages"] and pages: book["pages"] = pages
        if publish["status"]: book["status"] = "reading" if shelf == "currently-reading" else "read"
        if publish["genres"]: book["genres"] = CONFIG.get("genreOverrides", {}).get(raw_title) or genres_for(subjects, year, shelves)
        if publish["rating"] and float(row["My Rating"] or 0) > 0: book["rating"] = int(float(row["My Rating"]))
        if publish["dateRead"] and row["Date Read"]: book["dateRead"] = row["Date Read"].replace("/", "-")
        if publish["cover"] and cover is not None:
            book["cover"] = {"file": slug, "source": cover_source,
                             "openLibrary": (doc or {}).get("key") or (edition or {}).get("key")}
        book["spine"] = {"color": spine, "accent": accent, "ink": ink, "height": height,
                         "thickness": thickness, "depth": round(height / ratio),
                         "finish": ["matte", "gloss", "cloth", "matte"][seed % 4], "wear": seed % 3}
        books.append(book)

    # Shelved as in a library: what is being read first, then by author's surname.
    surname = lambda b: (b.get("author", "").split()[-1].lower(), b.get("year") or 0, b.get("title", ""))
    books.sort(key=lambda b: (b.get("status") != "reading", surname(b)))
    favourites = CONFIG["favourites"] if publish["favourites"] else []
    OUT.write_text(json.dumps({"books": books, "favourites": favourites, "journal": CONFIG["journal"]},
                              ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    write_styles(books)
    REPORT.parent.mkdir(exist_ok=True)
    REPORT.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"\n{len(books)} books -> {OUT.relative_to(ROOT)}; covers: {len(books) - len(report['no_cover'])} "
          f"({len(report['work_cover'])} from the work, edition may differ); without cover: {len(report['no_cover'])}")
    print(f"private report -> {REPORT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
