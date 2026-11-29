# The Study

The portfolio of Ericka Mae Tyndall, an Information Technology student pursuing
cybersecurity: an antique scrapbook and commonplace book of her work, experience and
interests, built with React and Vite and pre-rendered to static pages for GitHub Pages.

Every page is real HTML that works without JavaScript; scripts add the photo viewers, the
project carousel, the library's bookshelf and a switchable ambient atmosphere. The site uses a
strict Content Security Policy (`'self'` only) and no tracking, backend or UI framework.

## Running it

```
npm install
npm run dev       # http://localhost:5173/portfolio-website/  (live reload)
npm run build     # dist/: client build, then every page pre-rendered and checked
npm run preview   # http://localhost:4173/portfolio-website/  (serves dist/ as published)
```

On Windows PowerShell use `npm.cmd`. A release build (`PUBLISH_MODE=release`) refuses any image
or video not yet approved for publication.

## Where things are

- `src/data/`: all content, one file per subject.
- `src/pages/`, `src/components/`: pages and components (layout, content, media, projects,
  library, ornament).
- `src/styles/`: hand-written CSS in a fixed order (`index.css` explains it).
- `src/assets/`: self-hosted fonts and metadata-free image derivatives.
- `scripts/`: the pre-renderer and the publication manifests.
- `tools/`: the image, redaction and library-import scripts (Python, run locally).

More detail:
- [docs/architecture.md](docs/architecture.md): how pages are built, the directory map, the
  stylesheet order.
- [docs/media-pipeline.md](docs/media-pipeline.md): how photographs, screenshots and video are
  reviewed, redacted and published.
- [docs/deployment.md](docs/deployment.md): what must happen before anything goes live.
- [docs/future-integrations.md](docs/future-integrations.md): ideas deliberately not built.
- [CREDITS.md](CREDITS.md): typefaces, artwork, photographs and book covers, with their
  licences.

## Licence and credits

The typefaces are under the SIL Open Font License (licences beside the fonts in
`src/assets/fonts/`). Artwork, photographs and book covers belong to their owners as recorded in
`CREDITS.md`; they are not covered by any licence for this code.
