# Architecture

"The Study" is a React 19 site built with Vite and pre-rendered to static HTML, so every page
is complete without JavaScript and can be served by GitHub Pages under the base path
`/portfolio-website/`.

## How a page is made

1. `npm run build` runs three steps (`package.json`):
   - `vite build`: the browser bundle (`src/main.jsx`, which hydrates the pre-rendered HTML).
   - `vite build --ssr src/entry-server.jsx --outDir dist-ssr`: a server build of the same app.
   - `node scripts/prerender.js`: renders every page listed in `src/data/pages.js` (and each
     case study) into `dist/<page>/index.html`, plus `dist/404.html`; then checks `dist/`
     against the blocked fingerprints and the approved-assets manifest (see
     [media-pipeline.md](media-pipeline.md)).
2. `vite.config.js` sets the base path, adds the Content Security Policy meta tag at build time
   (`'self'` only, plus `data:` images), and defines `__SHOW_PLACEHOLDERS__`.
3. `index.html` is the template; `public/ambient-init.js` (same origin, CSP-safe) sets
   `<html data-ambient>` before the first paint.

Server and client render identically: no dates, randomness or browser-only APIs during
render, and no React `style={{…}}` props (the CSP would block them; dynamic values go through
the CSSOM or generated CSS custom properties).

## Directory map

```
index.html                 Vite HTML template (placeholders filled by the pre-renderer)
vite.config.js             base path, CSP meta (build only), __SHOW_PLACEHOLDERS__
scripts/
  prerender.js             renders every page; refuses blocked or uncleared images and videos
  approved-assets.json     the publication manifest: status, rights, sources, review notes
  blocked-assets.json      SHA-256 fingerprints that must never reach dist/
  library-config.json      which Goodreads fields may be published
src/
  main.jsx                 browser entry (hydrates)
  entry-server.jsx         build-time entry for the pre-renderer
  App.jsx                  routes (mirror src/data/pages.js)
  data/                    all content (see "Content" below)
  lib/                     site (base-path helpers), ambience (preference, dust settings),
                           ui (cx, largestFile)
  components/
    layout/                FolioLayout, Masthead, OrnamentalNav, Colophon
    content/               Headings (ChapterHead, SectionHeader), Entries (WorkEntry,
                           AwardEntry, ChapterLink), Ledger, PortraitFrame, Text
                           (ExternalLink, DateRange)
    media/                 Album (PhotoAlbum, AlbumSet), ImageViewer (the shared accessible
                           <dialog>), VideoMount, Carousel
    projects/              Works (ProjectMount: chooses a project's media; ScreenshotMount,
                           Materials, ProjectLinks), Catalogue
    library/               Bookshelf (the CSS-3D shelf and its detail view), BookCover
    ornament/              Marginalia (every supplied piece of artwork), Ornaments (Cornice,
                           Corners, MountedPhoto), Ambience (light, dust, the On/Off switch)
  pages/                   Home, About, Experience, Projects, CaseStudy, Beyond, Library,
                           Contact, NotFound
  styles/                  see "Stylesheets" below
  assets/
    fonts/                 self-hosted woff2 + their OFL licences
    img/                   metadata-free derivatives made by tools/optimize_images.py:
      banners/             the masthead painting
      drolleries/          dragon, rabbit, fox
      botanicals/          fern, pressed flower, roses
      ornaments/           frames, nameplate, corners, rule, lace, clip, ribbon, seal
      textures/            leather, walnut, wallpaper, papers, manuscript
      portraits/           the homepage portrait (managed: approved-assets.json)
      photos/<album>/      photographs (managed)
      projects/            screenshots and slides (managed)
      covers/              book covers (managed)
      videos/              demonstration videos (managed)
      published.json       the register of managed derivatives and their fingerprints
public/                    copied verbatim: résumé, favicons, ambient-init.js, archive.html
tools/
  optimize_images.py       makes every derivative from masters/ (deterministic)
  redact_photos.py         solid-patch redactions into masters/photos/redacted/
  import_library.py        Goodreads export -> src/data/library.json (+ library-books.css)
  specimen/typography.html local type specimen (not published)
docs/                      this documentation
masters/                   supplied originals: git-ignored, never published
drafts/                    private review notes and screenshots: git-ignored, never imported
```

## Content

Everything shown comes from `src/data/`, one source of truth per subject:

| Subject | File |
|---|---|
| Pages, titles, navigation order, case-study pages | `pages.js` |
| Name, introduction, public contact fields | `profile.js` |
| External links and the résumé | `links.js` |
| Degree, coursework, skills | `education.js` |
| Roles, leadership, memberships | `experience.js` |
| Awards and competitions | `distinctions.js` |
| Projects, plates, categories, case-study parts | `projects.js` |
| Project screenshots, slides and videos (resolved from cleared derivatives) | `media.js` |
| Photographs: public fields (title, caption, alt) and albums | `albums.js` |
| Photographs ready to show (cleared derivatives joined with albums.js) | `photos.js` |
| Pastimes (Home index, About) | `curiosities.js` |
| Beyond the Desk | `cabinet.js` |
| The Personal Library | `library.json` (generated) and `library.js` |
| Correspondence | `correspondence.js` |

Writing a record in `albums.js` or `media.js` publishes nothing by itself: an image appears
only when the manifest clears it and the pipeline has made its derivative.
Unconfirmed details live in `drafts/private-content.js`, which nothing imports.

## Stylesheets

`src/styles/index.css` imports them in this order (later files refine earlier ones):

| File | Responsibility |
|---|---|
| `tokens.css` | colours, type scale, spacing, motion |
| `base.css` | fonts, reset, typography, links, focus rings, accessibility utilities (`.visually-hidden`, skip link), reduced motion |
| `ornament.css` | decorative artwork and materials: frieze, corners, papers, leather and cloth surfaces, drolleries |
| `layout.css` | the folio, masthead, navigation, chapter openings, colophon |
| `components.css` | section headings, buttons, arrow links, the ruled ledger, drop caps, handwritten notes |
| `media.css` | brass-cornered mounts, the photo album component, project video and carousel, the image viewer |
| `home.css`, `about.css`, `experience.css`, `works.css`, `cabinet.css`, `library.css`, `correspondence.css`, `not-found.css` | one page each (`works.css`: Selected Works and the case studies) |
| `albums.css` | where each photograph album sits and how it is composed |
| `library-books.css` | generated per-book sizes and colours (CSP-safe custom properties) |
| `ambience.css` | light, dust, the breeze, photo lift, gilt highlights, page settling |

No framework; no inline styles.

## Atmosphere

`src/lib/ambience.js` holds the visitor's preference (`<html data-ambient="on|off">`,
remembered in localStorage, off by default under reduced motion) and the dust settings
(`DUST`, `DUST_PRESETS`, `DUST_LIGHTS`). `<Ambience dust="…" light="…">` goes first inside an
`.ambient-host` section and paints beneath everything else in it. CSS animations run only
under `:root[data-ambient="on"]`.
