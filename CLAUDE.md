# Portfolio Website — "The Study"

Personal portfolio of **Ericka Mae Tyndall**, an Information Technology
student pursuing cybersecurity. Hosted on GitHub Pages at
https://mini-tinfish.github.io/portfolio-website/ (repo `mini-tinfish/portfolio-website`).

## Workflow constraints (always apply)

- **Branches.** `main` is the live site: **never** modify it, push, merge, tag remotely, deploy or
  publish without Ericka's explicit approval. `portfolio-revamp` holds the static Phase 1
  prototype (local tag `phase1-static-prototype`); leave it as it is. All current work happens on
  `react-revamp`, which was branched from that checkpoint.
- Work in approved phases. Make one local commit per phase, then stop for review. Do not start
  the next phase until it is approved.
- Show any installation commands before running them. Keep dependencies minimal; commit
  `package-lock.json`. No Tailwind, UI component libraries, backend or analytics. Image tooling
  (Pillow) runs in an isolated venv and is never shipped.
- **Masters.** Supplied images live in `masters/<group>/`, which is git-ignored because every
  supplied file carries Canva metadata (user and document IDs, team name, author name). Never
  commit, publish, delete or overwrite them. Only the metadata-free derivatives in
  `src/assets/img/` are tracked. A verified backup is kept outside the repository at
  `C:\Users\Ericka\portfolio-masters-backup\`. Never put a master in `public/` (everything there
  is published as is).
- Do not download decorative artwork or stock imagery without discussing it with Ericka first.
  Never retouch, regenerate or AI-alter her portrait (CSS cropping/scaling only).
- Keep `public/legacy.html`, `public/archive.html`, `public/styles.css`, `public/main.js` and
  `public/images/` (the previous site) until the content migration phase has moved everything.

## Content rules

- **Never invent** experience, credentials, dates, project descriptions, outcomes, technical
  contributions, links, screenshots, certifications or asset sources/licences. Missing values are
  `null` in `src/data/` and render as a visible `.draft-note`; list them for Ericka to supply.
- Wording kept from the previous site is marked `review` (or kept under `legacy`) in the data
  files. Approved facts below take precedence where they differ.
- Never expose confidential workplace information: no internal GRC data, findings, employee
  information, internal system names or workplace screenshots.
- Present the MS in Information Security Management only as an **intended** future degree.
- **Branding (November 2026):** the site identifies Ericka by her full name only. The former
  alias, fish emblem and name-origin story are retired from the website (kept for the record in
  `drafts/` and the git tags). Account names, the repository and the base path are unchanged, so
  links to GitHub and Instagram stay functional; show labels, not handles. Favicon and bookplate
  use a typographic "EMT" monogram; handwritten sign-offs read "Ericka Mae".
- **Source of truth:** Ericka's résumé (last edited 10 November 2026; private, never committed or
  published) plus her written corrections. Keep legitimate portfolio-only projects and activities.
- **Publishable data only in `src/data/`:** everything there reaches the pre-rendered HTML and the
  JS bundle. Unconfirmed items, private drafts (e.g. the provisional 2027 internship, Security+
  status, course statuses, open dates) and review notes live in `drafts/private-content.js`
  (git-ignored, never imported). Show unconfirmed dates as nothing rather than "to come".
- Email: add a working `mailto:` only after Ericka confirms the public address.

## Approved facts (as supplied, November 2026)

- GRC Cyber Defense Student Assistant, Student Lead, Augusta University, January 2026 – Present:
  80+ Security Risk Reviews; 20+ Standard Device Configuration Exception to Policy memos drafted
  and reviewed; 15+ Security Operations Center tours; supports cybersecurity awareness, security
  policy, risk management and compliance; GRC reporting automation in Excel, VBA and PowerPoint.
- B.S. Information Technology, minor in Business Administration, expected May 2027.
- Web & Graphic Design Intern, Creative Recovery LA, October – December 2025.
- Vice President, Girls Who Code; Executive of Marketing, AU JagHacks.
- Best Design at VandyHacks XII for Uvie. Team MVP and third place, NCAE Cyber Games Southeast
  Region 1. Top ~7.5% in picoCTF 2026.
- Featured projects: GRC Reporting Automation Dashboard, StudySync AI, Uvie. Others for the
  archive: Outfit Darling, Car Rental Database System, Python File Sorting Automation, the
  portfolio itself, and existing personal programming projects.

## Creative direction (revised November 2026: the antique scrapbook)

An antique personal scrapbook and commonplace book, collected over time: Victorian photographs
and memorabilia, medieval manuscript drolleries, botanical wallpaper, dark wood, Art Nouveau
touches, old-web personality. The atmosphere comes from **Ericka's curated historical artwork**
and thoughtful composition, not from generated ornament.

- **Ornament rules.** Do not create complex decorative SVG or CSS illustrations (no generated
  windows, furniture, bookshelves, seals, medallions or frames). Simple SVG/CSS is allowed only
  for icons, thin rules, masks and structural details. When a section needs artwork, ask Ericka
  for a specific asset (filename, pixel size, transparency, placement, style). Do not fill every
  gap: breathing room is better than filler. Use each drollery once, anchored to an edge or a
  line, never floating like a sticker.
- **The folio** (`FolioLayout`): walnut frame on the botanical wallpaper, the supplied vine
  corners, the masthead, the full-width frieze, the navigation, the page, the colophon.
- **Masthead:** an illustrated scrapbook cover. The landscape painting, with Ericka's name in
  Almendra Bold ink set inside the cream panel of the supplied gilded nameplate (alias signed in
  Pinyon and subtitle beneath, inside the panel on wider screens, below the plate on phones). The
  plate keeps its proportions; text inside it is sized in container units (`cqw`) so it stays in
  the measured clear area (middle 70% of the width, 25–67% of the height). The plate overlaps
  the frieze slightly. Name and the subtitle only (no alias, no emblem). About 230px tall on desktop.
- **Navigation:** small leather book labels with one gilt tooling line on a walnut rail; the
  current page is a cream index label inked in oxblood; Résumé an oxblood leather label. Sticky
  from 48em up; static (wrapping) on phones.
- **Section headings:** an optional kicker, the Almendra Bold title, and the centrepiece of the
  supplied engraved divider beneath (`--img-frieze-centre`, about 1.65rem tall so its detail
  survives; never the full strip squeezed small). No chapter numbers on the homepage; inner pages
  may use "Chapter II" kickers or category kickers (Academic, Technical, Personal, Community).
  Section links sit in the heading row or at the end of a section.
- **Materials** vary by section rather than repeating one surface: softened leather (album board,
  at cover size; it is not a seamless tile), dark green book cloth (`.surface-cloth`: green over a
  faint leather grain), walnut for the frame and rails, and several papers. The botanical
  wallpaper stays outside the folio. The torn parchment (`.paper`, border-image) is used at most
  once per page; elsewhere use clean-cut paper (`.paper-sheet`: a seamless tile mirrored from the
  parchment's centre) for ledger leaves, labels, index cards and plates.
- **Home ("The Study") — approved, November 2026 (tag `homepage-approved`):** an opening
  spread on leather. Left: portrait in the oval frame with a pressed flower behind; the
  at-a-glance note held by the brass clip over the tucked-in manuscript; Résumé/GitHub/LinkedIn.
  Right: the welcome letter (signed and sealed) and the accomplishments ledger leaf, with the
  dragon on top and the ribbon and key hanging below its right side. Then Selected Works on green
  cloth: mounts with brass photo corners, one resting on lace, one under the fern (screenshot
  placeholders until Ericka supplies them). Then, on leather, Awards (the rabbit) beside
  Curiosities (specimen labels, the fox walking along the frieze). Only small refinements from
  here on.
- **About ("Behind the Folio"):** a personal journal in five entries on alternating materials:
  opening (introduction, an "In this chapter" index card, the Wind Ensemble photograph with a
  manuscript behind and a fern across it); Academic on cloth (degree on a transcript leaf, the
  intended MS on a clipped torn note, coursework in a native `<details>` list grouped by area);
  Technical on leather (interests; tools by category on a ruled leaf); Personal on dark leather
  ("Away from the Desk": pastimes with her notes, signed "Ericka Mae" beside a pressed flower);
  Leadership & Involvement on cloth (a short overview of roles and memberships, linking to the
  Experience page; the Girls Who Code board photograph resting on lace).
- **Experience ("The Professional Chronicle"):** opening and index; Cybersecurity & Technical
  Experience on cloth (the GRC role as a ruled ledger sheet with duties, its three figures and the
  ribbon and key; the internship as a plain entry); Additional Experience as condensed rows on
  leather; Leadership & Operational Experience on cloth (Girls Who Code first, the recruitment
  logistics role as a clipped working sheet, then memberships); Competitions & Distinctions on
  dark leather (rabbit herald). Dates run in a restrained timeline column. Never imply
  independent ownership of enterprise security or compliance programmes; competition work was in
  simulated environments.
- **Photographs:** use only clean copies in `src/assets/img/photos/`. Personal photographs go in
  `masters/photos/<album>/` (e.g. `study-abroad/`; git-ignored, back them up like other masters);
  `tools/optimize_images.py` writes `src/assets/img/photos/<album>/<name>-600|1200.webp`, upright,
  converted to sRGB and stripped of all metadata, and warns when an original carries GPS data.
  HEIC must be exported as JPEG first. Check every photograph for sensitive content (screens,
  whiteboards, papers, badges) before use. Captions and alt text come from the data, never
  guessed; do not identify people in group photographs.
- **Redaction:** `tools/redact_photos.py` paints solid patches (never blur) over listed regions and
  writes redacted copies to `masters/photos/redacted/`. `ncae2026_postComp.jpg` must never be used
  unredacted (its whiteboard shows credentials); redacted copies exist.
- **Unconfirmed content** is shown with a visible draft note until Ericka confirms it: the honours
  (`honoursConfirmed: false`) and the "in progress" course statuses (`statusConfirmed: false`) in
  `src/data/education.js`.
- **Layering rules:** decorative layers (artwork, ribbon, clip, lace, botanicals) may overlap
  mounts, papers and section edges, but must never cover essential text or links at any width.
  Check with a browser probe (elementsFromPoint over text-line rectangles, full-page viewport)
  at widths from 320 to 1440px after any change to their placement.
- **Inner pages** each get their own composition later. Suggested materials: About (journal
  spread; personal photographs, fern, manuscript scraps, botanicals); Experience (the most
  structured: leather, ledger paper, ribbon and key); Projects (mounted screenshots, photo
  corners, clips, catalogue labels, case studies); Beyond the Desk (the most scrapbook-like:
  photographs, layered papers, lace, botanicals, marginalia); Contact (a letter: burgundy roses,
  manuscript, parchment, wax seal). They must not reuse one shared container.
- Mostly dark; parchment pieces, photographs and contrasting materials are welcome. Never
  rotate essential paragraphs, navigation or professional facts (decorative mounts, plates and
  hobby labels may tilt slightly).
- **Writing:** let the design carry the history; the words should sound like Ericka. No
  theatrical or mock-medieval phrasing. Use "Chapter II", not "Chapter the Second"; plain section
  names (Professional Experience, Leadership, Awards). Keep the creative chapter titles: The
  Study, Behind the Folio, The Professional Chronicle, Selected Works, Cabinet of Curiosities,
  Correspondence.
- Navigation labels stay plain: Home, About, Experience, Projects, Beyond the Desk, Contact,
  Résumé.
- **Avoid:** oversized heroes, SaaS or dashboard layouts, KPI cards, rounded cards, generic card
  grids, repeated thin gold boxes, narrow boxes of centred italic text, neon, terminal styling,
  glassmorphism, excessive animation, literal fantasy role-play, scattered stickers.

## Design system

- Tokens live in `src/styles/tokens.css`. Approved palette: Ebony `#191612`, Dark Walnut
  `#2C211B`, English Forest `#303C30`, Oxblood `#632F36`, Antique Brass `#B89B65`, Aged Parchment
  `#E4D8BF`, Weathered Linen `#B7AA96`, plus derived shades.
