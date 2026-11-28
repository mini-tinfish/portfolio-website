import { Link } from 'react-router';
import { notFoundPage } from '../data/pages.js';

/** Served by GitHub Pages as 404.html for any unknown address. */
export default function NotFound() {
  return (
    <div className="chapter chapter--missing">
      <header className="chapter-head">
        <h1 className="chapter-head__title">{notFoundPage.chapter}</h1>
      </header>
      <div className="chapter__body">
        <p>This page could not be found. It may have moved, or the address may be mistyped.</p>
        <p>
          <Link className="link-arrow" to="/">
            Return to the Study <span className="link-arrow__mark" aria-hidden="true">→</span>
          </Link>
        </p>
      </div>
    </div>
  );
}
