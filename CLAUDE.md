# Portfolio Website — "The Study"

Personal portfolio of Ericka Mae Tyndall (alias **mini tinfish**), an Information Technology
student pursuing cybersecurity. Hosted on GitHub Pages at
https://mini-tinfish.github.io/portfolio-website/ (repo `mini-tinfish/portfolio-website`).

## Workflow constraints (always apply)

- Work only on the `portfolio-revamp` branch. **Never** modify `main`, push, merge, or publish
  without Ericka's explicit approval.
- Work in approved phases. Make one local commit per phase, then stop for review. Do not start
  the next phase until it is approved.
- Show any installation commands before running them. Use isolated environments (e.g. a venv)
  for local tools such as Pillow; nothing tooling-related is shipped with the site.
- Never delete or overwrite supplied master assets. Write optimised derivatives alongside them.
- Supplied masters contain Canva metadata (user/document IDs, team name). They are listed in
  `.gitignore` and must never be committed; only the metadata-free derivatives are tracked.
- Do not download decorative artwork or stock imagery without discussing it with Ericka first.
- Keep the legacy `images/` directory and `legacy.html` (the previous site) until the content
  migration phase has moved everything across.

## Content rules

- **Never invent** experience, credentials, dates, project descriptions, outcomes, technical
  contributions, links, screenshots, certifications or asset sources/licences. When something is
  missing, show a visible `.draft-note` placeholder and list it for Ericka to supply.
- Never expose confidential workplace information: no internal GRC data, findings, employee
  information, internal system names or workplace screenshots.
- Present the MS in Information Security Management only as an **intended** future degree.
- Preserve existing professional content that has not yet been reviewed. Keep the mini tinfish
  origin story and the hobby details.
- Email: use a working `mailto:` only after Ericka confirms the public address.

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

## Aesthetic direction (revised after Phase 1 review)

Discovering a beautifully made antique book inside an old English manor: an atmospheric study,
an antique literary folio, medieval scripture and historical typography, Gothic and medieval
fantasy, Victorian/Edwardian decorative arts, dark transatlantic interiors, and a personal
cabinet of curiosities. Push the artistic direction; do not be conservative because this is a
tech portfolio. Professional content still has to stay clear and readable.

- Each major section has its own visual identity: hero = title page and panelled wall with a
  Gothic alcove; Chronicle = leather-topped desk with a cloth ledger; Selected Works = plates
  on a green tracery gallery wall. Vary dividers too: carved frieze cornice, bookshelf band,
  slim cornice.
- Use the full-width frieze (repeated `ornament-rule` tile), tooled book-cover frames
  (`frame-tooled.svg` border-image), tracery wallpaper, roundel numerals, illuminated initials,
  swashes and fleurons. CSS-generated or original SVG ornament is preferred to new raster art.
- The dragon is playful marginalia guarding the ledger.

- **Exclusively dark mode.** Darkness comes from warm colours, not pure black.
- Asymmetric editorial layouts; visually distinct sections (no repeated card-grid template);
  layered backgrounds; subtle textures; ornate frames; decorative elements may occasionally
  break out of their containers; restrained, purposeful animation.
- **Avoid:** SaaS or dashboard layouts, KPI cards, rounded cards, neon, terminal styling,
  glassmorphism, excessive animation, literal fantasy role-play, scattered stickers, and ornament
  that competes with content.
- Navigation labels stay plain (About, Experience, Projects, Beyond the Desk, Contact, plus a
  Résumé button). Chapter titles may be literary: The Study, Behind the Folio, Professional
  Chronicle, Selected Works, Distinctions, Beyond the Desk, Correspondence.

## Design system

- Tokens live in `assets/css/tokens.css`. Approved palette: Ebony `#191612`, Dark Walnut
  `#2C211B`, English Forest `#303C30`, Oxblood `#632F36`, Antique Brass `#B89B65`, Aged Parchment
  `#E4D8BF`, Weathered Linen `#B7AA96`, plus the derived shades defined there.
- Contrast rules: oxblood is never used for text. Brass on forest or oxblood is for large text
  (24px+) only. Small labels on forest use linen.
- Type (all self-hosted in `assets/fonts/`, SIL OFL):
  - **UnifrakturMaguntia**: blackletter for the hero name, major chapter titles and "Ex Libris".
    Whole words only, at display sizes. Never for single initials or numerals (lone fraktur
    capitals are ambiguous: S looks like G, I like J).
  - **IM Fell English** (roman + italic): headings, titles, title-page lines, illuminated initials.
  - **IM Fell English SC**: navigation, labels, buttons, chapter numerals. Light tracking only.
  - **Pinyon Script**: calligraphic accents (the alias, marginal notes). Never professional facts.
  - **EB Garamond**: all body text and professional detail.
  - Rejected: MedievalSharp (reads as fantasy game, not historical book); Cormorant and Cinzel
    were retired after the Phase 1 review.
- Gilt text (`.gilt`) must be applied to the element that directly contains the text, not a
  parent of block-level spans. Never put entrance animations on essential text such as the name.

## Architecture

```
index.html              homepage (continuous scroll; anchor navigation)
archive.html            project catalogue (to be rebuilt in its own phase)
404.html                (later phase)
legacy.html             previous site, kept for reference until content migration
resume_ericka.pdf       kept at root so existing links keep working
favicon.ico, apple-touch-icon.png   generated from the emblem
assets/css/             tokens · base · layout · components · home (+ archive, print later)
assets/js/site.js       progressive enhancement only (mobile menu, current-section marker)
assets/fonts/           self-hosted woff2 + OFL licences
assets/img/<group>/     masters (supplied, git-ignored) + optimised derivatives <name>-<width>.webp
assets/img/ornaments/*.svg, patterns/*.svg   original ornaments drawn for this site (CSS masks /
                        border-image): corner flourish, tooled frame, fleuron, swash, arch,
                        bookshelf, quatrefoil tracery
tools/optimize_images.py  regenerates derivatives and favicons from the masters
images/                 legacy photos (to be migrated and optimised)
```

## Technical requirements

- Plain HTML, CSS and JavaScript. No frameworks, no build step, no third-party requests.
- **Relative paths only** (the site lives under `/portfolio-website/` on GitHub Pages).
- Semantic HTML, a single `<h1>`, correct heading order, skip link, visible `:focus-visible`
  rings, touch targets of 44px or more, WCAG 2.2 AA contrast.
- All essential content and navigation must work without JavaScript.
- Decorative images use `alt=""` or `aria-hidden="true"`.
- Honour `prefers-reduced-motion`.
- Content-Security-Policy meta allows only `'self'` (+ `data:` images), so use no inline
  scripts or `style=""` attributes.
- Optimise images (WebP derivatives, explicit width/height, lazy-load below the fold, metadata
  stripped).

## Local preview

```
python -m http.server 8000
```
Then open http://localhost:8000/. To regenerate images after replacing a master:
`python tools/optimize_images.py` (needs Pillow).
