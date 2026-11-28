/**
 * A book's front cover: the published Open Library artwork when it is cleared,
 * otherwise a typographic cover (title and author set on a plain cloth
 * binding in the book's own colours), so a missing or failed image never
 * leaves a gap.
 */
import { useState } from 'react';

export function BookCover({ book, sizes = '180px', large = false }) {
  const [failed, setFailed] = useState(false);
  const cover = book.coverImage;
  if (cover && !failed) {
    return (
      <img
        className="book-cover"
        src={cover.files[0][0]}
        srcSet={cover.files.map(([file, w]) => `${file} ${w}w`).join(', ')}
        sizes={sizes}
        width={cover.width}
        height={cover.height}
        alt={large ? `Cover of ${book.title}` : ''}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
      />
    );
  }
  return (
    <span className={`book-cover book-cover--type${large ? ' book-cover--large' : ''}`} role={large ? 'img' : undefined} aria-label={large ? `${book.title}, by ${book.author} (no cover image)` : undefined}>
      <span className="book-cover__title">{book.title}</span>
      <span className="book-cover__rule" />
      <span className="book-cover__author">{book.author}</span>
    </span>
  );
}
