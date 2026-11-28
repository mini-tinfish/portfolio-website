# Credits and licences

Every visual asset, typeface and software dependency used on this site, with its source and
licence. Entries marked **⚠ To confirm** must be resolved before the site is published.

## Typefaces (self-hosted, `src/assets/fonts/`)

| Typeface | Copyright | Licence |
|---|---|---|
| IM Fell English & IM Fell English SC | © 2010 Igino Marini | SIL Open Font License 1.1 (`OFL-imfellenglish.txt`, `OFL-imfellenglishsc.txt`) |
| EB Garamond | © 2017 The EB Garamond Project Authors | SIL Open Font License 1.1 (`OFL-ebgaramond.txt`) |
| UnifrakturMaguntia | © 2010 j. 'mach' wust; © 2009 Peter Wiegel | SIL Open Font License 1.1 (`OFL-unifrakturmaguntia.txt`) |
| Pinyon Script | © 2024 The Pinyon Project Authors | SIL Open Font License 1.1 (`OFL-pinyonscript.txt`) |

The font files are the Latin subsets served by Google Fonts, downloaded in November 2026.

## Original ornaments (made for this site)

These were drawn or generated specifically for this site and carry no third-party rights
(`src/assets/img/`): `ornaments/corner-flourish.svg`, `frame-tooled.svg`, `fleuron.svg`,
`swash.svg`, `arch.svg`, `bookshelf.svg`, `lancet.svg`, `lancet-tracery.svg`, `rosette.svg`,
and `patterns/quatrefoil.svg`.

## Supplied images

The master files are kept locally in `masters/` and are **not committed** (see `.gitignore`),
because they contain Canva export metadata. The site uses metadata-free derivatives in
`src/assets/img/`, produced by `tools/optimize_images.py`; they share the licence of their master.

| Master (`masters/…`) | Description | Source | Licence / rights |
|---|---|---|---|
| `portraits/hero-portrait.jpg` | Portrait of Ericka Mae Tyndall | Supplied by Ericka; exported from Canva | Ericka's own portrait. **⚠ To confirm:** photographer credit, if any. |
| `brand/emblem-tinfish.png` | Green medieval-style fish (personal emblem; also the favicons) | Supplied by Ericka; exported from Canva | **⚠ To confirm.** Appears to derive from a medieval manuscript illustration; original source and licence unknown. Canva's licence restricts stock elements in logos/trademarks, so confirm this is public domain or your own work before using it as a brand mark. |
| `ornaments/frame-gilt.png` | Carved oval frame with bows, transparent centre | Supplied by Ericka; exported from Canva | **⚠ To confirm.** Original source and licence unknown (looks like a photographed product cut-out). |
| `ornaments/ornament-rule.png` | Engraved foliate scroll divider (the frieze tiles) | Supplied by Ericka; exported from Canva | **⚠ To confirm.** Original source and licence unknown (style suggests a historical engraving). |
| `ornaments/ornament-corner.png` | Vine corner with bellflowers, black line art (`ornament-corner-mask.webp`) | Supplied by Ericka, November 2026; exported from Canva | **⚠ To confirm.** Original source and licence unknown. |
| `textures/texture-walnut.jpg` | Dark walnut wood-grain texture | Supplied by Ericka; exported from Canva | **⚠ To confirm.** Source and licence unknown. |
| `textures/texture-botanical.jpg` | Dark botanical wallpaper: olive acanthus scrolls, flower heads and small birds (`texture-botanical-tile-722.webp`, one seamless repeat) | Supplied by Ericka, November 2026; exported from Canva | **⚠ To confirm.** Source and licence unknown. |
| `vignettes/vignette-medieval.png` | Winged dragon (medieval drollery) | Supplied by Ericka; exported from Canva | **⚠ To confirm.** Appears to derive from a medieval manuscript illustration; original source and licence unknown. |

The photographs in `public/images/` come from the previous site and will be reviewed and
optimised in the Beyond the Desk phase.

## Software

Built with [React](https://react.dev/) and React DOM (MIT), [React Router](https://reactrouter.com/)
(MIT) and [Vite](https://vite.dev/) with `@vitejs/plugin-react` (MIT). Exact versions are pinned
in `package-lock.json`. Only React, React DOM and React Router are shipped to visitors.
