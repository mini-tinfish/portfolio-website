/*
 * Project media: screenshots, presentation slides and demonstration videos.
 *
 * Web copies are made by tools/optimize_images.py only for assets cleared in
 * scripts/approved-assets.json (kind "screenshot" or "video"; the id is the
 * name used below) and are listed in src/assets/img/published.json.
 *
 * A project names the media it expects in src/data/projects.js:
 *   screenshots: [{ file: 'id', title?, alt: '…', caption?, materials? }]
 *   video:       { file: 'id', title, caption?, description?: ['…'] }
 *
 * Something is shown only when it is cleared AND described (alt text for an
 * image, a title for a video); alt text alone never publishes anything.
 * mediaFor() chooses the presentation from what is ready: a video, a
 * carousel of several images, a single image, or a plain placeholder (the
 * placeholder only in development and preview builds: see vite.config.js).
 */
import register from '../assets/img/published.json';

const images = import.meta.glob('../assets/img/projects/*.webp', { eager: true, import: 'default' });
const videos = import.meta.glob('../assets/img/videos/*.mp4', { eager: true, query: '?url', import: 'default' });

/* global __SHOW_PLACEHOLDERS__ */
/** False in release builds: a project without cleared media then shows no board at all. */
export const showPlaceholders = typeof __SHOW_PLACEHOLDERS__ === 'undefined' ? true : __SHOW_PLACEHOLDERS__;

/** True when a project has something to show in its mount (media, or a placeholder board). */
export const hasMount = (project) => showPlaceholders || mediaFor(project).type !== 'none';

/** The screenshots of a project that are ready to show, with their files and size. */
export function screenshotsFor(project) {
  return (project.screenshots ?? []).flatMap((shot) => {
    if (!shot.alt) return [];
    const copies = Object.entries(register)
      .filter(([path, entry]) => entry.asset === shot.file && entry.kind === 'screenshot' && images[`../assets/img/${path}`])
      .map(([path, entry]) => [images[`../assets/img/${path}`], entry.width, entry.height])
      .sort((a, b) => a[1] - b[1]);
    if (copies.length === 0) return [];
    const [, width, height] = copies[copies.length - 1];
    return [{ ...shot, files: copies.map(([file, w]) => [file, w]), width, height }];
  });
}

/** The project's demonstration video, if it is cleared and described. */
export function videoFor(project) {
  const video = project.video;
  if (!video?.title) return null;
  const found = Object.entries(register).find(
    ([path, entry]) => entry.asset === video.file && entry.kind === 'video' && videos[`../assets/img/${path}`],
  );
  if (!found) return null;
  const [path, entry] = found;
  return { ...video, src: videos[`../assets/img/${path}`], width: entry.width, height: entry.height, duration: entry.duration, bytes: entry.bytes };
}

/**
 * What to show as a project's principal media:
 *   { type: 'video', video }      a native video in a mount
 *   { type: 'carousel', shots }   several images, browsed one at a time
 *   { type: 'image', shot }       one image
 *   { type: 'none' }              the placeholder board
 */
export function mediaFor(project) {
  const video = videoFor(project);
  if (video) return { type: 'video', video };
  const shots = screenshotsFor(project);
  if (shots.length > 1) return { type: 'carousel', shots };
  if (shots.length === 1) return { type: 'image', shot: shots[0] };
  return { type: 'none' };
}

/** "2 min 57 s" */
export const formatDuration = (seconds) => {
  const whole = Math.round(seconds);
  const minutes = Math.floor(whole / 60);
  return [minutes && `${minutes} min`, whole % 60 && `${whole % 60} s`].filter(Boolean).join(' ');
};
