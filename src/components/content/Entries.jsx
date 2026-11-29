import { Link } from 'react-router';
import { caseStudyPath, plateNumeral } from '../../data/projects.js';
import { DateRange, DraftNote } from './Text.jsx';
import { hasMount } from '../../data/media.js';
import { awardFor, ProjectMount } from './Works.jsx';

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
 * A featured project on the homepage: its mount (a video keeps only its
 * title line and a link to the description) with a short label beneath (the
 * balanced `brief`, the kind and three key technologies); the detail lives
 * in the case study. `decoration` is an optional layer of supplied artwork
 * (lace, a fern…) arranged around the mount by page styles. Without a mount
 * (a release build before media is cleared) the label stands alone on paper.
 */
export function WorkEntry({ project, decoration = null, headingLevel = 3 }) {
  const Heading = `h${headingLevel}`;
  const award = awardFor(project);
  const mounted = hasMount(project);
  return (
    <li className={mounted ? 'work' : 'work work--label'}>
      {mounted && (
        <ProjectMount project={project} decoration={decoration} sizes="(max-width: 47.99em) 90vw, 22rem" className="work__mount" compact />
      )}
      <div className={mounted ? 'work__label' : 'work__label paper-sheet'}>
        <p className="work__number">No. {plateNumeral(project)}</p>
        <Heading className="work__title">
          <Link to={caseStudyPath(project)}>{project.title}</Link>
        </Heading>
        <p className="work__meta">{[project.kind, project.materials?.slice(0, 3).join(' · ')].filter(Boolean).join(' — ')}</p>
        {award && (
          <p className="work__award">
            {award.title}, {award.event}
          </p>
        )}
        <p className="work__summary">{project.brief}</p>
      </div>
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
