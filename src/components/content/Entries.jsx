import { Link } from 'react-router';
import { distinctions } from '../../data/distinctions.js';
import { DateRange, DraftNote } from './Text.jsx';
import { PhotoMount } from '../ornament/Ornaments.jsx';

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

/** A position in the Professional Chronicle. */
export function ExperienceEntry({ position, headingLevel = 3 }) {
  const Heading = `h${headingLevel}`;
  return (
    <article className="post">
      <Heading className="post__title">{position.title}</Heading>
      <p className="post__meta">
        {[position.rank, position.organisation].filter(Boolean).join(' · ')} ·{' '}
        <DateRange start={position.start} end={position.end} />
      </p>
      {position.summary ? <p className="post__summary">{position.summary}</p> : <DraftNote>Description to be supplied.</DraftNote>}
    </article>
  );
}

/**
 * A featured project: a mounted screenshot with its label beneath.
 * `decoration` is an optional layer of supplied artwork (lace, a fern…)
 * arranged around the mount by the page's styles.
 */
export function WorkEntry({ project, index, decoration = null, headingLevel = 3 }) {
  const Heading = `h${headingLevel}`;
  const award = project.distinction && distinctions.find((d) => d.id === project.distinction);
  return (
    <li className="work">
      <div className="work__mount">
        {decoration}
        <PhotoMount image={project.image} />
      </div>
      <p className="work__number">No. {ROMAN[index] ?? index + 1}</p>
      <Heading className="work__title">{project.title}</Heading>
      {(project.kind || project.materials?.length > 0) && (
        <p className="work__meta">{[project.kind, project.materials?.join(' · ')].filter(Boolean).join(' — ')}</p>
      )}
      {award && (
        <p className="work__award">
          {award.title}, {award.event}
        </p>
      )}
      {project.summary ? <p className="work__summary">{project.summary}</p> : <DraftNote>Description and links to be supplied.</DraftNote>}
    </li>
  );
}

/** An award or placement. */
export function AwardEntry({ distinction }) {
  return (
    <li className="award">
      <p className="award__title">{distinction.title}</p>
      <p className="award__event">{[distinction.event, distinction.detail].filter(Boolean).join(' · ')}</p>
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