- **Reading colours:** warm ivory `#F2E9D6` for text (14.8:1), muted ivory `#CFC2AA` for
  secondary text, antique gold `#D4BC8A` for headings and accents. No gradients or decorative
  shadows on text. On parchment, text is ink (`--ink`, `--ink-muted`, `--ink-red`), never gold;
  oxblood-family ink (`--ink-red`) is allowed on paper only.
- **Type** (three primary families + one accent; all self-hosted, SIL OFL):
  - **Almendra Bold** (700): the name (about 53px in the desktop nameplate), page titles and the
    welcome heading (36–48px), section headings (26–32px), ledger figures.
  - **Almendra** (400): navigation (18px), small labels, buttons.
  - **Alegreya**: all reading text (17–19px, line height 1.7) and professional detail (16–17px).
  - **Pinyon Script**: handwritten notes and the "Ericka Mae" sign-off. Never professional facts.
  - **UnifrakturMaguntia**: "Ex Libris" only.
  - Avoid small caps, wide letter-spacing, long italic passages and centred paragraphs.
  - Retired: Almendra Display (too thin; tag `scrapbook-v1`); IM Fell English and EB Garamond
    (tag `react-folio-v1`); MedievalSharp, Cormorant and Cinzel were rejected earlier.
    Specimen: `tools/specimen/typography.html` (via `npm run dev`).
