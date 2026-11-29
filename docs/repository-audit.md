# Repository audit (29 November 2026)

An inventory of the working tree on `react-revamp` at `6d46bd9`, taken before
the November 2026 cleanup. Every item was checked against imports, CSS
references, `import.meta.glob` patterns, `scripts/approved-assets.json`,
`src/assets/img/published.json`, the build scripts, the pre-renderer and the
documentation, not only against React imports. The cleanup that follows it is
recorded in git; this file explains why each change was made.

## Tracked files (363)

| Area | Files | State |
|---|---|---|
| `src/` code | 9 content, 4 layout, 2 library and 3 ornament components; 10 pages; 15 data modules; 2 lib modules; 16 stylesheets | Mostly sound; see findings |
| `src/assets/fonts/` | 6 woff2, 4 OFL licences | All used; licences kept beside the fonts |
| `src/assets/img/` | 145 covers, 54 photo copies, 12 slide copies, 2 portrait copies, 1 video, 37 design-artwork copies, `published.json` | All referenced; the pipeline rebuilds every one byte for byte |
| `public/` | résumé, favicons, `ambient-init.js`, and the previous site: `legacy.html`, `archive.html`, `styles.css`, `main.js`, `images/` (7 photographs, 4 social icons) | Previous site retired: see below |
| `scripts/` | `prerender.js`, `approved-assets.json`, `blocked-assets.json`, `library-config.json` | All in use |
| `tools/` | `optimize_images.py`, `redact_photos.py`, `import_library.py`, `specimen/typography.html` | All in use; the specimen still shows the retired alias |
| `docs/` | `future-integrations.md` | Accurate |
| Root | `README.md`, `CLAUDE.md` (43 KB), `CREDITS.md`, `index.html`, `vite.config.js`, `package.json` (+ lock) | `package.json` still names the retired alias; `CLAUDE.md` holds long reference material better kept in `docs/` |

Not tracked (git-ignored, correct): `masters/` (originals, covers cache,
retired emblem), `drafts/` (private notes, screenshots, import report),
`dist/`, `dist-ssr/`, `node_modules/`.

## Findings

### Unused code

- `src/pages/ChapterStub.jsx`: the placeholder for chapters before they had
  compositions. No route uses it.
- `ExperienceEntry` (`Entries.jsx`): superseded by the Experience page's own
  record layout. Its only use of `DraftNote` ("Description to be supplied.") is
  also the last use of `DraftNote`, which would print an unfinished annotation,
  against the content rules.
- `presently` (`src/data/curiosities.js`): three empty "Currently" notes,
  never rendered.

### Unused or misplaced CSS

- No longer matched by any element: `.chapter__subhead`, `.chapter__list`
  (stub pages), `.course__status`, `.society__note`, `.paper--small`,
  `.draft-note`, `.outreach--operations`.
- Shared rules kept in page files: the material surfaces (`.surface-leather`,
  `.surface-cloth`) and section headings (`.section-header`, both ornaments)
  live in `home.css` but serve every page. The Experience outreach notes and
  the About study-abroad leaf live in `albums.css`.
- `pages.css` describes "inner chapters (in preparation)"; only the 404 page
  uses it now.
- Dynamically built classes (`album-set--${id}`, `book--${finish}`,
  `corner--${pos}`, `pursuit--${id}` and so on) were checked by hand and are in
  use.

### Components

- `Album.jsx` holds the photo albums and the shared accessible image viewer,
  which the project carousel (`Media.jsx`) imports from it. The viewer is its
  own concern.
- Photographs, the carousel and the video (media) and the project plates and
  catalogue (projects) share `components/content/` with headings, ledgers
  and entries.

### Assets

- The previous site's photographs in `public/images/` are the sources of five
  current derivatives (Wind Ensemble, Girls Who Code board and Club Fest,
  Jagathon, SCCS breakfast) and of the two NCAE photographs. Because they sit in
  `public/`, every build copies the full-size originals into `dist/` alongside
  their clean WebP copies. Sources belong in `masters/`.
- Non-descriptive or inconsistent names: `vignettes/vignette-2` (rabbit),
  `vignette-3` (fox), `vignette-medieval` (dragon); `botanical-flower1`
  (pressed flower) and `botanical-flower2` (roses); `sccs2026_employerBreakfast.PNG`.
- No duplicate files among the tracked assets (checked by blob hash).

### The previous site

- `legacy.html` (the old home page, never a URL on this branch's deployment),
  `archive.html` (live at `/portfolio-website/archive.html` on `main`),
  `styles.css`, `main.js` and `images/social/` carry the retired branding.
- Everything on them has moved into `src/data/`: all six personal programs,
  the coursework, every role (superseded titles are noted privately), and the
  gallery photographs.

### Documentation

- `README.md` is a stub.
- `CLAUDE.md` mixes standing rules with reference material (architecture,
  the asset pipeline, deployment) that would serve a reader better in
  `docs/`.
- `tools/specimen/typography.html` still shows the retired alias.

### Git

- `.gitignore` did not cover `.claude/settings.local.json`, logs or editor
  and OS clutter.
- 22 commits on this branch (the Phase 1 prototype onward) carry an automatic
  AI co-author trailer. None of them are on the remote. History is left as it
  is; new commits carry no such trailer.
- Preview derivatives and older versions of private files are in this
  branch's history (see [deployment.md](deployment.md)).
  The branch must not be pushed to the public repository.

### Kept as they are, deliberately

- `scripts/` holds the manifests beside the scripts that read them. Moving
  them would touch every tool and document for no gain.
- `src/assets/img/covers/`, `photos/<album>/`, `projects/`, `portraits/`,
  `videos/`: names are meaningful and wired into the pipeline, the manifest
  and `published.json`.
- `masters/` keeps its own names (the external backup mirrors them).

## Outcome (29 November 2026)

| Finding | What was done | Commit |
|---|---|---|
| Unused code | `ChapterStub`, `ExperienceEntry`, `DraftNote` and `presently` removed | `54e72b3` |
| Components mixed in `content/` | `media/` (Album, ImageViewer split out, VideoMount and Carousel split from Media.jsx) and `projects/` (Works, Catalogue); `cx`/`largestFile` shared from `src/lib/ui.js` | `54e72b3` |
| Shared CSS in page files; dead rules | `components.css` and `media.css`; surfaces into `ornament.css`; keepsakes into their pages' files; `pages.css` → `not-found.css`; seven dead rules removed. Every element's computed style and box on all pages at 390 and 1440 px unchanged | `54e72b3` |
| Non-descriptive artwork names | `drolleries/drollery-dragon/-rabbit/-fox`, `botanicals/botanical-fern/-pressed-flower/-roses`, through the pipeline (`OUTPUT_NAMES`) | `54e72b3` |
| Photograph sources in `public/` | moved to `masters/photos/` (git-ignored); full-size originals no longer copied into `dist/` | `54e72b3` |
| The previous site | retired from `public/` (backed up outside the repository); `archive.html` is a redirect to the catalogue | `54e72b3` |
| Retired alias | removed from `package.json` and the type specimen | `54e72b3` |
| `.gitignore` gaps | personal settings, logs, environment files, editor and OS clutter | `f98f5a6` |
| Documentation | README rewritten; architecture, media pipeline and deployment moved from `CLAUDE.md` into `docs/` | this commit |

History was not rewritten: the files removed here remain in earlier commits, which is why the
branch must not be pushed publicly (see [deployment.md](deployment.md)).
