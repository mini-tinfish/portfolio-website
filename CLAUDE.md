# Portfolio Website — "The Study"

Personal portfolio of **Ericka Mae Tyndall**, an Information Technology
student pursuing cybersecurity. Hosted on GitHub Pages at
https://mini-tinfish.github.io/portfolio-website/ (repo `mini-tinfish/portfolio-website`).

## Workflow constraints (always apply)

- **Branches.** `main` is the live site: **never** modify it, push, merge, tag remotely, deploy or
  publish without Ericka's explicit approval. `portfolio-revamp` holds the static Phase 1
  prototype (local tag `phase1-static-prototype`); leave it as it is. All current work happens on
  `react-revamp`, which was branched from that checkpoint.
- **Commit attribution (29 November 2026):** commits are Ericka's alone, under her name and her
  GitHub no-reply address (set in `.git/config`). Never add `Co-Authored-By: Claude…`, Anthropic
  co-author lines, `Claude-Session` links or "Generated with Claude Code" signatures to commit
  messages or pull requests; `.claude/settings.local.json` (git-ignored) turns them off. Check each
  new commit's message (`git log -1 --format=%B`) after committing. Keep genuine human co-authors
  and licence notices. A future clean deployment branch must not carry the older trailers.
- Work in approved phases. Make one local commit per phase, then stop for review. Do not start
  the next phase until it is approved.
- Show any installation commands before running them. Keep dependencies minimal; commit
  `package-lock.json`. No Tailwind, UI component libraries, backend or analytics. Image tooling
  (Pillow; imageio-ffmpeg for video) runs in an isolated venv and is never shipped.
