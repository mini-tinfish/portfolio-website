import { Link, useParams } from 'react-router';
import { featuredProjects, plateNumeral, caseStudyPath } from '../data/projects.js';
import { screenshotsFor } from '../data/screenshots.js';
import { SectionHeader } from '../components/content/Headings.jsx';
import { awardFor, Materials, ProjectLinks, ScreenshotMount, projectMeta } from '../components/content/Works.jsx';
import NotFound from './NotFound.jsx';

/*
 * The parts a case study can have, in reading order. Each appears only when
 * its project has the content for it, so an unfinished case study is simply
 * shorter: no empty headings, no placeholder copy. (Motivation, challenges
 * and lessons are ready for content as soon as Ericka writes it.)
 */
const PARTS = [
  { id: 'context', title: 'Development Context', has: (p) => p.context, body: (p) => <p>{p.context}</p> },
  { id: 'motivation', title: 'Problem & Motivation', has: (p) => p.motivation, body: (p) => <p>{p.motivation}</p> },
  { id: 'contributions', title: 'My Contributions', has: (p) => p.contributions?.length, body: (p) => <Items items={p.contributions} /> },
  { id: 'features', title: 'Features', has: (p) => p.features?.length, body: (p) => <Items items={p.features} /> },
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
    has: (p) => screenshotsFor(p).length > 1,
    body: (p) => (
      <div className="case-gallery">
        {screenshotsFor(p).slice(1).map((shot) => (
          <ScreenshotMount key={shot.file} shot={shot} sizes="(max-width: 63.99em) 92vw, 30rem" />
        ))}
      </div>
    ),
  },
  { id: 'lessons', title: 'Challenges & Lessons', has: (p) => p.lessons?.length, body: (p) => <Items items={p.lessons} /> },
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
];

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
 *            of the parts below, and the principal screenshot      (leather)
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
                    <a href={`#${part.id}`}>{part.title}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
        </div>
        <ScreenshotMount
          shot={screenshotsFor(project)[0]}
          sizes="(max-width: 63.99em) 92vw, 36rem"
          className="case-opening__figure"
          note={project.notice}
        />
      </div>

      <div className="case-body surface-cloth">
        <div className="case-body__parts">
          {parts.map((part) => (
            <section className="case-part" key={part.id} id={part.id} aria-labelledby={`${part.id}-title`}>
              <SectionHeader id={`${part.id}-title`} title={part.title} />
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
        <p>{previous && <Link className="link-arrow" to={caseStudyPath(previous)}><span className="link-arrow__mark" aria-hidden="true">←</span> Plate {plateNumeral(previous)} · {previous.title}</Link>}</p>
        <p><Link className="link-arrow" to="/projects/#catalogue">The complete catalogue</Link></p>
        <p>{next && <Link className="link-arrow" to={caseStudyPath(next)}>Plate {plateNumeral(next)} · {next.title} <span className="link-arrow__mark" aria-hidden="true">→</span></Link>}</p>
      </nav>
    </div>
  );
}
