# Deployment

Nothing on this branch is deployed. `main` is the live site at
https://mini-tinfish.github.io/portfolio-website/ and must not change, and no branch may be
pushed, without Ericka's explicit approval.

## Why `react-revamp` must not be pushed to the public repository

The release guard (`PUBLISH_MODE=release`) checks only what is in `dist/`. The branch itself
holds more:

- every preview derivative, tracked in git: photograph copies, the Uvie video, slide copies,
  the portrait and the book covers (about 22 MB);
- in its history, older versions of private material: the untrimmed Uvie video (`1db22ed`;
  the email is redacted but the phone's home screen shows) and the original NCAE closing-ceremony
  photograph (`8d66858`, replaced in `956ecab`; other competitors' names in the projected chat);
- automatic AI co-author trailers on the commits made before 29 November 2026.

Adding a file to `.gitignore` does not remove it from history. Pushing the branch anywhere public
publishes all of it.

## Before any deployment

- Ericka approves each photograph, screenshot, video and cover (`"approved"` in
  `scripts/approved-assets.json`) and confirms rights, people's consent, organisational
  permissions and credits; a release build fails until then.
- NCAE photographs: teammates' consent, a photographer credit, NCAE's rules on sharing
  competition photographs, and confirmation that the whiteboard passwords are not used outside
  the competition. The original closing-ceremony photograph is still public on the live site and
  in `main`'s history: a decision for Ericka.
- `public/resume_ericka.pdf` is outdated and contains a phone number: replace it with the approved
  public-safe résumé, then set `resume.publicSafe` in `src/data/links.js`.
- A public email address only once Ericka approves one (`profile.email`).
- Book covers (Open Library) and the Uvie video and Outfit Darling slides: rights and consent.
- Artwork licences (`CREDITS.md`) and final accessibility testing.
- `PUBLISH_MODE=release` build passes.

## Requirements for a clean deployment

Either of these keeps the private history out of the public repository; neither rewrites
`react-revamp`.

**A. Build-only deployment (recommended).** GitHub Pages serves an artifact built by GitHub
Actions (Pages source: "GitHub Actions"). The repository then needs only the source of the
approved state, so:

1. Start an orphan branch (no shared history) from the approved working tree, containing only
   files cleared for publication: source, data, design artwork, and only the `approved`
   derivatives (re-run the pipeline after approval so preview copies are gone).
2. Exclude `drafts/`, `masters/`, screenshots, `.claude/settings.local.json` and any tool output
   (already in `.gitignore`).
3. Commit it under Ericka's name and GitHub no-reply address, with no AI co-author trailers,
   session links or generated-by signatures.
4. Add a workflow that runs `npm ci` and `PUBLISH_MODE=release npm run build`, then deploys
   `dist/`. The release guard then runs on every deployment.

**B. A committed build.** Publish only the contents of a release `dist/` to the Pages branch,
again as a fresh commit with no shared history.

Either way:

- Merging `react-revamp` into `main` without changing the Pages source would break the live site
  (the React site must be built).
- Pre-rendered pages are real folders (`/about/` and so on), so no single-page-app redirect is
  needed; `dist/404.html` handles unknown addresses.
- The previous site's `archive.html` is replaced by a redirect to the Complete Catalogue; its
  other files were retired (backed up outside the repository).
- What happens to `main`'s history (the original NCAE photograph, the retired branding) is
  Ericka's decision; nothing here rewrites it.