- **Masters.** Supplied images live in `masters/<group>/`, which is git-ignored because every
  supplied file carries Canva metadata (user and document IDs, team name, author name). Never
  commit, publish, delete or overwrite them. Only the metadata-free derivatives in
  `src/assets/img/` are tracked. A verified backup is kept outside the repository at
  `C:\Users\Ericka\portfolio-masters-backup\`. Never put a master in `public/` (everything there
  is published as is).
- Do not download decorative artwork or stock imagery without discussing it with Ericka first.
  Never retouch, regenerate or AI-alter her portrait (CSS cropping/scaling only).
- **The previous site** was retired on 29 November 2026 (everything on it had moved into `src/data/`):
  its files are backed up in `C:\Users\Ericka\portfolio-masters-backup\2026-11-29-legacy-site\`, its
  photographs are masters in `masters/photos/`, and `public/archive.html` (its only page with a
  live URL besides the home page) is now a static redirect to the Complete Catalogue. `main` and the
  live site are untouched.

## Content rules

- **Never invent** experience, credentials, dates, project descriptions, outcomes, technical
  contributions, links, screenshots, certifications or asset sources/licences. Missing values are
  left out of `src/data/` (or `null`) and simply not shown — no unfinished annotations in public
  copy; list them for Ericka in `drafts/private-content.js`.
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
- Best Use of AI at the Girls Who Code Mini Hackathon (November 2026) for StudySync AI (Google
  Gemini as its AI integration). Best Design at VandyHacks XII for Uvie (team: Carolina Perestrelo
  De Sousa, Jade Huynh, Ericka Mae Tyndall, Reagan Crockett). Team MVP and third place, NCAE Cyber Games Southeast
  Region 1. Top ~7.5% in picoCTF 2026.
- Featured projects (Selected Works plates I–IV): GRC Reporting Automation Dashboard (Excel, VBA,
  PowerPoint; never imply an enterprise product; no workplace data), StudySync AI (Girls Who Code
  mini hackathon, November 2026; React, Vite, Tailwind CSS, Node.js, Express), Uvie (VandyHacks XII
  origin, Best Design in the Health Tech Track, developed further since; dates unconfirmed; Devpost
  devpost.com/software/uvie; the team's demonstration video), Outfit Darling (SwampHacks XII,
  October 2026, Entertainment & Creative Tech track; team Ericka Mae Tyndall, Jade Huynh, Elisa
  Owens; React 19, Vite, Express 5, IndexedDB, Gemini, remove.bg, Open-Meteo, PWA, Railway; no
  award; Devpost devpost.com/software/fitting-room-q0sbrl; the live Railway app was down on
  28 November 2026, so no live link; Ericka's individual part not yet stated).
  The homepage shows the first three. The catalogue also holds Car Rental Database System, this
  portfolio, File Sorting Automation Script and the previous site's personal programs.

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
- **Colophon:** the Ex Libris bookplate with a pressed flower slipped behind it, the professional
  links, "© year name", and the ambient switch. Type and artwork credits stay in CREDITS.md.
- **Navigation:** small leather book labels with one gilt tooling line on a walnut rail; the
  current page is a cream index label inked in oxblood; Résumé an oxblood leather label. Sticky
  from 48em up; static (wrapping) on phones.
- **Section headings:** an optional kicker, the Almendra Bold title, and an ornament beneath:
  the centrepiece of the supplied engraved divider (`--img-frieze-centre`, about 1.65rem tall so
  its detail survives; never the full strip squeezed small), or `ornament="rule"` (a fine engraved
  double rule with a brass lozenge: Awards, Curiosities, the catalogue, case-study parts), so one
  device is not stamped under every heading. No chapter numbers on the homepage; inner pages
  may use "Chapter II" kickers or category kickers (Academic, Technical, Personal, Community).
  Section links sit in the heading row or at the end of a section.
- **Materials** vary by section rather than repeating one surface: softened leather (album board: a
  seamless tile made from the supplied texture, repeated at `--leather-size` so it stays sharp;
  stretched to `cover` it blurred on tall sections), dark green book cloth (`.surface-cloth`: green over a
  faint leather grain), walnut for the frame and rails, and several papers. The botanical
  wallpaper stays outside the folio. The torn parchment (`.paper`, border-image) is used at most
  once per page; elsewhere use clean-cut paper (`.paper-sheet`: a seamless tile mirrored from the
  parchment's centre) for ledger leaves, labels, index cards and plates.
- **Home ("The Study") — approved, November 2026 (tag `homepage-approved`):** an opening
  spread on leather. Left: portrait in the oval frame (the photograph replaced on 28 November 2026; CSS crop to
  head and shoulders, scale 1.7) with a pressed flower behind; the
  at-a-glance note held by the brass clip over the tucked-in manuscript; Résumé/GitHub/LinkedIn.
  Right: the welcome letter (signed and sealed) and the accomplishments ledger leaf (80+ / 20+ /
  15+ large in oxblood ink), with the dragon on top and the ribbon and key hanging below its right
  side. Then Selected Works on green cloth: three mounts resting on one line, their labels starting
  on the next (subgrid), one on lace, one under the fern (Uvie's video keeps only its title line and
  a link to the description in the case study; screenshot placeholders for the other two only
  outside release builds). Then, on leather, Awards (the rabbit) beside the Best Use of AI
  photograph, and Curiosities as an index card of pastimes with dotted leaders to their place in
  the Cabinet (the fox walking along the frieze). Only small refinements from here on.
- **About ("Behind the Folio"):** a personal journal in five entries on alternating materials:
  opening (introduction, an "In this chapter" index card, the Wind Ensemble photograph with a
  manuscript behind and a fern slipped under the mount, never across the photograph); Academic on
  cloth as a collection of records (transcript leaf with coursework in a native `<details>` list
  beneath; beside it the intended MS on a clipped torn note and the study-abroad programme as an
  album leaf with its photograph); Technical on leather (interests on a ruled card laid over the
  ruled leaf of tools); Personal on dark leather ("Away from the Desk": the pastimes in brief, each
  linking into the Cabinet, signed "Ericka Mae" beside a pressed flower);
  Leadership & Involvement on cloth (a short overview of roles and memberships, linking to the
  Experience page; the Girls Who Code board photograph resting on lace).
- **Experience ("The Professional Chronicle"):** opening and index; Cybersecurity & Technical
  Experience on cloth (the GRC role as a ruled ledger sheet: the overview line, then the résumé's
  duties word for word grouped by function in `dutyGroups`, its three figures and the ribbon and
  key; the awareness-outreach and DCG notes beneath with wide reading columns; the internship as a
  plain entry); Additional Experience as condensed rows on leather; Leadership & Operational
  Experience on cloth (Girls Who Code first with the Club Fest photograph, the recruitment logistics
  role as a clipped working sheet, then memberships); Competitions & Distinctions on dark leather
  (rabbit herald; the award and team photographs beside two of them: `photo` in distinctions.js).
  The most restrained page: no ambient motion here. Dates run in a restrained timeline column. Never imply
  independent ownership of enterprise security or compliance programmes; competition work was in
  simulated environments.
- **Projects ("Selected Works"):** an illustrated catalogue. Opening on leather (introduction; an
  index card of the plates over a manuscript scrap). Featured Works on cloth: four numbered plates,
  each composed differently — I (GRC) the largest mount beside a clipped paper catalogue label, its
  contributions ruled beneath; II (StudySync) a mount with a fern tucked behind; III (Uvie) its
  demonstration video resting on lace, its award under the title, set lower as a facing pair with
  II; IV (Outfit Darling) the label to the left of a carousel of its four presentation slides with
  a pressed flower. A plate without cleared media in a release build keeps its label alone
  (`plate--unmounted`). The Complete Catalogue on dark leather: numbered index records (the
  number large in a ruled margin, a brass lozenge where each rule begins, links on one line across
  each row) filed by subject (`categories` in `projects.js`, several per project), with a subject
  filter and search that appear only with JavaScript (every entry is in the pre-rendered HTML).
- **Case studies** (`/projects/<id>/`, `src/pages/CaseStudy.jsx`, pre-rendered for each plate via
  `caseStudyPages` in `pages.js`): breadcrumb, plate number and title (h1), overview, an index of
  the parts present, the principal media; then on cloth only the parts with content (context,
  inspiration & motivation, contributions, features, how it works, screenshots, challenges &
  lessons, outcomes, what's next) beside a paper "catalogue record" (kind, dates, event, team,
  recognition, technologies, links; sticky beside the reading on wide, tall screens); then the
  previous and next plates as page-turn links. Part headings take the fine engraved rule, not the
  frieze. All from `projects.js`.
  Team work and Ericka's own part are kept apart: "My Contributions" is hers only; `featuresIntro`
  says when features are the team's.
- **Project media** (`ProjectMount` in `Works.jsx`, `mediaFor` in `src/data/media.js`): every page
  showing a project uses the same component, which chooses from the project's data and what is
  cleared: a demonstration `video` (native <video> in a wide-board mount so the brass corners never
  cover its controls, kept upright; nothing fetched until it nears the viewport, then only the
  index and opening frame; one video plays at a time; a direct-link note if it fails; the case
  study shows its description in words, a silent video's text alternative, and other pages link
  to it; `compact` on the homepage keeps only its title line and that link), a carousel of several `screenshots` (each slide a mounted plate with its own catalogue
  caption; Previous/Next, brass lozenge indicators, "01 / 04", arrow keys/Home/End, swipe, Enlarge
  into the shared `ImageViewer` from `Album.jsx`; never advances by itself; without JavaScript all
  slides are shown, each linked to its full-size copy), a single screenshot, or the placeholder.
  The "Screenshot forthcoming" placeholder appears only in development and preview builds:
  `__SHOW_PLACEHOLDERS__` (vite.config.js) is false when `PUBLISH_MODE=release` (or
  `PLACEHOLDERS=off`, to preview that locally); `hasMount()` in media.js tells pages whether a
  project has anything to mount.
  Decorations must not cover the video, the visible slide or the controls (probe at 320–1440px;
  over a video the homepage fern is tucked behind the mount).
- **Photographs (including the homepage portrait, `hero-portrait`), screenshots and videos are private by default.** Nothing reaches the site because it is
  in `masters/`, has a filename, or has alt text: only an entry in `scripts/approved-assets.json`
  with status `approved` (Ericka cleared it) or `preview` (development/preview builds only)
  publishes it. Never set `approved` without Ericka's explicit word. See "Publishing a photograph
  or screenshot" below. Check every photograph for sensitive content (screens, whiteboards,
  papers, badges) before proposing it; captions and alt text come from the data, never guessed; do
  not identify people in group photographs. Masters: `masters/photos/<album>/` (study-abroad,
  university, hackathons, leadership, personal), `masters/projects/` and `masters/videos/`; HEIC must be exported as
  JPEG first. Screenshots are never cropped or rotated more than slightly (GRC: fictional data only).
- **Redaction:** `tools/redact_photos.py` paints solid patches (never blur) over listed regions and
  writes redacted copies to `masters/photos/redacted/`. `ncae2026_postComp.jpg` (the NCAE
  closing ceremony) must never be used unredacted: its projected Discord chat shows other
  competitors' names and messages. Reassessed 29 November 2026 with Ericka's context: the NCAE Cyber
  Games are a simulated competition environment, so the whiteboard (the team's competition notes
  and passwords for the competition machines, not Augusta University systems) is not treated as
  sensitive; only the chat and voice-channel names are covered (`ncae2026_postComp-chat` in
  `redact_photos.py`, published as `ncae-postcomp`). Do not classify competition-only technical
  material as confidential by default; do check it for real-world credentials, personal details
  and the competition's publication rules. The original stays in `masters/photos/originals/`
  (protected: the pipeline refuses to publish from it) and stays blocked by fingerprint. Videos are redacted in the
  pipeline instead: solid patches listed by frame number in the asset's `redact` entry. The Uvie
  master (`masters/videos/VandyHacks26.mp4`) shows Ericka's personal email in the iOS keyboard bar
  (6.7-8.3 s): it is blocked by fingerprint and only its redacted web copy may be published. The
  web copy also starts at frame 228 (`trimStart`: her phone's home screen is cut; the preview is
  Uvie's "Welcome back" screen); patches are numbered in the original's frames and painted
  before the trim. The November 2026 photographs with redacted copies (grcsoc1 contact band,
  grcsoc2 QR codes, swamphacks1-2 badges, vandyhacks3 laptop screens, zta2 ID card) are published
  only from `masters/photos/redacted/*.png` (lossless, sRGB; regions in `tools/redact_photos.py`,
  `python tools/redact_photos.py <name>` redoes one); their originals are blocked by fingerprint.
  `grcsoc3` (DCG simulation technology, context confirmed) is preview: never suggest dental
  procedures, patient care or medical training.
  Review a video at every scene change (keyboard suggestion bars, notifications, home screens).
- **Photograph albums (November 2026):** 25 photographs in `masters/photos/` (study-abroad/,
  professional/grc-soc/, hackathons/{gwc-mini-hackathon,swamphacks,vandyhacks}/,
  leadership/zeta-tau-alpha/). Each photo's record is split: public fields (album, title, caption,
  alt, optional date/location/credit) in `src/data/albums.js`; status, rights, fingerprints and
  the private review notes in `scripts/approved-assets.json` (read only by the build scripts,
  never bundled). Albums: Study Abroad (England, Summer 2026), Professional Experiences,
  VandyHacks XII, SwampHacks XII, Girls Who Code Mini Hackathon (`group: 'hackathons'`, each
  linked to its case study), Zeta Tau Alpha, plus the earlier ones. `AlbumSet` (Album.jsx) is a
  titled album with an anchor (`#album-<id>`); `PhotoAlbum` takes per-photo `sizes`. Placements
  (a photograph at most twice, except an award or team photograph, which may also stand beside its
  award on Home and Experience): Cabinet — the travel album (Hampton Court first across two columns
  with a pressed flower, Museum of Brands across two in the last row, a fern behind the Science
  Museum print), a "Hackathon & Competition Albums" entry (the Uvie team large beside two smaller
  moments and the wider group; the Outfit Darling team on lace across its album with three smaller
  beneath; the mini hackathon award photograph on a parchment backing; the NCAE Cyber Games before,
  as an old print, and after, side by side, linking to the Experience record), the ZTA album in
  Life on Campus;
  Home — the Best Use of AI photograph beside Awards; Experience — gwc-clubfest beside Girls Who
  Code, studysync, vandyhacks1 and ncae-postcomp beside their competitions; About — abroad5 on the study-abroad
  album leaf under Education; Experience — grcsoc1/2 as "Awareness outreach"
  beneath the GRC ledger, grcsoc3 under "Learning the Operational Impact Behind SRRs"
  (`supplements` in experience.js); zta6 (the logistics team at philanthropy round, with the
  handwritten "Until one in eight is none in eight.") beside the Logistics Team Member sheet; zta1
  and the Hoops for Hope ledger entry ($10,697, raised by the chapter: never an individual total)
  beside the ZTA membership; the Cabinet ZTA album in handwritten groups (Philanthropy &
  Community with Big & Twins beside it, Recruitment & Sisterhood across beneath: `groups` on the
  album, `group` per photo; a photo's `note` is a short handwritten annotation); case studies — a `teamSection` part (Team & Development for
  Uvie and Outfit Darling, Team & Recognition for StudySync, no award claimed). Photographs keep
  their proportions (upright ones are mounted narrower); no filters. Mounts vary (albums.css):
  brass corners on a dark board (default), an old print with its own cream border (`print`), or
  corners on a parchment sheet laid askew (`backed`), chosen per album position, so not every
  photograph wears the same corners. Styles in `albums.css`. Titles "Working on Uvie"
  (vandyhacks3) and "Outdoors at SwampHacks XII" (swamphacks3) replace "At work" and "Outside".
- **Unconfirmed content** is kept out of the site and listed in `drafts/private-content.js`
  (course statuses, open dates, project details: `projectChecklist`; photographs: `photoChecklist`; personal details and
  photographs still to supply: `cabinetChecklist`).
- **Beyond the Desk ("Cabinet of Curiosities"):** the most scrapbook-like page and deliberately not
  a stack of full-width bands: one continuous dark-leather album page with objects laid on it at
  different heights. Opening (title; a torn note with the introduction, signed, the fox walking
  along its top edge; a clipped contents tag). Travels (England 2026: an open journal on a cloth
  board, programme and courses on the left page, places on the right with Edinburgh and the Lake
  District in Pinyon as "further afield", a manuscript tucked behind and a fern slipped under the
  board; the study-abroad album beneath). The Literary Corner (a ruled reading record with the
  ribbon and key as bookmark, then the Personal Library as a catalogue card with five real covers
  from the reading table and its counts from library.json; favourites, currently reading,
  recommendations and reflections appear only when supplied) beside Musical Notes (the Wind
  Ensemble photograph and a short journal), set lower. Creative Pursuits (a recipe card with a
  pressed flower, a small knitting note with lace trim along its lower edge, a plain paragraph on
  design). Life on Campus (an album at staggered heights, the dragon perched on one; photos open in
  an accessible viewer). Little Curiosities (museum labels pinned to a small cloth board, the
  rabbit heralding). Content in `src/data/cabinet.js`; the roses and
  wax seal are kept for Contact.
- **The Personal Library** (`/beyond/library/`, `src/pages/Library.jsx`, linked from the Literary
  Corner; keeps the Beyond the Desk tab current): breadcrumb and title, "Welcome to my library." in
  Pinyon; genre "drawer labels" (paper in brass card-holders) and search (JS only); a walnut
  bookcase (crown moulding, plinth, lamplight inside and a faint glow around it; brass buttons at
  either end move most of a shelf-width, JS only, hidden at the ends; shadow where the shelf goes
  on) whose books are CSS-3D volumes
  (`src/components/library/Bookshelf.jsx`: spine in the cover's colour, front cover on the side
  face, page block on top; finishes and wear; lean/recede by position; native horizontal scroll,
  mouse drag, one tab stop with arrow keys/Home/End; hover/focus pull-out with a paper card; a
  modal detail view with the enlarged cover, Previous/Next, "Shelve it", Escape, focus returned to
  the book); then On the Reading Table (five across, a ribbon bookmark in each book in progress)
  and the Reading Ledger on a cloth board; Favourite Volumes and Reading Journal only when
  approved; a plain catalogue of every book (the no-JS fallback; the long "Read" list folds away in
  a native `<details>`). A book without cleared cover artwork gets a cloth binding with a double
  gilt rule and a paper title label (nothing invented).
- **Library data:** Ericka's Goodreads export is private (`~/portfolio-private-references/`, never in
  the repo). `python tools/import_library.py` publishes only the fields switched on in
  `scripts/library-config.json` into `src/data/library.json` and `src/styles/library-books.css`
  (per-book sizes/colours as CSS custom properties: no inline styles, CSP-safe). It looks covers up
  on Open Library (edition by ISBN first, then the work; one request a second, responses cached in
  `masters/library-cache/`), downloads them to `masters/covers/` and writes a private report to
  `drafts/`. Reviews, private notes, shelf names, dates and ratings stay private unless approved
  in the config. Covers are published only through the "book-covers" collection in
  `scripts/approved-assets.json` (currently preview; publishers' artwork, rights to confirm).
  Natural-language search and visitor recommendations are not built: see
  `docs/future-integrations.md`.
- **Correspondence (Contact)** (`src/pages/Contact.jsx`, data in `src/data/correspondence.js`): a
  writing desk on dark walnut. Left: the title, then Ericka's letter on the torn parchment
  (Alegreya; "Ericka Mae" in Pinyon with the wax seal; a manuscript tucked behind; the burgundy
  roses across its lower corner). Right: a small green cloth address book: "Where to Reach Me" on
  a ruled leaf under the brass clip (LinkedIn first, GitHub, as printed tabs: the clearest links on
  the page), "Open to Connecting" (topics, not an availability notice), and the Instagram accounts
  apart under "Elsewhere". "Return to the Study" sits under the letter, clear of the roses. Email appears only when
  `profile.email` is set; the résumé only when `resume.publicSafe` is true. No contact form (see
  `docs/future-integrations.md`).
- **Layering rules:** decorative layers (artwork, ribbon, clip, lace, botanicals) may overlap
  mounts, papers and section edges, but must never cover essential text or links at any width.
  Check with a browser probe (elementsFromPoint over text-line rectangles, full-page viewport)
  at widths from 320 to 1440px after any change to their placement.
- **Ambience (November 2026):** the study in afternoon light. All decoration, all switchable:
  `src/lib/ambience.js` (the preference, and the dust settings `DUST` / `DUST_PRESETS`: density per
  million px², size, opacity, speed, glow, glimmer, sunlit, frame rate, resolution; raised on
  29 November 2026 after the first version proved barely visible), `Ambience` and
  `AmbienceToggle` in `src/components/ornament/Ambience.jsx`, `src/styles/ambience.css`, and
  `public/ambient-init.js` (a tiny same-origin head script that sets `<html data-ambient="on|off">`
  before the first paint: the visitor's choice from localStorage, else off under reduced motion).
  Without JavaScript the attribute is never set and nothing moves or hides. `<Ambience dust="…"
  light="…" />` goes first inside an `.ambient-host` section: z-index -1 in the host's stacking
  context puts it above the host's material and beneath everything else, so it can never cover
  text, photographs, video controls or links (pointer-events none, aria-hidden); the canvas is
  sticky and viewport-sized, drawn at full resolution (capped at 1.5× the device pixel ratio)
  about 20 times a second, clearing only where motes were, with motes brighter near their
  section's light (`DUST_LIGHTS`, matching the CSS light variants), and runs only
  while on screen, in a visible tab and switched on. Placed: Home (study dust and window light in
  the opening; quiet dust in Awards), About opening (quiet), Cabinet (whole page), Library (lamp
  light, the most dust), Contact (light only). Experience, Selected Works and case studies have no
  dust. Motion: a breeze in the ribbon and key (a degree at most, long pauses; not on Experience),
  two pressed flowers in the Cabinet stir, pages settle in (460 ms), the Contact letter arrives
  once and its seal glints once; photographs lift a few px and straighten on hover, focus or touch;
  gilt brightens on navigation labels, photo corners and the bookplate. "Ambient effects: On / Off"
  in the colophon (JS only); the global reduced-motion rule yields only to an explicit "On".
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

- Tokens live in `src/styles/tokens.css`. Measured at 100% zoom (29 November 2026): the folio is
  80rem (1280px) at most; body text 19px (17px on phones), navigation 18px, captions 16px, h1 48px,
  h2 32px, h3 24px; the sticky navigation is 62px from 48em up (`scroll-padding-top` 72px). Approved palette: Ebony `#191612`, Dark Walnut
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
  **Photo corners:** `.mount::after` border-image (slice 128). **Leather:** `--img-leather` (a
  seamless tile) repeated at `--leather-size` (960px) with a dark overlay (ivory stays above 11:1).
  Leather and walnut tiles are made by `seamless_textures()` in `tools/optimize_images.py`: the
  supplied texture crossfaded near its edges with a half-offset copy of itself (no generated grain).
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
                           experience (+ leadership, memberships), distinctions, projects
                           (+ categories; feeds Home, Projects and case studies), media
                           (screenshots, slides and videos) and photos (resolve cleared
                           derivatives via published.json), albums
                           (photo captions/alt), cabinet (Beyond the Desk), curiosities (pastimes)
src/components/layout/     FolioLayout, Masthead, OrnamentalNav, Colophon
src/components/ornament/   Ornaments (Cornice, Corners, MountedPhoto), Marginalia (every supplied
                           piece of artwork: dragon, rabbit, fox, flowers, roses, fern, seal,
                           ribbon, clip, lace, manuscript), Ambience (dust, light, the switch)
src/components/content/    PortraitFrame, Headings (ChapterHead, SectionHeader), Ledger,
                           Entries (WorkEntry, AwardEntry, ChapterLink), Text (ExternalLink, DateRange)
src/components/media/      Album (PhotoAlbum, AlbumSet), ImageViewer (the shared <dialog>),
                           VideoMount, Carousel
src/components/projects/   Works (ProjectMount: the media chooser, ScreenshotMount, Materials,
                           ProjectLinks), Catalogue
src/components/library/    Bookshelf, BookCover
src/lib/                   site (base path helpers), ambience (preference and dust settings),
                           ui (cx, largestFile)
src/pages/                 Home, About, Experience, Projects, CaseStudy, Beyond, Library, Contact,
                           NotFound
src/styles/                tokens · base (incl. accessibility utilities) · ornament (artwork and
                           materials) · layout · components (headings, buttons, ledger, notes) ·
                           media (mounts, albums, video, carousel, viewer) · home · about ·
                           experience · works · cabinet · albums (album placements) · library
                           (+ generated library-books) · correspondence · not-found · ambience
                           (index.css imports all, in that order, and explains it)
src/assets/fonts/          woff2 + OFL licences
src/assets/img/<group>/    metadata-free derivatives (banners, drolleries, botanicals, ornaments,
                           textures, portraits, photos, projects, covers, videos)
public/                    published verbatim: résumé PDF, favicons, ambient-init.js, archive.html
                           (redirect from the previous site's archive page)
masters/                   supplied originals (git-ignored, never published)
tools/optimize_images.py   regenerates derivatives, favicons and video web copies from masters/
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
- NCAE photographs (29 November 2026): both are local previews (`ncae-precomp`, `ncae-postcomp`,
  the latter with the projected chat covered). Before approval: teammates' consent, a photographer
  credit, NCAE's rules on sharing competition photographs (none found in its public rules, which
  only forbid publishing challenge write-ups before release), and confirmation from the teammate
  who wrote the whiteboard passwords that they are not used anywhere else. The original stays
  blocked by fingerprint (`scripts/prerender.js` fails the build if it reaches `dist/`); it is
  still public on the live site and in `main`'s history, which need Ericka's decision.
- `public/resume_ericka.pdf` is outdated and contains a phone number: replace with the approved
  public-safe résumé, then set `resume.publicSafe` in `src/data/links.js`. (The navigation, the
  homepage and the colophon still link the current file.)
- Public email address: none until Ericka approves one (`profile.email`).
- Book covers ("book-covers", Open Library) are `preview`: confirm the artwork rights first.
- Uvie video ("uvie-demo") and Outfit Darling slides ("outfit-darling-*") are `preview`: Ericka to
  confirm the email redaction, the trimmed opening, the "Nashville" profile location, teammates'
  consent and rights.
- The 24 November 2026 photographs are `preview`: approval, redactions, other
  people's consent, organisational permissions and credits (see `photoChecklist`). Devpost text for both case studies is still to be supplied (the site refused automated
  reading).
- Every photograph and public image is still `preview` in `scripts/approved-assets.json`: a
  release build (`PUBLISH_MODE=release`) fails until Ericka approves them and confirms rights.
- Artwork licences (CREDITS.md), photography permissions, public contact details and final
  accessibility testing.
- **Branch contents (29 November 2026):** the release guard only checks `dist/`. Every preview
  derivative is tracked in git on this branch (55 photograph copies, the Uvie video, 12 slide
  copies, the portrait, 145 book covers, about 22 MB), and the history also holds the untrimmed
  Uvie video (`1db22ed`: email redacted, phone home screen visible) and the original NCAE
  photograph (`8d66858`, until `956ecab` replaced it). Pushing `react-revamp` anywhere public
  publishes all of it. Decide on a clean deployment branch or build-only deployment first; never
  rewrite history without Ericka's word.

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
`python tools/optimize_images.py` (needs Pillow, and imageio-ffmpeg for videos, in a venv).

### Publishing a photograph, screenshot or video

1. Put the original in `masters/photos/<album>/` or `masters/projects/` (git-ignored; back it up).
   It is private: re-running the image script lists it as "private" and makes nothing from it.
2. Review it at full size: screens, whiteboards, papers, badges, other people, location data.
3. Add an entry to `scripts/approved-assets.json` under `assets`, keyed by a short id:
   `{ "kind": "photo" | "screenshot" | "video", "album": "<album>" (photos), "source": "masters/…",
   "status": "approved", "approved": "<date>", "rights": "own-work" | "confirmed" | "to-confirm",
   "notes": "…" }`. Only Ericka decides `approved`; use `preview` for local review.
4. Run `python tools/optimize_images.py`. It deletes every previous photo/screenshot derivative,
   then writes clean WebP copies (no metadata) for publishable entries only and records them in
   `src/assets/img/published.json`. A video becomes one fast-start MP4 without metadata in
   `src/assets/img/videos/<id>.mp4`: the streams are copied untouched, or, when the entry lists
   `redact` patches (`{ "frames": [first, last], "box": [x, y, w, h] }`, 0-based frames, painted in
   `redactColor`), re-encoded (H.264 CRF 20, a keyframe every 10 s, AAC copied). It is re-made only
   when the source, the patches or `VIDEO_RECIPE` change.
5. Describe it: a photo in `src/data/albums.js` (`photoDetails[id]`: album, title, alt, optional
   date, location, credit, caption); a screenshot in its project's `screenshots` in
   `projects.js` (`file: id`, title, alt, caption, materials; several make a carousel); a video as
   the project's `video` (`file: id`, title, silent, caption, description). Nothing shows without
   alt text (a title for a video).
6. `npm run build`. The build fails if any image or video in `dist/` is not design artwork, a recorded
   derivative of a cleared asset, or a cleared `public/` file; if a derivative was placed or
   changed by hand; or if a blocked file (the original NCAE photo, the unredacted Uvie video) appears.
   `PUBLISH_MODE=release` (PowerShell: `$env:PUBLISH_MODE='release'; npm.cmd run build`) also
   rejects `preview` assets and unconfirmed rights: use it before any deployment.

To withdraw an image: set its status to `private` (or remove the entry) and re-run step 4.