- **Paper:** `.paper` uses the supplied parchment as a CSS `border-image` (slice 40, `fill`,
  `round`) so torn edges keep their size on any shape; `.paper-sheet` shows only its clean centre.
  **Photo corners:** `.mount::after` border-image (slice 128). **Leather:** `--img-leather` at
  cover size with a dark overlay (ivory stays above 11:1).
- Never put entrance animations on essential text such as the name.

## Architecture (React + Vite, statically pre-rendered)

```
index.html                 Vite HTML template (placeholders filled by the pre-renderer)
vite.config.js             base '/portfolio-website/'; adds the CSP meta at build time only
scripts/prerender.js       renders every page in src/data/pages.js to dist/<page>/index.html + 404.html
src/main.jsx               browser entry: hydrates pre-rendered HTML (or renders, in dev)
src/entry-server.jsx       build-time entry used by the pre-renderer
src/App.jsx                routes (mirror src/data/pages.js)
src/data/                  ALL content: pages, profile, links, education (+ coursework, skills),
                           experience (+ leadership, memberships), distinctions, projects,
                           curiosities (hobbies, name origin, presently, notices, gallery)
src/components/layout/     FolioLayout, Masthead, OrnamentalNav, Colophon
src/components/ornament/   Ornaments (Cornice, Corners, PhotoMount), Marginalia (every supplied
                           piece of artwork: dragon, rabbit, fox, flowers, roses, fern, seal,
                           ribbon, clip, lace, manuscript)
src/components/content/    PortraitFrame, Headings (ChapterHead, SectionHeader), Ledger,
                           Entries (ExperienceEntry, WorkEntry, AwardEntry, ChapterLink), Text
src/pages/                 Home and About (complete), ChapterStub + Experience/Projects/Beyond/
                           Contact (in preparation), NotFound
src/data/photos.js         photographs in use (clean derivatives + captions from the gallery data)
src/styles/                tokens · base · ornament · layout · home · about · pages (index.css imports all)
src/assets/fonts/          woff2 + OFL licences
src/assets/img/<group>/    metadata-free derivatives (banners, brand, ornaments, portraits,
                           textures, vignettes)
public/                    published verbatim: résumé PDF, favicons, the legacy site
masters/                   supplied originals (git-ignored, never published)
tools/optimize_images.py   regenerates derivatives and favicons from masters/
tools/specimen/            local typography specimen (not published)
```

