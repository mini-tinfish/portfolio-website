import { Link, useParams } from 'react-router';
import { featuredProjects, plateNumeral, caseStudyPath } from '../data/projects.js';
import { mediaFor, screenshotsFor } from '../data/media.js';
import { albumById, photos } from '../data/photos.js';
import { PhotoAlbum } from '../components/content/Album.jsx';
import { SectionHeader } from '../components/content/Headings.jsx';
import { awardFor, Materials, ProjectLinks, ProjectMount, ScreenshotMount } from '../components/content/Works.jsx';
import NotFound from './NotFound.jsx';

/*
 * The parts a case study can have, in reading order. Each appears only when
 * its project has the content for it, so an unfinished case study is simply
 * shorter: no empty headings, no placeholder copy. (Motivation, challenges
 * and lessons are ready for content as soon as Ericka writes it.)
 */
const PARTS = [
  { id: 'context', title: 'Development Context', has: (p) => p.context, body: (p) => <p>{p.context}</p> },
  { id: 'motivation', title: 'Inspiration & Motivation', has: (p) => p.motivation, body: (p) => <Paragraphs text={p.motivation} /> },
  { id: 'contributions', title: 'My Contributions', has: (p) => p.contributions?.length, body: (p) => <Items items={p.contributions} /> },
  {
    id: 'features',
    title: 'Features',
    has: (p) => p.features?.length,
    body: (p) => (
      <>
        {p.featuresIntro && <p className="case-part__intro">{p.featuresIntro}</p>}
        <Items items={p.features} />
      </>
    ),
  },
  {
    id: 'implementation',
    title: 'How It Works',
    has: (p) => p.implementation?.length,
    body: (p) => (
      <ol className="stages record__sheet paper-sheet" role="list">
        {p.implementation.map((step, index) => (
          <li className="stages__stage" key={step.stage}>
            <p className="stages__number" aria-hidden="true">{index + 1}</p>
            <div>
              <h3 className="stages__title">{step.stage}</h3>
              <p className="stages__tools">{step.tools}</p>
              <p className="stages__detail">{step.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    ),
  },
  {
    id: 'screenshots',
    title: 'Screenshots',
    has: (p) => extraScreenshots(p).length > 0,
    body: (p) => (
      <div className="case-gallery">
        {extraScreenshots(p).map((shot) => (
          <ScreenshotMount key={shot.file} shot={shot} sizes="(max-width: 63.99em) 92vw, 30rem" />
        ))}
      </div>
    ),
  },
  {
    id: 'team',
    title: (p) => p.teamSection.title,
    has: (p) => teamPhotos(p).length > 0,
    body: (p) => {
      const album = albumById(p.teamSection.album);
      return (
        <>
          {p.teamSection.intro && <p className="case-part__intro">{p.teamSection.intro}</p>}
          <PhotoAlbum
            photos={teamPhotos(p)}
            label={p.teamSection.title}
            className="album--team"
            sizes={(index) => (index === 0 ? '(max-width: 63.99em) 90vw, 28rem' : '(max-width: 63.99em) 80vw, 20rem')}
          />
          {album && (
            <p className="case-part__more">
              <Link className="link-arrow" to={`/beyond/#album-${album.id}`}>
                The {album.title} album <span className="link-arrow__mark" aria-hidden="true">→</span>
              </Link>
            </p>
          )}
        </>
      );
    },
  },
  {
    id: 'lessons',
    title: 'Challenges & Lessons',
    has: (p) => p.lessons?.length,
    body: (p) => (
      <>
        {p.lessonsIntro && <p className="case-part__intro">{p.lessonsIntro}</p>}
        <Items items={p.lessons} />
      </>
    ),
  },
  {
    id: 'outcomes',
    title: 'Outcomes & Recognition',
    has: (p) => awardFor(p) || p.outcomes?.length,
    body: (p) => {
      const award = awardFor(p);
      return (
        <>
          {award && (
            <p className="case-award">
              <span className="case-award__title">{award.title}</span>
              {award.track && `, ${award.track}`} · {award.event}
              {award.date && <> · <time dateTime={award.date.iso}>{award.date.label}</time></>}
            </p>
          )}
          {p.outcomes?.length > 0 && <Items items={p.outcomes} />}
        </>
      );
    },
  },
  { id: 'next', title: 'What’s Next', has: (p) => p.next?.length, body: (p) => (
    <>
      {p.nextIntro && <p className="case-part__intro">{p.nextIntro}</p>}
      <Items items={p.next} />
    </>
  ) },
];

/* The project's team photographs that are cleared and described. */
function teamPhotos(project) {
  return (project.teamSection?.photos ?? []).map((id) => photos[id]).filter(Boolean);
}

const titleOf = (part, project) => (typeof part.title === 'function' ? part.title(project) : part.title);

/* Screenshots not already shown as the principal media (a carousel shows them all). */
function extraScreenshots(project) {
  return mediaFor(project).type === 'video' ? screenshotsFor(project) : [];
}

function Paragraphs({ text }) {
  return [].concat(text).map((paragraph) => <p key={paragraph}>{paragraph}</p>);
}

function Items({ items }) {
  return (
    <ul className="case-items">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/**
 * A project case study (/projects/<id>/), built entirely from projects.js.
 *
 *   opening  breadcrumb, plate number, title (<h1>), overview, an index card
 *            of the parts below, and the principal media: video,
 *            carousel or screenshot                               (leather)
 *   body     the parts that have content, beside a catalogue record of
 *            kind, dates, technologies, recognition and links    (green cloth)
 *   turn     the neighbouring plates                             (dark leather)
 */
export default function CaseStudy() {
  const { projectId } = useParams();
  const index = featuredProjects.findIndex((project) => project.id === projectId);
  if (index < 0) return <NotFound />;

  const project = featuredProjects[index];
  const award = awardFor(project);
  const parts = PARTS.filter((part) => part.has(project));
  const previous = featuredProjects[index - 1];
  const next = featuredProjects[index + 1];

  return (
    <div className="case-page">
      <div className="case-opening surface-leather">
        <div className="case-opening__text">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <ol role="list">
              <li>
                <Link to="/projects/">Selected Works</Link>
              </li>
              <li>
                <Link to="/projects/#featured">Featured</Link>
              </li>
              <li aria-current="page">Plate {plateNumeral(project)}</li>
            </ol>
          </nav>
          <header className="chapter-head">
            <p className="chapter-head__kicker">
              Plate {plateNumeral(project)} · {project.kind}
            </p>
            <h1 className="chapter-head__title">{project.title}</h1>
          </header>
          <p className="case-opening__overview" id="overview">{project.summary}</p>
          {parts.length > 0 && (
            <nav className="journal-index paper-sheet" aria-label="In this case study">
              <p className="journal-index__title">In this case study</p>
              <ol className="journal-index__list" role="list">
                {parts.map((part) => (
                  <li key={part.id}>
                    <a href={`#${part.id}`}>{titleOf(part, project)}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
        </div>
        <ProjectMount
          project={project}
          sizes="(max-width: 63.99em) 92vw, 36rem"
          className="case-opening__figure"
          note={project.notice}
          describe
          id="demonstration"
        />
      </div>

      <div className="case-body surface-cloth">
        <div className="case-body__parts">
          {parts.map((part) => (
            <section className="case-part" key={part.id} id={part.id} aria-labelledby={`${part.id}-title`}>
              <SectionHeader id={`${part.id}-title`} title={titleOf(part, project)} ornament="rule" />
              {part.body(project)}
            </section>
          ))}
        </div>

        <aside className="case-record paper-sheet" aria-labelledby="record-title">
          <h2 className="case-record__title" id="record-title">Catalogue record</h2>
          <dl className="case-record__fields">
            <div>
              <dt>Kind</dt>
              <dd>{project.kind}</dd>
            </div>
            {project.dates && (
              <div>
                <dt>Developed</dt>
                <dd>{project.dates.label}</dd>
              </div>
            )}
            {project.event && (
              <div>
                <dt>Event</dt>
                <dd>{project.event}</dd>
              </div>
            )}
            {project.team?.length > 0 && (
              <div>
                <dt>Team</dt>
                <dd>{project.team.join(', ')}</dd>
              </div>
            )}
            {award && (
              <div>
                <dt>Recognition</dt>
                <dd>
                  {award.title}
                  {award.track && `, ${award.track}`}, {award.event}
                </dd>
              </div>
            )}
            <div>
              <dt>Technologies</dt>
              <dd>
                <Materials materials={project.materials} />
              </dd>
            </div>
          </dl>
          <ProjectLinks project={project} caseStudy={false} className="case-record__links" />
        </aside>
      </div>

      <nav className="case-turn surface-leather surface-leather--deep" aria-label="More featured works">
        <p className="case-turn__side">
          {previous && (
            <Link className="case-turn__link" to={caseStudyPath(previous)} rel="prev">
              <span className="case-turn__kicker"><span aria-hidden="true">← </span>Previous plate · {plateNumeral(previous)}</span>
              <span className="case-turn__title">{previous.title}</span>
            </Link>
          )}
        </p>
        <p className="case-turn__all">
          <Link className="link-arrow" to="/projects/#catalogue">The complete catalogue</Link>
        </p>
        <p className="case-turn__side case-turn__side--next">
          {next && (
            <Link className="case-turn__link" to={caseStudyPath(next)} rel="next">
              <span className="case-turn__kicker">Next plate · {plateNumeral(next)}<span aria-hidden="true"> →</span></span>
              <span className="case-turn__title">{next.title}</span>
            </Link>
          )}
        </p>
      </nav>
    </div>
  );
}
