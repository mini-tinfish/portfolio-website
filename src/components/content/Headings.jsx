import { Fleuron, Roundel, Swash } from '../ornament/Ornaments.jsx';

/**
 * Opening of an inner page: numeral medallion, "Chapter the Second ·
 * Experience" kicker and the blackletter chapter title (the page's <h1>).
 */
export function ChapterHead({ page }) {
  return (
    <header className="chapter-head">
      {page.numeral && <Roundel>{page.numeral}</Roundel>}
      <div className="chapter-head__text">
        {page.ordinal && (
          <p className="kicker">
            <span>Chapter the {page.ordinal}</span>
            <Fleuron turned="right" />
            <span className="kicker__plain">{page.nav}</span>
          </p>
        )}
        <h1 className="chapter-head__title">
          <span className="gilt">{page.chapter}</span>
        </h1>
        <Swash className="chapter-head__swash" />
      </div>
    </header>
  );
}

/**
 * Heading for a section within a page: an engraved rule with a leaf at each
 * end, a small-caps kicker and an italic title.
 */
export function SectionHead({ id, kicker, title, level = 2 }) {
  const Heading = `h${level}`;
  return (
    <header className="section-head">
      {kicker && <p className="section-head__kicker">{kicker}</p>}
      <Heading className="section-head__title" id={id}>
        <Fleuron turned="left" />
        <span>{title}</span>
        <Fleuron turned="right" />
      </Heading>
    </header>
  );
}