Git checkpoints (local tags): `phase1-static-prototype` (plain HTML prototype),
`react-folio-v1` (first React homepage, with the retired fonts and generated ornaments),
`scrapbook-v1` (first scrapbook homepage, with Almendra Display and the torn-paper masthead label)
and `homepage-approved` (the approved homepage, before the About page).

## Technical requirements

- React, React Router and Vite only; custom CSS. Content lives in `src/data/`, not in JSX.
- Every page is pre-rendered to real HTML, so all essential content and navigation work without
  JavaScript. Navigation must not depend on a JS-only menu (tabs wrap on narrow screens).
- Base path: never hard-code `/portfolio-website/`. Use Vite imports for assets, `publicUrl()`
  from `src/lib/site.js` for files in `public/`, and React Router links for pages.
- CSP (production) allows only `'self'` (+ `data:` images): no inline scripts, and **no React
  `style={{…}}` props** (they become blocked `style=""` attributes in pre-rendered HTML).
- Server and client must render identically (hydration): no dates, randomness or
  browser-only APIs during render.
- Semantic HTML, one `<h1>` per page (the masthead name on Home, the chapter title elsewhere),
  correct heading order, skip link, focus moved to `<main>` after in-app navigation, visible
  `:focus-visible` rings, touch targets of 44px or more, WCAG 2.2 AA contrast.
- Decorative images use `alt=""` or `aria-hidden="true"`. Honour `prefers-reduced-motion`.
- Optimise images (WebP derivatives, explicit width/height, lazy-load below the fold, metadata
  stripped).

## Deployment (not yet changed — needs Ericka's approval)

**Before any deployment of this branch:**
- NCAE photograph: done on this branch. `public/images/ncae2026_postComp.jpg` is now the redacted
  copy; the original is only in `masters/photos/originals/` (git-ignored, excluded from the photo
  pipeline) and the external backup. `scripts/prerender.js` fails the build if any file whose
  SHA-256 is listed in `scripts/blocked-assets.json` reaches `dist/`. The already-public original
  (live site, `main`, history) still needs Ericka's decision.
- `public/resume_ericka.pdf` is outdated and contains a phone number: replace with the approved
  public-safe résumé.
- The preserved old site (`public/legacy.html`, `archive.html`, `styles.css`, `main.js`,
  `images/`) still carries the retired branding: decide whether to drop it before publishing.

GitHub Pages currently serves `main` as plain files. The React site must be **built**, so going
live will need either a GitHub Actions workflow that builds and deploys `dist/` (recommended;
the Pages source changes to "GitHub Actions") or a committed build. Merging `react-revamp` into
`main` without changing deployment at the same time would break the live site. Pre-rendered
pages are real folders (`/about/` etc.), so no single-page-app 404 redirect is needed;
`dist/404.html` handles unknown addresses.

## Local development

```
npm install          # once
npm run dev          # http://localhost:5173/portfolio-website/ (live reload, client-rendered)
npm run build        # dist/: client build + pre-rendered pages
npm run preview      # http://localhost:4173/portfolio-website/ (serves dist/ as published)
```
To regenerate images after adding or replacing a master in `masters/`:
`python tools/optimize_images.py` (needs Pillow, in a venv).
