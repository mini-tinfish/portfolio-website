import { pages } from '../data/pages.js';
import { featuredProjects, plateNumeral, projects } from '../data/projects.js';
import { ChapterHead, SectionHeader } from '../components/content/Headings.jsx';
import { ChapterLink } from '../components/content/Entries.jsx';
import { awardFor, Materials, ProjectLinks, ProjectMount, projectMeta } from '../components/projects/Works.jsx';
import Catalogue from '../components/projects/Catalogue.jsx';
import { hasMount } from '../data/media.js';
import { Marginalia } from '../components/ornament/Marginalia.jsx';

const INTRO =
  'A collection of my technical work: professional reporting automation, collaborative hackathon projects that grew into full applications, and academic and personal programs written to learn a new language or tool. The featured works come first, each with its own case study; the complete catalogue follows, filed by subject.';

/** The plate's label: number, kind and dates, title, award. */
function PlateHead({ project, award = awardFor(project) }) {
  return (
    <header className="plate__head">
      <p className="plate__number">
        Plate <span className="plate__numeral">{plateNumeral(project)}</span>
      </p>
      <h3 className="plate__title" id={`${project.id}-title`}>{project.title}</h3>
      <p className="plate__meta">{projectMeta(project)}</p>
      {award && (
        <p className="plate__award">
          {award.title}
          <span className="plate__award-detail">{award.track && `, ${award.track}`} · {award.event}</span>
        </p>
      )}
    </header>
  );
}

function ItemList({ title, items, className }) {
  if (!items?.length) return null;
  return (
    <div className={className}>
      <h4 className="plate__subhead">{title}</h4>
      <ul className="plate__items">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Selected Works: an illustrated catalogue of the work, in three parts.
 *
 *   opening    introduction and an index card over a manuscript scrap   (leather)
 *   featured   four numbered plates, each composed differently           (green cloth)
 *              I    the GRC dashboard: a large mounted screenshot beside a
 *                   clipped catalogue label, its contributions ruled beneath
 *              II   StudySync AI: the mount under a fern, features beside it
 *              III  Uvie: resting on lace, its award at the head of the label
 *              IV   Outfit Darling: a smaller mount with a pressed flower,
 *                   the label to its left
 *   catalogue  every work as an indexed entry, filed by subject, with an
 *              optional filter and search (all entries work without JS)  (dark leather)
 */
export default function Projects() {
  const page = pages.find((entry) => entry.id === 'projects');
  const [grc, studysync, uvie, outfit] = featuredProjects;
  // A plate without cleared media (release builds) keeps its label alone
  const plateClass = (project, base) => (hasMount(project) ? base : `${base} plate--unmounted`);

  return (
    <div className="works-page">
      {/* ------------------------------------------------------- opening */}
      <div className="works-opening surface-leather">
        <div>
          <ChapterHead page={page} />
          <p className="works-opening__intro">{INTRO}</p>
        </div>
        <div className="works-opening__index">
          <Marginalia art="manuscript" sizes="13rem" className="works-opening__manuscript" />
          <nav className="journal-index paper-sheet" aria-label="In this chapter">
            <p className="journal-index__title">Featured works</p>
            <ol className="works-index" role="list">
              {featuredProjects.map((project) => (
                <li key={project.id}>
                  <a href={`#plate-${project.id}`}>
                    <span className="works-index__numeral" aria-hidden="true">{plateNumeral(project)}</span>
                    {project.title}
                  </a>
                </li>
              ))}
            </ol>
            <p className="works-index__catalogue">
              <a href="#catalogue">The complete catalogue · {projects.length} works</a>
            </p>
          </nav>
        </div>
      </div>

      {/* ------------------------------------------------------ featured */}
      <section id="featured" className="works-featured surface-cloth" aria-labelledby="featured-title">
        <SectionHeader id="featured-title" kicker="Featured" title="Featured Works" />

        {/* Plate I: the professional work, given the most room */}
        <article className={plateClass(grc, 'plate plate--grand')} id={`plate-${grc.id}`} aria-labelledby={`${grc.id}-title`}>
          <ProjectMount project={grc} sizes="(max-width: 63.99em) 92vw, 44rem" className="plate__figure" note={grc.notice} />
          <div className="plate__label paper-sheet">
            <Marginalia art="clip" sizes="4.25rem" className="plate__clip" />
            <PlateHead project={grc} />
            <p className="plate__summary">{grc.summary}</p>
            <Materials materials={grc.materials} />
            <ProjectLinks project={grc} />
          </div>
          <ItemList title="My contributions" items={grc.contributions} className="plate__ledger" />
        </article>

        {/* Plates II and III: a facing pair */}
        <div className="plate-pair">
          <article className={plateClass(studysync, 'plate plate--fern')} id={`plate-${studysync.id}`} aria-labelledby={`${studysync.id}-title`}>
            <ProjectMount
              project={studysync}
              sizes="(max-width: 63.99em) 92vw, 34rem"
              className="plate__figure"
              decoration={<Marginalia art="fern" sizes="8rem" className="plate__fern" />}
            />
            <PlateHead project={studysync} />
            <p className="plate__summary">{studysync.summary}</p>
            <p className="plate__context">{studysync.context}</p>
            <Materials materials={studysync.materials} />
            <ProjectLinks project={studysync} />
          </article>

          <article className={plateClass(uvie, 'plate plate--lace')} id={`plate-${uvie.id}`} aria-labelledby={`${uvie.id}-title`}>
            <ProjectMount
              project={uvie}
              sizes="(max-width: 63.99em) 92vw, 34rem"
              className="plate__figure"
              decoration={<Marginalia art="lace" sizes="34rem" className="plate__lace" />}
            />
            <PlateHead project={uvie} />
            <p className="plate__summary">{uvie.summary}</p>
            <p className="plate__context">{uvie.context}</p>
            <Materials materials={uvie.materials} />
            <ProjectLinks project={uvie} />
          </article>
        </div>

        {/* Plate IV: label to the left, a smaller mount with a pressed flower */}
        <article className={plateClass(outfit, 'plate plate--flower')} id={`plate-${outfit.id}`} aria-labelledby={`${outfit.id}-title`}>
          <div className="plate__text">
            <PlateHead project={outfit} />
            <p className="plate__summary">{outfit.summary}</p>
            <p className="plate__context">{outfit.context}</p>
            <Materials materials={outfit.materials} />
            <ProjectLinks project={outfit} />
          </div>
          <ProjectMount
            project={outfit}
            sizes="(max-width: 63.99em) 92vw, 30rem"
            className="plate__figure"
            decoration={<Marginalia art="flower" sizes="8rem" className="plate__flower" />}
          />
        </article>
      </section>

      {/* ----------------------------------------------------- catalogue */}
      <section id="catalogue" className="catalogue surface-leather surface-leather--deep" aria-labelledby="catalogue-title">
        <SectionHeader id="catalogue-title" kicker="Catalogue" title="The Complete Catalogue" ornament="rule" />
        <p className="catalogue__intro">
          Every project, numbered and filed by subject. Some works are filed under more than one heading.
        </p>
        <Catalogue />
        <p className="chapter-turn">
          <ChapterLink to="/beyond/">Chapter IV · Cabinet of Curiosities</ChapterLink>
        </p>
      </section>
    </div>
  );
}
