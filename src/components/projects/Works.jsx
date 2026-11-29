import { Link } from 'react-router';
import { distinctions } from '../../data/distinctions.js';
import { caseStudyPath } from '../../data/projects.js';
import { mediaFor, showPlaceholders } from '../../data/media.js';
import { Carousel } from '../media/Carousel.jsx';
import { VideoMount } from '../media/VideoMount.jsx';
import { ExternalLink } from '../content/Text.jsx';
import { cx } from '../../lib/ui.js';

/** The award a project received, if any (from distinctions.js). */
export const awardFor = (project) => project.distinction && distinctions.find((d) => d.id === project.distinction);

/**
 * One screenshot in a brass-cornered mount, at its own aspect ratio (never
 * cropped or distorted), with its caption beneath. Until a screenshot has
 * been supplied and described, a plain placeholder board stands in.
 * `decoration` is supplied artwork arranged around the mount by page styles.
 */
export function ScreenshotMount({ shot, sizes = '40rem', decoration = null, className, note }) {
  return (
    <figure className={cx('shot', className)}>
      <div className="shot__mount">
        {decoration}
        <div className={cx('mount', shot && 'mount--screenshot')}>
          <div className="mount__photo">
            {shot ? (
              <img
                src={shot.files[0][0]}
                srcSet={shot.files.map(([file, w]) => `${file} ${w}w`).join(', ')}
                sizes={sizes}
                width={shot.width}
                height={shot.height}
                alt={shot.alt}
                loading="lazy"
                decoding="async"
              />
            ) : (
              <p className="mount__placeholder">Screenshot forthcoming</p>
            )}
          </div>
        </div>
      </div>
      {(shot?.caption || note) && (
        <figcaption className="shot__caption">
          {shot?.caption && <span className="shot__text">{shot.caption}</span>}
          {note && <span className="shot__note">{note}</span>}
        </figcaption>
      )}
    </figure>
  );
}

/**
 * A project's principal media, chosen from what its data provides and what
 * has been cleared (see mediaFor in src/data/media.js): its demonstration
 * video, a carousel of its slides or screenshots, a single screenshot, or the
 * placeholder board. Every page that shows a project uses this, so a project
 * gains a video or a carousel by its data alone.
 *
 * `describe` (the case study) shows a video's description in words;
 * elsewhere the caption links to it. `compact` (the homepage) keeps a
 * video's caption to its title line and that link.
 * Without cleared media, release builds show nothing (null).
 */
export function ProjectMount({ project, sizes, decoration, className, note, describe = false, compact = false, id }) {
  const media = mediaFor(project);
  if (media.type === 'none' && !showPlaceholders) return null;
  if (media.type === 'video') {
    return (
      <VideoMount
        video={media.video}
        decoration={decoration}
        className={className}
        note={note}
        describe={describe}
        compact={compact}
        describedAt={project.plate ? `${caseStudyPath(project)}#demonstration` : undefined}
        id={id}
      />
    );
  }
  if (media.type === 'carousel') {
    return (
      <Carousel
        shots={media.shots}
        label={`${project.title}: ${project.mediaLabel ?? 'screenshots'}`}
        sizes={sizes}
        decoration={decoration}
        className={className}
      />
    );
  }
  return <ScreenshotMount shot={media.shot} sizes={sizes} decoration={decoration} className={className} note={note} />;
}

/** Technologies as a quiet inline list. */
export function Materials({ materials, label = 'Technologies', className }) {
  if (!materials?.length) return null;
  return (
    <ul className={cx('materials', className)} role="list" aria-label={label}>
      {materials.map((material) => (
        <li key={material}>{material}</li>
      ))}
    </ul>
  );
}

/** Case study link, then any verified repository or live links. */
export function ProjectLinks({ project, caseStudy = Boolean(project.plate), className }) {
  if (!caseStudy && !project.links?.length) return null;
  return (
    <ul className={cx('project-links', className)} role="list">
      {caseStudy && (
        <li>
          <Link className="link-arrow" to={caseStudyPath(project)}>
            Case study<span className="visually-hidden">: {project.title}</span>{' '}
            <span className="link-arrow__mark" aria-hidden="true">→</span>
          </Link>
        </li>
      )}
      {project.links?.map((link) => (
        <li key={link.href}>
          <ExternalLink className="project-links__external" href={link.href}>
            {link.label}
            <span className="visually-hidden">: {project.title}</span>
          </ExternalLink>
        </li>
      ))}
    </ul>
  );
}

/** "Kind · dates" */
export function projectMeta(project) {
  return [project.kind, project.dates?.label].filter(Boolean).join(' · ');
}
