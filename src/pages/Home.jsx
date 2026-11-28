import { profile } from '../data/profile.js';
import { links, resume } from '../data/links.js';
import { education, skills } from '../data/education.js';
import { leadership, memberships, positions } from '../data/experience.js';
import { distinctions } from '../data/distinctions.js';
import { featuredProjects } from '../data/projects.js';
import { curiosities, nameOrigin, notices, presently } from '../data/curiosities.js';
import { publicUrl } from '../lib/site.js';
import SideBox from '../components/content/SideBox.jsx';
import PortraitFrame from '../components/content/PortraitFrame.jsx';
import Ledger from '../components/content/Ledger.jsx';
import { SectionHead } from '../components/content/Headings.jsx';
import { CatalogueEntry, ChapterLink, Distinction, ExperienceEntry } from '../components/content/Entries.jsx';
import { DateRange, DraftNote, ExternalLink } from '../components/content/Text.jsx';
import { Bookshelf, Corners, Fleuron, GlassPanel, Swash } from '../components/ornament/Ornaments.jsx';
import { Dragon } from '../components/ornament/Marginalia.jsx';

/**
 * The Study: a three-column opening spread.
 *
 *   ┌ author ┬────────┬ right ┐   author  portrait, particulars, links
 *   ├ notes  │  main  │       │   notes   interests, tools, the name's origin
 *   └────────┴────────┴───────┘   main    welcome, chronicle excerpt, works
 *                                 right   distinctions, offices, curiosities…
 *
 * Source order is author → main → notes → right, so on a phone the welcome
 * follows the portrait directly; on wider screens the grid places "notes"
 * beneath "author" in the left-hand column.
 */
