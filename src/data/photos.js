/*
 * Photographs used on the pages, as metadata-free derivatives made by
 * tools/optimize_images.py. Titles, dates, captions and alt text come from
 * the gallery entries in curiosities.js (the previous site's wording).
 * Note: ncae2026_postComp.jpg is deliberately not used (a whiteboard in it
 * shows credentials).
 */
import { gallery } from './curiosities.js';
import windEnsemble600 from '../assets/img/photos/wind-ensemble-600.webp';
import windEnsemble1000 from '../assets/img/photos/wind-ensemble-1000.webp';
import gwcBoard600 from '../assets/img/photos/gwc-board-600.webp';
import gwcBoard1000 from '../assets/img/photos/gwc-board-1000.webp';

const entry = (id) => gallery.find((photo) => photo.id === id);

export const photos = {
  'wind-ensemble': {
    ...entry('wind-ensemble'),
    files: [[windEnsemble600, 600], [windEnsemble1000, 1000]],
    width: 600,
    height: 800,
    shape: 'portrait',
  },
  'gwc-board': {
    ...entry('gwc-board'),
    files: [[gwcBoard600, 600], [gwcBoard1000, 1000]],
    width: 600,
    height: 400,
    shape: 'landscape',
  },
};
