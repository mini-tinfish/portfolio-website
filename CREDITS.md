# Credits and licences

Every visual asset, typeface and software dependency used on this site, with its source and
licence. Entries marked **⚠ To confirm** must be resolved before the site is published.

## Typefaces (self-hosted, `src/assets/fonts/`)

| Typeface | Copyright | Licence |
|---|---|---|
| Almendra (Regular, Bold) | © 2011–2012 Ana Sanfelippo, Reserved Font Name "Almendra" | SIL Open Font License 1.1 (`OFL-almendra.txt`) |
| Alegreya (variable, roman and italic) | © 2011 The Alegreya Project Authors | SIL Open Font License 1.1 (`OFL-alegreya.txt`) |
| Pinyon Script | © 2024 The Pinyon Project Authors | SIL Open Font License 1.1 (`OFL-pinyonscript.txt`) |
| UnifrakturMaguntia | © 2010 j. 'mach' wust; © 2009 Peter Wiegel | SIL Open Font License 1.1 (`OFL-unifrakturmaguntia.txt`) |

The font files are the Latin subsets served by Google Fonts, downloaded in November 2026; the
licence texts come from the google/fonts repository. Retired typefaces remain in the Git tags
with their licences: IM Fell English and EB Garamond (`react-folio-v1`, `phase1-static-prototype`)
and Almendra Display (`scrapbook-v1`).

## Original artwork

No original decorative illustration is used in the current design. The CSS draws only
structural details (rules, a plain mount board, simple labels, ledger rulings). The SVG ornaments drawn for
earlier versions (lancet windows, tracery, rosette, bookshelf, tooled frame, swash, fleuron,
quatrefoil, arch, corner flourish) are retired and preserved in the `react-folio-v1` tag.

## Supplied images

