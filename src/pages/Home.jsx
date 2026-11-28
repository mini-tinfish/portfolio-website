import { profile } from '../data/profile.js';
import { links, resume } from '../data/links.js';
import { education } from '../data/education.js';
import { positions } from '../data/experience.js';
import { distinctions } from '../data/distinctions.js';
import { featuredProjects } from '../data/projects.js';
import { curiosities } from '../data/curiosities.js';
import { publicUrl } from '../lib/site.js';
import PortraitFrame from '../components/content/PortraitFrame.jsx';
import Ledger from '../components/content/Ledger.jsx';
import { SectionHeader } from '../components/content/Headings.jsx';
import { AwardEntry, ChapterLink, WorkEntry } from '../components/content/Entries.jsx';
import { DateRange } from '../components/content/Text.jsx';
import { Marginalia } from '../components/ornament/Marginalia.jsx';

/**
 * The Study: the opening spread of the scrapbook.
 *
 *   author   portrait (with a pressed flower), at-a-glance facts on a paper
 *            scrap, and the résumé / GitHub / LinkedIn links
 *   letter   the welcome, signed and sealed, then the accomplishments ledger
 *            guarded by the dragon
 *   below    featured projects as mounted photographs; awards (heralded by the
 *            rabbit) beside a few curiosities (with the fox underneath)
 *
 * Longer lists (interests, tools, societies, the full name story, hobby
 * anecdotes) live on their own pages.
 */
export default function Home() {
  const grc = positions.find((position) => position.id === 'grc');
  const degree = education.find((entry) => entry.id === 'bs-it');
  const professionalLinks = links.filter((link) => link.professional);

  return (
    <div className="study">
      <div className="spread">
        {/* ------------------------------------------------------ author */}
        <aside className="author" aria-label="About Ericka">
          <div className="author__portrait">
            <Marginalia art="flower" sizes="9rem" className="author__flower" eager />
            <PortraitFrame sizes="(max-width: 47.99em) 14rem, 17rem" />
          </div>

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
            <span className="handwritten letter__signature">{profile.alias}</span>
            <Marginalia art="seal" sizes="3.5rem" className="letter__seal" />
          </p>

          <section className="accomplishments" aria-labelledby="accomplishments-title">
            <h3 className="accomplishments__title" id="accomplishments-title">Accomplishments</h3>
            <p className="accomplishments__context">
              {grc.title}, {grc.rank} · {grc.organisation} · <DateRange start={grc.start} end={grc.end} />
            </p>
            <div className="accomplishments__book">
              <Marginalia art="dragon" sizes="9rem" className="accomplishments__dragon" />
              <Ledger tallies={grc.tallies} />
            </div>
            <p className="accomplishments__more">
              <ChapterLink to="/experience/">The Professional Chronicle</ChapterLink>
            </p>
          </section>
        </article>
      </div>

      {/* -------------------------------------------------------- works */}
      <section className="works" aria-labelledby="works-title">
        <SectionHeader id="works-title" title="Selected Works" link={{ to: '/projects/', label: 'All projects' }} />
        <ol className="works__list" role="list">
          {featuredProjects.map((project, index) => (
            <WorkEntry key={project.id} project={project} index={index} />
          ))}
        </ol>
      </section>

      {/* ----------------------------------------- awards & curiosities */}
      <div className="pair">
        <section className="awards" aria-labelledby="awards-title">
          <Marginalia art="rabbit" sizes="8rem" className="awards__herald" />
          <SectionHeader id="awards-title" title="Awards" />
          <ul className="awards__list" role="list">
            {distinctions.map((distinction) => (
              <AwardEntry key={distinction.id} distinction={distinction} />
            ))}
          </ul>
        </section>

        <section className="curios" aria-labelledby="curios-title">
          <SectionHeader id="curios-title" title="Curiosities" link={{ to: '/beyond/', label: 'Beyond the Desk' }} />
          <ul className="curios__tags" role="list">
            {curiosities.map((curio) => (
              <li className="curio-tag paper paper--small" key={curio.id}>
                {curio.label}
              </li>
            ))}
          </ul>
          <Marginalia art="fox" sizes="11rem" className="curios__fox" />
        </section>
      </div>
    </div>
  );
}
