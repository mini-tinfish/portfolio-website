import { Link } from 'react-router';
import { notFoundPage } from '../data/pages.js';
import { Corners, Swash } from '../components/ornament/Ornaments.jsx';

/** Served by GitHub Pages as 404.html for any unknown address. */
export default function NotFound() {
  return (
    <div className="chapter chapter--missing">
      <section className="opening chapter__panel" aria-labelledby="missing-title">
        <Corners className="opening__corners" />
        <h1 className="opening__title" id="missing-title">
          <span className="opening__chapter">
            <span className="gilt">{notFoundPage.chapter}</span>
          </span>
        </h1>
        <Swash className="opening__swash" />
        <p className="opening__text chapter__centred">
          The page you were looking for has been torn from this volume, or was never bound into it.
        </p>
        <p className="opening__more chapter__centred">
          <Link className="link-arrow" to="/">
            Return to the Study <span className="link-arrow__mark" aria-hidden="true">→</span>
          </Link>
        </p>
      </section>
    </div>
  );
}
