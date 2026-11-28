/*
 * The Personal Library: Ericka's books, imported from her private Goodreads
 * export by tools/import_library.py into library.json. Only the fields
 * switched on in scripts/library-config.json are there (no reviews, notes,
 * personal shelves, dates or ratings unless approved).
 *
 * Cover artwork comes from Open Library and is published only while the
 * "book-covers" collection is cleared in scripts/approved-assets.json (the
 * web copies are then made by tools/optimize_images.py). A book without a
 * cleared cover gets a typographic cover instead.
 */
import library from './library.json';
import register from '../assets/img/published.json';

const files = import.meta.glob('../assets/img/covers/*.webp', { eager: true, import: 'default' });

function coverFor(book) {
  if (!book.cover) return null;
  const copies = Object.entries(register)
    .filter(([path, entry]) => entry.kind === 'cover' && path.startsWith(`covers/${book.cover.file}-`) && files[`../assets/img/${path}`])
    .map(([path, entry]) => ({ file: files[`../assets/img/${path}`], width: entry.width, height: entry.height }))
    .sort((a, b) => a.width - b.width);
  if (copies.length === 0) return null;
  const largest = copies[copies.length - 1];
  return {
    files: copies.map((copy) => [copy.file, copy.width]),
    width: largest.width,
    height: largest.height,
    source: book.cover.source,   // "edition" (her edition's cover) or "work" (edition may differ)
    openLibrary: book.cover.openLibrary,
  };
}

export const books = library.books.map((book) => ({ ...book, coverImage: coverFor(book) }));

/** Genres present in the library, with how many books each holds. */
export const genres = Object.entries(
  books.reduce((counts, book) => {
    for (const genre of book.genres ?? []) counts[genre] = (counts[genre] ?? 0) + 1;
    return counts;
  }, {}),
)
  .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  .map(([name, count]) => ({ name, count }));

export const readingNow = books.filter((book) => book.status === 'reading');
export const favourites = (library.favourites ?? []).map((id) => books.find((book) => book.id === id)).filter(Boolean);
export const journal = library.journal ?? [];

/** The reading ledger: figures calculated from the imported books only. */
const finished = books.filter((book) => book.status === 'read');
const withPages = finished.filter((book) => book.pages);
const withYear = finished.filter((book) => book.year);
export const ledger = {
  read: finished.length,
  reading: readingNow.length,
  pages: withPages.reduce((sum, book) => sum + book.pages, 0),
  authors: new Set(finished.map((book) => book.author)).size,
  longest: withPages.reduce((a, b) => (b.pages > (a?.pages ?? 0) ? b : a), null),
  oldest: withYear.reduce((a, b) => (b.year < (a?.year ?? Infinity) ? b : a), null),
};

export const statusLabel = (book) => (book.status === 'reading' ? 'Currently reading' : 'Read');
