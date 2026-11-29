import { Link } from 'react-router';
import { books, favourites, journal, ledger, readingNow, statusLabel } from '../data/library.js';
import { SectionHeader } from '../components/content/Headings.jsx';
import { ChapterLink } from '../components/content/Entries.jsx';
import Bookshelf from '../components/library/Bookshelf.jsx';
import { BookCover } from '../components/library/BookCover.jsx';
import { Marginalia } from '../components/ornament/Marginalia.jsx';
import { Ambience } from '../components/ornament/Ambience.jsx';

const number = (n) => n.toLocaleString('en-US');

/**
 * The Personal Library (/beyond/library/), opened from the Literary Corner.
 *
 *   opening      breadcrumb, title (h1), a handwritten welcome and a short
 *                introduction; lamplight and dust in the room          (leather)
 *   bookcase     genre labels and search, then the walnut bookcase with the
 *                interactive shelf (see Bookshelf)
 *   reading      On the Reading Table (books in progress) beside the
 *                Reading Ledger (figures from the imported data)     (cloth board)
 *   favourites,  shown only once Ericka approves them
 *   journal
 *   catalogue    every book as a plain ledger list: the whole library without
 *                JavaScript, and for anyone who prefers to read a list (the
 *                long "Read" list folds away in a native <details>)
 */
export default function Library() {
  const read = books.filter((book) => book.status === 'read');

  return (
    <div className="library-page surface-leather surface-leather--deep ambient-host">
      <Ambience dust="library" light="lamp" />
      <div className="library-opening">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <ol role="list">
            <li><Link to="/beyond/">Cabinet of Curiosities</Link></li>
            <li><Link to="/beyond/#reading">The Literary Corner</Link></li>
            <li aria-current="page">The Personal Library</li>
          </ol>
        </nav>
        <header className="chapter-head">
          <p className="chapter-head__kicker">Chapter IV · Beyond the Desk</p>
          <h1 className="chapter-head__title">The Personal Library</h1>
        </header>
        <p className="library-opening__welcome handwritten">Welcome to my library.</p>
        <p className="library-opening__intro">
          The books I’ve read and the ones I’m reading now, brought over from my Goodreads library. Browse the shelf, take a book
          down for a closer look, or search by title, author or genre.
        </p>
      </div>

      <section className="library-section" aria-labelledby="shelf-title">
        <h2 className="visually-hidden" id="shelf-title">The bookshelf</h2>
        <Bookshelf />
      </section>

      <div className="library-desk surface-cloth">
        {readingNow.length > 0 && (
          <section className="reading-table" aria-labelledby="reading-now-title">
            <SectionHeader id="reading-now-title" title="On the Reading Table" />
            <ul className="reading-table__books" role="list">
              {readingNow.map((book) => (
                <li key={book.id}>
                  <span className="reading-table__cover" data-book={book.id}>
                    <BookCover book={book} sizes="96px" />
                  </span>
                  <span className="reading-table__title">{book.title}</span>
                  <span className="reading-table__author">{book.author}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="reading-ledger" aria-labelledby="ledger-title">
          <Marginalia art="ribbon" className="reading-ledger__ribbon drollery--breeze" />
          <div className="reading-ledger__sheet paper-sheet">
            <h2 className="reading-ledger__title" id="ledger-title">The Reading Ledger</h2>
            <dl className="reading-ledger__figures">
              <div><dt>Books read</dt><dd>{number(ledger.read)}</dd></div>
              <div><dt>Pages read</dt><dd>{number(ledger.pages)}</dd></div>
              <div><dt>Authors</dt><dd>{number(ledger.authors)}</dd></div>
              <div><dt>In progress</dt><dd>{number(ledger.reading)}</dd></div>
            </dl>
            <ul className="reading-ledger__notes" role="list">
              {ledger.longest && <li>Longest book read: <cite>{ledger.longest.title}</cite>, {number(ledger.longest.pages)} pages.</li>}
              {ledger.oldest && <li>Oldest work read: <cite>{ledger.oldest.title}</cite>, first published {ledger.oldest.year}.</li>}
            </ul>
            <p className="reading-ledger__source">Calculated from the books on the shelf (page counts are for the editions listed on Goodreads).</p>
          </div>
        </section>
      </div>

      {favourites.length > 0 && (
        <section className="library-section" aria-labelledby="favourites-title">
          <SectionHeader id="favourites-title" title="Favourite Volumes" />
          <ul className="catalogue-ledger" role="list">
            {favourites.map((book) => (
              <li key={book.id}><cite>{book.title}</cite> · {book.author}</li>
            ))}
          </ul>
        </section>
      )}

      {journal.length > 0 && (
        <section className="library-section" aria-labelledby="journal-title">
          <SectionHeader id="journal-title" title="Reading Journal" />
          {journal.map((entry) => (
            <article className="journal-entry paper-sheet" key={entry.id}>
              <h3>{entry.title}</h3>
              <p>{entry.text}</p>
            </article>
          ))}
        </section>
      )}

      <section className="library-section library-catalogue" aria-labelledby="catalogue-title">
        <SectionHeader id="catalogue-title" title="The Catalogue" />
        <p className="library-catalogue__intro">Every volume on the shelf, by author.</p>
        <div className="library-catalogue__sheet paper-sheet">
          {[['Currently reading', readingNow], ['Read', read]].map(([label, list]) => {
            const entries = (
              <ul className="catalogue-ledger" role="list">
                {list.map((book) => (
                  <li key={book.id}>
                    <cite>{book.title}</cite>
                    <span className="catalogue-ledger__meta"> · {book.author}{book.year && `, ${book.year}`}</span>
                    <span className="visually-hidden"> ({statusLabel(book)})</span>
                  </li>
                ))}
              </ul>
            );
            const heading = (
              <h3 className="library-catalogue__heading">{label} <span className="library-catalogue__count">{list.length}</span></h3>
            );
            // The long list of finished books folds away (a native <details>: no JavaScript needed)
            return label === 'Read' ? (
              <details className="library-catalogue__group library-catalogue__fold" key={label}>
                <summary className="library-catalogue__summary">
                  {heading}
                  <span className="library-catalogue__toggle" aria-hidden="true" />
                </summary>
                {entries}
              </details>
            ) : (
              <div className="library-catalogue__group" key={label}>
                {heading}
                {entries}
              </div>
            );
          })}
        </div>
        <p className="chapter-turn">
          <ChapterLink to="/beyond/">Back to the Cabinet of Curiosities</ChapterLink>
        </p>
      </section>
    </div>
  );
}
