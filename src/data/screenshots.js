/*
 * Project screenshots, made by tools/optimize_images.py from masters/projects/
 * into src/assets/img/projects/ (metadata-free WebP, aspect ratio kept) with
 * their sizes in screenshots.json.
 *
 * A project lists the screenshots it expects in src/data/projects.js:
 *   screenshots: [{ file: 'uvie', alt: '…', caption: '…' }]
 * A screenshot is shown only when its derivative exists AND its alt text has
 * been written; until then the page shows a plain placeholder.
 */
import manifest from '../assets/img/projects/screenshots.json';

const files = import.meta.glob('../assets/img/projects/*.webp', { eager: true, import: 'default' });

/** The screenshots of a project that are ready to show, with their files and size. */
export function screenshotsFor(project) {
  return (project.screenshots ?? []).flatMap((shot) => {
    const entry = manifest[shot.file];
    if (!entry || !shot.alt) return [];
    const sources = entry.widths
      .map((width) => [files[`../assets/img/projects/${shot.file}-${width}.webp`], width])
      .filter(([file]) => file);
    if (sources.length === 0) return [];
    return [{ ...shot, files: sources, width: entry.width, height: entry.height }];
  });
}
