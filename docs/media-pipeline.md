# Images, video and their publication

Nothing reaches the site because it exists. A photograph, screenshot, slide, video, book cover or
the portrait is published only when `scripts/approved-assets.json` lists it as `approved`
(cleared by Ericka) or `preview` (development and preview builds only), and
`tools/optimize_images.py` has made its derivative.

## Where things live

| What | Where | Tracked |
|---|---|---|
| Supplied originals (carry Canva metadata) | `masters/<group>/` | no (backed up outside the repository) |
| Originals that must never be published | `masters/photos/originals/` | no; the pipeline refuses to publish from it |
| Redacted copies | `masters/photos/redacted/` (made by `tools/redact_photos.py`) | no |
| Metadata-free web copies | `src/assets/img/` | yes |
| Register of managed copies and their SHA-256 | `src/assets/img/published.json` | yes |
| Publication status, rights, review notes | `scripts/approved-assets.json` | yes |
| Fingerprints that must never be published | `scripts/blocked-assets.json` | yes |
| Captions and alt text (public) | `src/data/albums.js`, `src/data/projects.js` | yes |

## Publishing a photograph, screenshot or video

1. Put the original in `masters/photos/<album>/`, `masters/projects/` or `masters/videos/`
   (git-ignored; back it up). Export HEIC as JPEG first. Until it has an entry it is private:
   the image script lists it as "private" and makes nothing from it.
2. Review it at full size: screens, whiteboards, papers, badges, other people, location data,
   and for a video every scene change (keyboard suggestion bars, notifications, home screens).
   Distinguish genuinely confidential material (real systems, personal details, reusable
   credentials) from material that only belongs to a competition or simulation.
3. If something must be covered, add its regions to `REDACTIONS` in `tools/redact_photos.py`
   (solid patches, never blur; coordinates in the original's pixels) and run
   `python tools/redact_photos.py <name>`. A key may name a second redaction of the same
   original by giving `"source"`. Add the original's SHA-256 to `scripts/blocked-assets.json`.
   Videos are redacted in the pipeline instead: `redact` patches by frame in the asset's entry.
4. Add an entry to `scripts/approved-assets.json` under `assets`:
   `{ "kind": "photo" | "screenshot" | "video", "album": "<folder under photos/>",
   "source": "masters/…", "status": "preview", "approved": null, "rights": "to-confirm",
   "notes": "…" }`. Only Ericka sets `"approved"` (with the date) and confirms rights.
5. Run `python tools/optimize_images.py` (Pillow, and imageio-ffmpeg for video, in a venv). It
   deletes every previous managed derivative, writes clean WebP copies for publishable entries
   and records them in `published.json`. A video becomes one fast-start MP4 without metadata,
   copied untouched or, with `redact` patches, re-encoded (H.264 CRF 20); it is re-made only
   when the source, the patches or `VIDEO_RECIPE` change.
6. Describe it: a photo in `photoDetails` in `src/data/albums.js` (album, title, alt, optional
   date, location, credit, caption, note, group); a screenshot in its project's `screenshots`
   in `projects.js`; a video as the project's `video`. Nothing shows without alt text (a title
   for a video). Alt text describes; it never identifies people.
7. `npm run build`. The build fails if any image or video in `dist/` is not design artwork, a
   recorded derivative of a cleared asset, or a cleared `public/` file; if a derivative was
   placed or changed by hand; or if a blocked file appears.
   `PUBLISH_MODE=release` (PowerShell: `$env:PUBLISH_MODE='release'; npm.cmd run build`) also
   rejects `preview` assets and unconfirmed rights.

To withdraw an image, set its status to `private` (or remove the entry) and re-run step 5.

## Design artwork

The supplied drolleries, botanicals, ornaments, textures and the masthead painting are made by
`run()` in `tools/optimize_images.py` from the `JOBS` table. Their web copies may be named after
what they show (`OUTPUT_NAMES`); the masters keep their own names. They are not managed by the
manifest (they are design artwork), and `CREDITS.md` records their sources and licences.

## The pipeline is deterministic

Re-running `python tools/optimize_images.py` on unchanged masters reproduces every derivative
byte for byte, so a clean `git status` afterwards proves that the tracked copies match their
masters. Never edit or place a derivative by hand: the build rejects it.

## The Personal Library

`python tools/import_library.py` reads the private Goodreads export (kept outside the
repository) and publishes only the fields switched on in `scripts/library-config.json` into
`src/data/library.json` and `src/styles/library-books.css`. Reviews, private notes, shelves,
dates and ratings stay private unless approved there. Covers come from Open Library, are cached
in `masters/`, and are published through the `book-covers` collection in the manifest.
