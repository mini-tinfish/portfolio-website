import { profile } from '../data/profile.js';
import { links, resume } from '../data/links.js';
import { education } from '../data/education.js';
import { positions } from '../data/experience.js';
import { distinctions } from '../data/distinctions.js';
import { homeProjects } from '../data/projects.js';
import { curiosities } from '../data/curiosities.js';
import { cabinetContents } from '../data/cabinet.js';
import { photos } from '../data/photos.js';
import { publicUrl } from '../lib/site.js';
import PortraitFrame from '../components/content/PortraitFrame.jsx';
import Ledger from '../components/content/Ledger.jsx';
import { SectionHeader } from '../components/content/Headings.jsx';
import { PhotoAlbum } from '../components/content/Album.jsx';
import { Link } from 'react-router';
import { AwardEntry, ChapterLink, WorkEntry } from '../components/content/Entries.jsx';
import { DateRange } from '../components/content/Text.jsx';
import { Marginalia } from '../components/ornament/Marginalia.jsx';
import { Ambience } from '../components/ornament/Ambience.jsx';

/* Supplied artwork layered around two of the project mounts */
const WORK_DECORATIONS = {
  1: <Marginalia art="lace" sizes="22rem" className="work__lace" />,
  2: <Marginalia art="fern" sizes="8rem" className="work__fern" />,
};

/**
 * The Study: the opening spread of the scrapbook, in three materials.
 *
 *   leather   portrait (pressed flower behind), a paper note clipped over an
 *             old manuscript, the résumé / GitHub / LinkedIn links; the
 *             welcome letter, signed and sealed; the accomplishments ledger
 *             with the dragon on top and the ribbon and key hanging below
 *   cloth     Selected Works: photographs in brass-cornered mounts on dark
 *             green book cloth, one resting on lace, one under a fern
 *   leather   Awards (heralded by the rabbit) beside the award photograph,
 *             and Curiosities: an index card of pastimes, each pointing to its
 *             place in the Cabinet (the fox walking along the frieze)
 */
export default function Home() {
  const grc = positions.find((position) => position.id === 'grc');
  const degree = education.find((entry) => entry.id === 'bs-it');
  const professionalLinks = links.filter((link) => link.professional);
  const awardPhoto = distinctions.map((distinction) => photos[distinction.photo]).find(Boolean);
  const cabinetLabel = (id) => cabinetContents.find((entry) => entry.id === id)?.label;

  return (
    <div className="study">
      <div className="spread surface-leather ambient-host">
        <Ambience dust="study" light="window" />
        {/* ------------------------------------------------------ author */}
        <aside className="author" aria-label="About Ericka">
          <div className="author__portrait">
            <Marginalia art="flower" sizes="9rem" className="author__flower" eager />
            <PortraitFrame sizes="(max-width: 47.99em) 14rem, 17rem" photoSizes="(max-width: 47.99em) 24rem, 29rem" />
          </div>

          <div className="note-stack">
            <Marginalia art="manuscript" sizes="15rem" className="note-stack__manuscript" />
            <Marginalia art="clip" sizes="4.75rem" className="note-stack__clip" />
            <dl className="facts paper">
              <div className="facts__row">
                <dt>Currently</dt>
                <dd>
                  {grc.title}, {grc.rank}
                  <span className="facts__sub">{grc.organisation}</span>
                </dd>
              </div>
              <div className="facts__row">
                <dt>Studying</dt>
                <dd>
                  {degree.degree}, minor in {degree.minor}
                  <span className="facts__sub">
                    {degree.institution} · expected {degree.expected}
                  </span>
                </dd>
              </div>
            </dl>
          </div>

          <ul className="actions" role="list">
            <li>
              <a className="button button--primary" href={publicUrl(resume.file)} target="_blank" rel="noopener">
                {resume.label}
                <span className="visually-hidden"> (PDF, opens in a new tab)</span>
              </a>
            </li>
            {professionalLinks.map((link) => (
              <li key={link.id}>
                <a className="button" href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </aside>

        {/* ------------------------------------------------------ letter */}
        <article className="letter" aria-labelledby="welcome-title">
          <h2 className="letter__title" id="welcome-title">Welcome to the Study</h2>
          <p className="letter__lede">{profile.intro}</p>
          {profile.welcome.map((paragraph) => (
            <p className="letter__text" key={paragraph}>{paragraph}</p>
          ))}
          <p className="letter__signoff">
            <span className="handwritten letter__signature">{profile.signature}</span>
            <Marginalia art="seal" sizes="3.5rem" className="letter__seal" />
          </p>

          <section className="accomplishments" aria-labelledby="accomplishments-title">
            <SectionHeader
              id="accomplishments-title"
              title="Accomplishments"
              level={3}
              link={{ to: '/experience/', label: 'The Professional Chronicle' }}
            />
            <p className="accomplishments__context">
              {grc.title}, {grc.rank} · {grc.organisation} · <DateRange start={grc.start} end={grc.end} />
            </p>
            <div className="accomplishments__book">
              <Marginalia art="dragon" sizes="9rem" className="accomplishments__dragon" />
              <Marginalia art="ribbon" className="accomplishments__ribbon drollery--breeze" />
              <Ledger tallies={grc.tallies} />
            </div>
          </section>
        </article>
      </div>

      {/* -------------------------------------------------------- works */}
      <section className="works surface-cloth" aria-labelledby="works-title">
        <SectionHeader id="works-title" title="Selected Works" />
        <ol className="works__list" role="list">
          {homeProjects.map((project, index) => (
            <WorkEntry key={project.id} project={project} decoration={WORK_DECORATIONS[index]} />
          ))}
        </ol>
        <p className="works__more">
          <ChapterLink to="/projects/">All works and case studies</ChapterLink>
        </p>
      </section>

      {/* ----------------------------------------- awards & curiosities */}
      <div className="pair surface-leather surface-leather--deep ambient-host">
        <Ambience dust="quiet" light="high" />
        <section className="awards" aria-labelledby="awards-title">
          <Marginalia art="rabbit" sizes="8rem" className="awards__herald" />
          <SectionHeader id="awards-title" title="Awards" ornament="rule" />
          <div className={awardPhoto ? 'awards__layout' : undefined}>
            <ul className="awards__list" role="list">
              {distinctions.map((distinction) => (
                <AwardEntry key={distinction.id} distinction={distinction} />
              ))}
            </ul>
            {awardPhoto && (
              <PhotoAlbum
                photos={[awardPhoto]}
                label="Awards: a photograph"
                className="album--single album--title-only awards__photo"
                sizes="(max-width: 47.99em) 60vw, 12rem"
              />
            )}
          </div>
        </section>

        <section className="curios" aria-labelledby="curios-title">
          <SectionHeader
            id="curios-title"
            title="Curiosities"
            ornament="rule"
            link={{ to: '/beyond/', label: 'Beyond the Desk' }}
          />
          <nav className="curio-index paper-sheet" aria-labelledby="curio-index-title">
            <p className="curio-index__title" id="curio-index-title">An index of pastimes, and where to find them</p>
            <ol className="curio-index__list" role="list">
              {curiosities.map((curio) => (
                <li key={curio.id}>
                  <Link className="curio-index__entry" to={`/beyond/#${curio.cabinet}`}>
                    <span className="curio-index__name">{curio.label}</span>
                    <span className="curio-index__leader" aria-hidden="true" />
                    <span className="curio-index__where">
                      <span className="visually-hidden">: in </span>
                      {cabinetLabel(curio.cabinet)}
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
          <Marginalia art="fox" sizes="11rem" className="curios__fox" />
        </section>
      </div>
    </div>
  );
}
