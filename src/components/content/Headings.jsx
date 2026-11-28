import { Link } from 'react-router';

/** Opening of an inner page: "Chapter II · Experience" and the page title (<h1>). */
export function ChapterHead({ page }) {
  return (
    <header className="chapter-head">
      {page.numeral && (
        <p className="chapter-head__kicker">
          Chapter {page.numeral} · {page.nav}
        </p>
      )}
      <h1 className="chapter-head__title">{page.chapter}</h1>
    </header>
  );
}

/** A section heading with an optional link to the chapter that holds the rest. */
export function SectionHeader({ id, title, link, level = 2 }) {
  const Heading = `h${level}`;
  return (
    <header className="section-header">
      <Heading className="section-header__title" id={id}>
        {title}
      </Heading>
      {link && (
        <Link className="link-arrow" to={link.to}>
          {link.label} <span className="link-arrow__mark" aria-hidden="true">→</span>
        </Link>
      )}
    </header>
  );
}
