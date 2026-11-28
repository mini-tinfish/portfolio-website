import { Link } from 'react-router';
import { distinctions } from '../../data/distinctions.js';
import { DateRange, DraftNote } from './Text.jsx';
import { SealMark } from '../ornament/Ornaments.jsx';

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

/** A post in the Professional Chronicle. */
export function ExperienceEntry({ position, headingLevel = 3, illuminated = false }) {
  const Heading = `h${headingLevel}`;
  return (
    <article className="post">
      <p className="post__dates">
        <DateRange start={position.start} end={position.end} />
      </p>
      <Heading className="post__title">{position.title}</Heading>
      {position.rank && <p className="post__rank">{position.rank}</p>}
      <p className="post__org">{position.organisation}</p>
      {position.summary ? (
        <p className={`post__summary${illuminated ? ' illuminated' : ''}`}>{position.summary}</p>
      ) : (
        <DraftNote>Description to be supplied.</DraftNote>
      )}
    </article>
  );
}

/**
 * A project as an entry in a catalogue of plates: a small mounted plate
 * (screenshot, or an empty mount until one is supplied) and its particulars.
 */
export function CatalogueEntry({ project, index, headingLevel = 3 }) {
  const Heading = `h${headingLevel}`;
  const numeral = ROMAN[index] ?? String(index + 1);
  const award = project.distinction && distinctions.find((d) => d.id === project.distinction);
  return (
    <li className="catalogue__item">
      <figure className="mini-plate">
        {project.image ? (
          <img src={project.image.src} alt={project.image.alt} width={project.image.width} height={project.image.height} loading="lazy" />
        ) : (
          <div className="mini-plate__empty">
            <span className="mini-plate__label">Plate {numeral}</span>
            <span className="mini-plate__note">forthcoming</span>
          </div>
        )}
      </figure>
      <div className="catalogue__text">
        <p className="catalogue__kind">
          <span className="catalogue__numeral" aria-hidden="true">{numeral.toLowerCase()}.</span>
          {project.kind ?? <span className="catalogue__kind--missing">Kind to be supplied</span>}
        </p>
        <Heading className="catalogue__title">{project.title}</Heading>
        {project.materials?.length > 0 && (
          <p className="catalogue__materials">
            <span className="catalogue__materials-label">Materials</span> {project.materials.join(' · ')}
          </p>
        )}
        {project.summary ? (
          <p className="catalogue__summary">{project.summary}</p>
        ) : (
          <DraftNote>Description, materials and links to be supplied.</DraftNote>
        )}
        {award && (
          <p className="catalogue__award">
            <SealMark />
            <span>
              {award.title} · {award.event}
            </span>
          </p>
        )}
      </div>
    </li>
  );
}

/** An award or placement, pressed with a wax seal. */
export function Distinction({ distinction }) {
  return (
    <li className="distinction">
      <SealMark className="distinction__seal" />
      <div>
        <p className="distinction__title">{distinction.title}</p>
        <p className="distinction__event">
          {distinction.event}
          {distinction.detail && <> · {distinction.detail}</>}
        </p>
      </div>
    </li>
  );
}

/** "Read more" link to another chapter. */
export function ChapterLink({ to, children }) {
  return (
    <Link className="link-arrow" to={to}>
      {children} <span className="link-arrow__mark" aria-hidden="true">→</span>
    </Link>
  );
}