The master files are kept locally in `masters/` and are **not committed** (see `.gitignore`),
because they contain Canva export metadata. Verified backups are kept outside the repository in
`C:\Users\Ericka\portfolio-masters-backup\`. The site uses metadata-free derivatives in
`src/assets/img/`, produced by `tools/optimize_images.py`; they share the licence of their master.

| Master (`masters/…`) | Description | Used for | Source | Licence / rights |
|---|---|---|---|---|
| `portraits/hero-portrait.jpg` | Portrait of Ericka Mae Tyndall | Homepage portrait | Supplied by Ericka; exported from Canva | Ericka's own portrait. **⚠ To confirm:** photographer credit, if any. |
| `brand/emblem-tinfish.png` | Green medieval-style fish (former personal emblem) | **Not used** since November 2026 (branding retired; favicons are now a typographic EMT monogram) | Supplied by Ericka; exported from Canva | **⚠ To confirm.** Appears to derive from a medieval manuscript illustration; original source and licence unknown. Canva's licence restricts stock elements in logos/trademarks, so confirm this is public domain or your own work before using it as a brand mark. |
| `ornaments/frame-gilt.png` | Carved oval frame with bows, transparent centre | Portrait frame | Supplied by Ericka; exported from Canva | **⚠ To confirm.** Original source and licence unknown. |
| `ornaments/ornament-rule.png` | Engraved foliate scroll divider | The frieze (`ornament-rule-tile.webp`) | Supplied by Ericka; exported from Canva | **⚠ To confirm.** Original source and licence unknown. |
| `ornaments/ornament-corner.png` | Vine corner with bellflowers, black line art | Folio corners (`ornament-corner-mask.webp`) | Supplied by Ericka, November 2026; exported from Canva | **⚠ To confirm.** Original source and licence unknown. |
| `textures/texture-walnut.jpg` | Dark walnut wood-grain texture | Frame, cornices, navigation, footer | Supplied by Ericka; exported from Canva | **⚠ To confirm.** Source and licence unknown. |
| `textures/texture-botanical.jpg` | Dark botanical wallpaper with olive scrolls and small birds | Page background (`texture-botanical-tile-722.webp`, one seamless repeat) | Supplied by Ericka, November 2026; exported from Canva | **⚠ To confirm.** Source and licence unknown. |
| `vignettes/vignette-medieval.png` | Winged dragon (medieval drollery) | Perched on the accomplishments ledger | Supplied by Ericka; exported from Canva | **⚠ To confirm.** Appears to derive from a medieval manuscript illustration; source and licence unknown. |
| `banners/banner-illustration.png` | Landscape painting: castle on a hill above a village | Masthead | Supplied by Ericka, November 2026; exported from Canva | **⚠ To confirm.** Appears to be an 18th-century landscape painting; artist, source and licence unknown. |
| `ornaments/botanical-flower1.png` | Pressed-flower illustration (peach blossoms) | Tucked behind the portrait | Supplied by Ericka, November 2026; exported from Canva | **⚠ To confirm.** Source and licence unknown. |
| `ornaments/photo-corner.png` | Four brass photo corners | Project photo mounts | Supplied by Ericka, November 2026; exported from Canva | **⚠ To confirm.** Source and licence unknown. |
| `ornaments/seal-wax.png` | Oxblood wax seal with a lavender imprint | Seal on the welcome letter | Supplied by Ericka, November 2026; exported from Canva | **⚠ To confirm.** Source and licence unknown. |
| `textures/paper-scrap.png` | Deckle-edged parchment | The torn "at a glance" note; its clean centre is used for the ledger leaf, specimen labels, current navigation label and bookplate | Supplied by Ericka, November 2026; exported from Canva | **⚠ To confirm.** Source and licence unknown. |
| `ornaments/frame-nameplate.png` | Gilded rococo cartouche with a cream panel | Masthead nameplate | Supplied by Ericka, November 2026; exported from Canva | **⚠ To confirm.** Source and licence unknown. |
| `textures/texture-leather.jpg` | Dark brown leather | Homepage interior surfaces, navigation labels | Supplied by Ericka, November 2026; exported from Canva | **⚠ To confirm.** Source and licence unknown. |
| `textures/paper-manuscript.png` | Handwritten 18th-century letter in French, with a red seal | Tucked behind the "at a glance" note | Supplied by Ericka, November 2026; exported from Canva | **⚠ To confirm.** Appears to be a photographed historical document; source and licence unknown. |
| `ornaments/ornament-paperclip.png` | Brass bulldog clip | Clipping the "at a glance" note | Supplied by Ericka, November 2026; exported from Canva | **⚠ To confirm.** Source and licence unknown. |
| `ornaments/ribbon-bookmark.png` | Burgundy velvet ribbon with a bead and antique key | Hanging from the accomplishments ledger | Supplied by Ericka, November 2026; exported from Canva | **⚠ To confirm.** Appears to be a product photograph; source and licence unknown. |
| `ornaments/ornament-lace.png` | Scalloped cream lace trim | Beneath the second project mount | Supplied by Ericka, November 2026; exported from Canva | **⚠ To confirm.** Source and licence unknown. |
| `ornaments/botanical-fern.png` | Pressed fern illustration | Across the corner of the third project mount | Supplied by Ericka, November 2026; exported from Canva | **⚠ To confirm.** Source and licence unknown. |
| `ornaments/botanical-flower2.png` | Burgundy roses illustration | Across the lower corner of the Contact letter | Supplied by Ericka, November 2026; exported from Canva | **⚠ To confirm.** Source and licence unknown. |
| `vignettes/vignette-2.png` | Rabbit blowing a trumpet (manuscript drollery) | Heralding the awards | Supplied by Ericka, November 2026; exported from Canva | **⚠ To confirm.** Appears to derive from a medieval manuscript; source and licence unknown. |
| `vignettes/vignette-3.png` | Fox carrying a goose (manuscript drollery) | Lower margin, by the curiosities | Supplied by Ericka, November 2026; exported from Canva | **⚠ To confirm.** Appears to derive from a medieval manuscript; source and licence unknown. |

Web copies of the drolleries and botanicals are named after what they show rather than after
the supplied file: `drolleries/drollery-dragon`, `-rabbit`, `-fox` and `botanicals/botanical-fern`,
`-pressed-flower`, `-roses` (see `OUTPUT_NAMES` in `tools/optimize_images.py`).

The inner pages reuse several of these pieces (About, Experience, Selected Works: manuscript,
clip, fern, lace, pressed flower, ribbon, rabbit), each at most once per page; their rights are as
above. Project screenshots (from `masters/projects/`, not yet supplied) will be Ericka’s own work.

Two further derivatives are cut from supplied masters: `ornament-rule-centre.webp` (the
centrepiece of the engraved divider, used beneath headings) and `paper-sheet-tile.webp` (the clean
centre of the parchment, mirrored into a seamless tile for clean-cut paper). They share their
master's licence.

### Photographs from the previous site

These photographs come from Ericka's previous site (already published there). None contains
location data. Since 29 November 2026 their originals are kept with the other masters
(`masters/photos/university/`, `leadership/`, `competitions/ncae/`; git-ignored) instead of in
`public/`, so the full-size files are no longer copied into the build; only clean, metadata-free
copies are made into `src/assets/img/photos/` by `tools/optimize_images.py`.

| Photograph | Used on | Rights |
|---|---|---|
| `band2025_performance.jpg` (Wind Ensemble performance, Fall 2025) | About, Beyond the Desk | **⚠ To confirm:** photographer credit; other people appear, so confirm they are happy to be shown. |
| `gwc2025_execBoard.jpg` (Girls Who Code executive board, Fall 2025) | About, Beyond the Desk | **⚠ To confirm:** photographer credit; consent of the other board members. |
| `gwc2025_clubFest.png` (Girls Who Code Club Fest, Fall 2025) | Beyond the Desk | **⚠ To confirm:** photographer credit; consent of the people shown. |
| `gwc2026_jagathon.jpg` (Jagathon, 2026) | Beyond the Desk | **⚠ To confirm:** consent of the other three people. |
| `sccs2026_employerBreakfast.png` (SCCS Employer Breakfast, 2026) | Beyond the Desk | **⚠ To confirm:** consent of the students and the employer representative. |
| `ncae2026_preComp.jpg` (NCAE Cyber Games, before the competition, February 2026) | Beyond the Desk (NCAE album) | **⚠ To confirm:** photographer credit; consent of the other team members; NCAE's rules on sharing competition photographs. |
| `ncae2026_postComp.jpg` (NCAE Cyber Games, after placing third, February 2026) | Experience (Competitions & Distinctions), Beyond the Desk (NCAE album). Published only as a copy with the projected Discord chat's names and messages covered (`tools/redact_photos.py`, `ncae2026_postComp-chat`); the original stays private in `masters/photos/originals/` and is blocked by fingerprint. The whiteboard (competition notes for a simulated environment) is shown. | **⚠ To confirm:** photographer credit; consent of the other team members; NCAE's rules on sharing competition photographs; that the whiteboard passwords are used nowhere outside the competition. |

Publication of every photograph is recorded in `scripts/approved-assets.json` (all currently `preview`: not yet cleared for a public release).

## Book covers (Personal Library)

Cover artwork on the Personal Library page comes from the [Open Library](https://openlibrary.org)
Covers API (Internet Archive). The covers are the publishers' artwork, shown to identify the
books Ericka has read; each detail view credits Open Library and notes when the cover is the
work's default rather than the exact edition. The covers are downloaded once by
`tools/import_library.py` (cached in `masters/covers/`, git-ignored) and published only through
the "book-covers" entry of `scripts/approved-assets.json`. **⚠ To confirm:** use of the cover
artwork before a public release.

## Project media (team work)

- **Uvie demonstration video** (`uvie-demo`): made by the Uvie team (VandyHacks XII) with Canva;
  published as a metadata-free, redacted web copy (a personal email address in the phone's keyboard
  bar is covered). **⚠ To confirm:** the team's consent and rights.
- **Outfit Darling presentation slides** (`outfit-darling-closet`, `-style`, `-week`, `-lookbook`):
  made by the Outfit Darling team (Ericka Mae Tyndall, Jade Huynh, Elisa Owens; SwampHacks XII)
  with Canva; shown unaltered as metadata-free WebP copies. **⚠ To confirm:** the team's consent
  and rights.

Both are `preview` in `scripts/approved-assets.json` until Ericka approves them.

## Software

Built with [React](https://react.dev/) and React DOM (MIT), [React Router](https://reactrouter.com/)
(MIT) and [Vite](https://vite.dev/) with `@vitejs/plugin-react` (MIT). Exact versions are pinned
in `package-lock.json`. Only React, React DOM and React Router are shipped to visitors.
