/*
 * Photographs ready to show: the web copies that tools/optimize_images.py
 * made for assets cleared in scripts/approved-assets.json (listed with their
 * sizes in src/assets/img/published.json), joined with their captions and
 * alt text from albums.js. A photograph without both is simply not shown.
 */
import register from '../assets/img/published.json';
import { albums, photoDetails } from './albums.js';

const files = import.meta.glob('../assets/img/photos/**/*.webp', { eager: true, import: 'default' });

function resolve(id) {
  const details = photoDetails[id];
  if (!details?.alt) return null;
  const copies = Object.entries(register)
    .filter(([path, entry]) => entry.asset === id && entry.kind === 'photo' && files[`../assets/img/${path}`])
    .map(([path, entry]) => ({ file: files[`../assets/img/${path}`], ...entry }))
    .sort((a, b) => a.width - b.width);
  if (copies.length === 0) return null;
  const { width, height } = copies[0];
  return {
    id,
    ...details,
    files: copies.map((copy) => [copy.file, copy.width]),
    width,
    height,
    shape: height > width * 1.05 ? 'portrait' : 'landscape',
  };
}

/** Every photograph that can be shown, by id. */
export const photos = Object.fromEntries(
  Object.keys(photoDetails)
    .map((id) => [id, resolve(id)])
    .filter(([, photo]) => photo),
);

/** The photographs of one album, in the order of photoDetails. */
export const albumPhotos = (albumId) => Object.values(photos).filter((photo) => photo.album === albumId);

export { albums };
export { albumById } from './albums.js';
