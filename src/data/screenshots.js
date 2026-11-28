/*
 * Project screenshots: web copies made by tools/optimize_images.py only for
 * screenshots cleared in scripts/approved-assets.json (kind "screenshot";
 * the id is the name used below), listed in src/assets/img/published.json.
 *
 * A project names the screenshots it expects in src/data/projects.js:
 *   screenshots: [{ file: 'uvie', alt: '…', caption: '…' }]
 * A screenshot is shown only when it is cleared AND its alt text is written;
 * until then the page shows a plain placeholder. Alt text alone never
 * publishes anything.
 */
import register from '../assets/img/published.json';

const files = import.meta.glob('../assets/img/projects/*.webp', { eager: true, import: 'default' });

/** The screenshots of a project that are ready to show, with their files and size. */
export function screenshotsFor(project) {
  return (project.screenshots ?? []).flatMap((shot) => {
    if (!shot.alt) return [];
    const copies = Object.entries(register)
      .filter(([path, entry]) => entry.asset === shot.file && entry.kind === 'screenshot' && files[`../assets/img/${path}`])
      .map(([path, entry]) => [files[`../assets/img/${path}`], entry.width, entry.height])
      .sort((a, b) => a[1] - b[1]);
    if (copies.length === 0) return [];
    const [, width, height] = copies[copies.length - 1];
    return [{ ...shot, files: copies.map(([file, w]) => [file, w]), width, height }];
  });
}
