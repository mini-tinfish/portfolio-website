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

/**
 * A section heading: an optional "Chapter III" kicker, the title, and an
 * ornament beneath it; optionally a link to the chapter that holds the rest.
 * Ornaments vary so the same device is not stamped under every heading:
 *   'frieze'  the centrepiece of the supplied engraved divider (default)
 *   'rule'    a fine engraved double rule with a brass lozenge
 *   'none'    nothing (headings set on paper, or already ornamented)
 */
export function SectionHeader({ id, title, kicker, link, level = 2, ornament = 'frieze' }) {
  const Heading = `h${level}`;
  return (
    <header className="section-header">
      <div className="section-header__titles">
        {kicker && <p className="section-header__kicker">{kicker}</p>}
        <Heading className="section-header__title" id={id}>
          {title}
        </Heading>
        {ornament !== 'none' && (
          <span className={`section-header__ornament section-header__ornament--${ornament}`} aria-hidden="true" />
        )}
      </div>
      {link && (
        <Link className="link-arrow" to={link.to}>
          {link.label} <span className="link-arrow__mark" aria-hidden="true">→</span>
        </Link>
      )}
    </header>
  );
}
