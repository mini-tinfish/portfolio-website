# Portfolio Website — "The Study"

Personal portfolio of Ericka Mae Tyndall (alias **mini tinfish**), an Information Technology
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
- Preserve existing professional content that has not yet been reviewed. Keep the mini tinfish
  origin story and the hobby details.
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

## Creative direction (revised November 2026: the folio layout)

A handcrafted personal corner of the internet, not a modern portfolio dressed up as a study:
old-web personal sites, medieval and Gothic ornament, antique book covers and illustrated folios,
Art Nouveau botanicals, manuscript typography, dark English libraries. Ornament is part of the
structure, never pasted on top of a conventional layout.

- **The folio.** Every page sits inside one contained volume (`FolioLayout`): a carved walnut
  frame on the botanical wallpaper, brass vine corners (the supplied corner ornament, mirrored),
  an illustrated masthead, the full-width frieze, gabled index tabs, the page, and a colophon
  with an ex libris bookplate.
- **Masthead.** Title page between two Gothic lancet windows glazed with the wallpaper; the fish
  emblem swims out of the left window. On phones the windows give way to a wallpapered banner.
- **Home ("The Study").** Compact three columns: author (portrait, particulars, links) above
  notes (interests, tools, the name) on the left; welcome, chronicle excerpt with the ledger and
  dragon, and the catalogue of works in the centre; distinctions, offices, societies, current
  pursuits, curiosities and notices on the right. Stained-glass panels fill the foot of each
  sidebar. Sidebars are small collections, never dashboard widgets.
- **Inner pages** (About, Experience, Projects, Beyond the Desk, Contact) share the folio but each
  will get its own interior in later phases (e.g. leather desk, tracery gallery, cabinet).
- The botanical wallpaper is a primary identity element: outer background (541px tile), window
  glazing, phone masthead. Keep it visible; darken only enough for the folio to stand forward.
- Reading surfaces stay solid and dark. **Exclusively dark mode**; darkness comes from warm
  colours, not pure black.
- **Avoid:** oversized heroes, excess empty space, SaaS or dashboard layouts, KPI cards, rounded
  cards, generic project-card grids, neon, terminal styling, glassmorphism, excessive animation,
  literal fantasy role-play, scattered stickers, ornament that competes with content.
- Navigation labels stay plain: Home, About, Experience, Projects, Beyond the Desk, Contact, plus
  Résumé. Chapter titles may be literary: The Study, Behind the Folio, The Professional
  Chronicle, Selected Works, Cabinet of Curiosities, Correspondence.

## Design system

- Tokens live in `src/styles/tokens.css`. Approved palette: Ebony `#191612`, Dark Walnut
  `#2C211B`, English Forest `#303C30`, Oxblood `#632F36`, Antique Brass `#B89B65`, Aged Parchment
  `#E4D8BF`, Weathered Linen `#B7AA96`, plus derived shades and olive tones taken from the
  wallpaper (ornament and surfaces only, never text).
- Contrast rules: oxblood is never used for text. Brass on forest or oxblood is for large text
  (24px+) only. Small labels on forest use linen.
- Type (all self-hosted in `src/assets/fonts/`, SIL OFL):
  - **UnifrakturMaguntia**: blackletter for the name, major chapter titles and "Ex Libris".
    Whole words only, at display sizes. Never for single initials or numerals.
  - **IM Fell English** (roman + italic): headings, titles, title-page lines, illuminated initials.
  - **IM Fell English SC**: navigation, labels, buttons, chapter numerals. Light tracking only.
  - **Pinyon Script**: calligraphic accents (the alias, marginal notes). Never professional facts.
  - **EB Garamond**: all body text and professional detail.
  - Rejected: MedievalSharp; Cormorant and Cinzel are retired.
- Gilt text (`.gilt`) goes on the element that directly contains the text. Never put entrance
  animations on essential text such as the name.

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
src/components/ornament/   Frieze, Cornice, Corners, LancetWindow, GlassPanel, Fleuron, Swash,
                           Roundel, Bookshelf, SealMark, Marginalia (dragon)
src/components/content/    SideBox, PortraitFrame, Headings (ChapterHead, SectionHead), Ledger,
                           Entries (ExperienceEntry, CatalogueEntry, Distinction), Text helpers
src/pages/                 Home (complete), ChapterStub + About/Experience/Projects/Beyond/Contact
                           (in preparation), NotFound
src/styles/                tokens · base · ornament · layout · home · pages (index.css imports all)
src/assets/fonts/          woff2 + OFL licences
src/assets/img/<group>/    metadata-free derivatives + original SVG ornaments
public/                    published verbatim: résumé PDF, favicons, the legacy site
masters/                   supplied originals (git-ignored, never published)
tools/optimize_images.py   regenerates derivatives and favicons from masters/
```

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