export default function Home() {
  const grc = positions.find((position) => position.id === 'grc');
  const degree = education.find((entry) => entry.id === 'bs-it');

  return (
    <div className="study">
      {/* -------------------------------------------------- left, upper */}
      <aside className="study__side study__side--author" aria-label="About the author">
        <div className="study__portrait">
          <PortraitFrame sizes="(max-width: 47.99em) 11rem, 13.5rem" />
        </div>

        <SideBox title="Particulars" className="study__particulars">
          <dl className="particulars">
            <div className="particulars__row">
              <dt>Studying</dt>
              <dd>
                {degree.degree}
                <span className="particulars__sub">minor in {degree.minor}</span>
              </dd>
            </div>
            <div className="particulars__row">
              <dt>Expected</dt>
              <dd>{degree.expected}</dd>
            </div>
            <div className="particulars__row">
              <dt>Currently</dt>
              <dd>
                {grc.title}, {grc.rank}
                <span className="particulars__sub">{grc.organisation}</span>
              </dd>
            </div>
          </dl>
        </SideBox>

        <SideBox title="Elsewhere" className="study__elsewhere">
          <ul className="link-list" role="list">
            {links
              .filter((link) => link.professional)
              .map((link) => (
                <li key={link.id}>
                  <Fleuron turned="right" />
                  <ExternalLink href={link.href}>{link.label}</ExternalLink>
                </li>
              ))}
            <li>
              <Fleuron turned="right" />
              <a href={publicUrl(resume.file)} target="_blank" rel="noopener">
                {resume.label} <span className="link-list__aside">(PDF)</span>
                <span className="visually-hidden"> opens in a new tab</span>
              </a>
            </li>
          </ul>
        </SideBox>
      </aside>

      {/* -------------------------------------------------------- centre */}
      <div className="study__main">
        <section className="opening" aria-labelledby="welcome-title">
          <Corners className="opening__corners" />
          <h2 className="opening__title" id="welcome-title">
            <span className="opening__welcome">Welcome to</span>
            <span className="opening__chapter">
              <span className="gilt">The Study</span>
            </span>
          </h2>
          <Swash className="opening__swash" />
          <p className="opening__lede illuminated">{profile.intro}</p>
          {profile.welcome.map((paragraph) => (
            <p className="opening__text" key={paragraph}>{paragraph}</p>
          ))}
          <p className="opening__more">
            <ChapterLink to="/about/">Behind the Folio</ChapterLink>
          </p>
        </section>

        <Bookshelf className="study__shelf" />

        <section className="excerpt excerpt--chronicle" aria-labelledby="chronicle-title">
          <SectionHead id="chronicle-title" kicker="From Chapter the Second" title="The Professional Chronicle" />
          <div className="excerpt__chronicle">
            <ExperienceEntry position={grc} />
            <div className="excerpt__ledger">
              <Dragon className="excerpt__dragon" />
              <Ledger tallies={grc.tallies} note={`As ${grc.title}, ${grc.organisation}.`} />
            </div>
          </div>
          <p className="excerpt__more">
            <ChapterLink to="/experience/">The full chronicle</ChapterLink>
          </p>
        </section>

        <section className="excerpt excerpt--works" aria-labelledby="works-title">
          <SectionHead id="works-title" kicker="From Chapter the Third" title="Selected Works" />
          <ol className="catalogue" role="list">
            {featuredProjects.map((project, index) => (
              <CatalogueEntry key={project.id} project={project} index={index} />
            ))}
          </ol>
          <p className="excerpt__more">
            <ChapterLink to="/projects/">The complete catalogue</ChapterLink>
          </p>
        </section>
      </div>

      {/* -------------------------------------------------- left, lower */}
      <aside className="study__side study__side--notes" aria-label="Interests and the story of the name">
        <SideBox title="Interests">
          <ul className="index-list index-list--italic" role="list">
            {skills.interests.map((interest) => (
              <li key={interest}>{interest}</li>
            ))}
          </ul>
        </SideBox>

        <SideBox title="Tools of the Trade">
          <ul className="index-list" role="list">
            {skills.stack.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </SideBox>

        <SideBox title="On the Name">
          <p className="sidebox__script" aria-hidden="true">{profile.alias}</p>
          <p className="sidebox__text">{nameOrigin.summary}</p>
          <p className="sidebox__more">
            <ChapterLink to="/about/">The whole story</ChapterLink>
          </p>
        </SideBox>

        <GlassPanel className="study__window" />
      </aside>

      {/* --------------------------------------------------------- right */}
      <aside className="study__side study__side--right" aria-label="Distinctions and curiosities">
        <SideBox title="Distinctions">
          <ul className="distinctions" role="list">
            {distinctions.map((distinction) => (
              <Distinction key={distinction.id} distinction={distinction} />
            ))}
          </ul>
        </SideBox>

        <SideBox title="Offices Held">
          <ul className="offices" role="list">
            {leadership.map((office) => (
              <li key={office.id}>
                <span className="offices__title">{office.title}</span>
                <span className="offices__org">{office.organisation}</span>
              </li>
            ))}
          </ul>
        </SideBox>

        <SideBox title="Societies">
          <ul className="index-list index-list--italic" role="list">
            {memberships.map((society) => (
              <li key={society.name}>{society.name}</li>
            ))}
          </ul>
        </SideBox>

        <SideBox title="Currently">
          <dl className="presently">
            {presently.map((item) => (
              <div className="presently__row" key={item.id}>
                <dt>{item.label}</dt>
                <dd>{item.value ?? <DraftNote>To be supplied.</DraftNote>}</dd>
              </div>
            ))}
          </dl>
        </SideBox>

        <SideBox title="Curiosities">
          <ul className="curios" role="list">
            {curiosities.slice(0, 4).map((curio) => (
              <li key={curio.id}>
                <span className="curios__label">{curio.label}</span>
                <span className="curios__note">{curio.note}</span>
              </li>
            ))}
          </ul>
          <p className="sidebox__more">
            <ChapterLink to="/beyond/">The cabinet</ChapterLink>
          </p>
        </SideBox>

        <SideBox title="Notices">
          <ul className="notices" role="list">
            {notices.map((notice) => (
              <li key={notice.id}>
                <span className="notices__date">
                  <DateRange start={notice.date} end={notice.date} />
                </span>
                <span className="notices__text">{notice.text}</span>
                {notice.draft && <DraftNote>Proposed entry; confirm or replace.</DraftNote>}
              </li>
            ))}
          </ul>
        </SideBox>

        <GlassPanel className="study__window" />
      </aside>
    </div>
  );
}
