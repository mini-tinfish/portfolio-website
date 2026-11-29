import { pages } from '../data/pages.js';
import { profile } from '../data/profile.js';
import { courseAreas, coursework, education, skills } from '../data/education.js';
import { leadership, memberships } from '../data/experience.js';
import { curiosities } from '../data/curiosities.js';
import { photos } from '../data/photos.js';
import { cabinetContents, travels } from '../data/cabinet.js';
import { Link } from 'react-router';
import { PhotoAlbum } from '../components/content/Album.jsx';
import { ChapterHead, SectionHeader } from '../components/content/Headings.jsx';
import { ChapterLink } from '../components/content/Entries.jsx';
import { DateRange } from '../components/content/Text.jsx';
import { Marginalia } from '../components/ornament/Marginalia.jsx';
import { MountedPhoto } from '../components/ornament/Ornaments.jsx';
import { Ambience } from '../components/ornament/Ambience.jsx';

/* The journal's entries, in order (also the "In this chapter" index) */
const ENTRIES = [
  { id: 'education', label: 'Education' },
  { id: 'interests', label: 'Interests and tools' },
  { id: 'personal', label: 'Personal interests' },
  { id: 'involvement', label: 'Leadership & involvement' },
];

/**
 * Behind the Folio: a personal journal in five entries on alternating
 * materials, so academic, technical, personal and community matters read
 * as distinct pages of the same book.
 *
 *   opening      introduction, an index of the chapter, a mounted photograph
 *                with a manuscript tucked behind and a fern slipped under it (leather)
 *   academic     a small collection of academic records: the degree and
 *                honours on a transcript leaf; beside it the intended MS on a
 *                clipped note and the study-abroad programme as an album leaf
 *                with its photograph; coursework in an expandable list       (green cloth)
 *   technical    interests on a ruled card laid over the ruled leaf of tools (leather)
 *   personal     pastimes in brief, each pointing to the Cabinet, signed,
 *                with a pressed flower                                       (dark leather)
 *   involvement  a short overview of leadership and memberships, with a
 *                photograph resting on lace (details on the Experience page)  (green cloth)
 */
export default function About() {
  const page = pages.find((entry) => entry.id === 'about');
  const degree = education.find((entry) => entry.id === 'bs-it');
  const masters = education.find((entry) => entry.id === 'ms-ism');
  const courseGroups = courseAreas
    .map((area) => ({ area, courses: coursework.filter((course) => course.area === area) }))
    .filter((group) => group.courses.length > 0);

  return (
    <div className="about">
      {/* ------------------------------------------------------- opening */}
      <div className="about-opening surface-leather ambient-host">
        <Ambience dust="quiet" light="window" />
        <div className="about-opening__text">
          <ChapterHead page={page} />
          {profile.about.map((paragraph, index) => (
            <p className={index === 0 ? 'about-opening__lede drop-cap' : 'about-opening__text-para'} key={paragraph}>
              {paragraph}
            </p>
          ))}
          <nav className="journal-index paper-sheet" aria-label="In this chapter">
            <p className="journal-index__title">In this chapter</p>
            <ol className="journal-index__list" role="list">
              {ENTRIES.map((entry) => (
                <li key={entry.id}>
                  <a href={`#${entry.id}`}>{entry.label}</a>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        <div className="about-opening__keepsake">
          <Marginalia art="manuscript" sizes="13rem" className="about-opening__manuscript" />
          <MountedPhoto photo={photos['wind-ensemble']} sizes="(max-width: 47.99em) 80vw, 19rem" />
          <Marginalia art="fern" sizes="8rem" className="about-opening__fern" />
        </div>
      </div>

      {/* ------------------------------------------------------ academic */}
      <section id="education" className="about-academic surface-cloth" aria-labelledby="education-title">
        <SectionHeader id="education-title" kicker="Academic" title="Education" />
        <div className="about-academic__grid">
          <div className="about-academic__main">
            <article className="transcript paper-sheet" aria-labelledby="degree-title">
              <p className="transcript__institution">{degree.institution}</p>
              <h3 className="transcript__degree" id="degree-title">{degree.degree}</h3>
              <p className="transcript__minor">Minor in {degree.minor}</p>
              <dl className="transcript__facts">
                <div>
                  <dt>GPA</dt>
                  <dd>{degree.gpa}</dd>
                </div>
                <div>
                  <dt>Expected graduation</dt>
                  <dd>{degree.expected}</dd>
                </div>
              </dl>
              <h4 className="transcript__subhead">Academic honours</h4>
              <ul className="transcript__honours" role="list">
                {degree.honours.map((honour) => (
                  <li key={honour.term}>
                    <span className="transcript__term">{honour.term}</span> {honour.title}
                  </li>
                ))}
              </ul>
            </article>

            <details className="coursework">
              <summary className="coursework__summary">
                <h3 className="coursework__title">Coursework</h3>
                <span className="coursework__count">
                  {coursework.length} courses at {degree.institution}
                </span>
                <span className="coursework__toggle" aria-hidden="true" />
              </summary>
              <div className="coursework__groups">
                {courseGroups.map((group) => (
                  <section className="course-group" key={group.area} aria-label={`${group.area} coursework`}>
                    <h4 className="course-group__title">{group.area}</h4>
                    <ul className="course-group__list" role="list">
                      {group.courses.map((course) => (
                        <li className="course" key={course.code}>
                          <span className="course__code">{course.code}</span>
                          <span className="course__title">{course.title}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </details>
          </div>

          <div className="about-academic__side">
            <aside className="looking-ahead" aria-labelledby="ahead-title">
              <Marginalia art="clip" sizes="4.5rem" className="looking-ahead__clip" />
              <div className="looking-ahead__note paper">
                <h3 className="looking-ahead__label" id="ahead-title">Looking ahead</h3>
                <p className="looking-ahead__degree">{masters.degree}</p>
                <p className="looking-ahead__status">{masters.institution}</p>
                <p className="looking-ahead__words">An intended future degree, to follow the B.S. in Information Technology.</p>
              </div>
            </aside>

            {photos.abroad5 && (
              <aside className="abroad-leaf paper-sheet" aria-labelledby="abroad-note-title">
                <p className="abroad-leaf__kicker">Study abroad</p>
                <h3 className="abroad-leaf__title" id="abroad-note-title">{travels.programme}</h3>
                <p className="abroad-leaf__dates">{travels.dates.label}</p>
                <PhotoAlbum
                  photos={[photos.abroad5]}
                  label="Study abroad"
                  className="album--single abroad-leaf__photo"
                  sizes="(max-width: 47.99em) 80vw, 22rem"
                />
                <p className="abroad-leaf__link">
                  <ChapterLink to="/beyond/#travels">The travel journal and album</ChapterLink>
                </p>
              </aside>
            )}
          </div>
        </div>


      </section>

      {/* ----------------------------------------------------- technical */}
      <section id="interests" className="about-technical surface-leather" aria-labelledby="interests-title">
        <SectionHeader id="interests-title" kicker="Technical" title="Interests and Tools" />
        <div className="about-technical__grid">
          <div className="interests paper-sheet">
            <h3 className="interests__title">Interests</h3>
            <ul className="interests__list" role="list">
              {skills.interests.map((interest) => (
                <li key={interest}>{interest}</li>
              ))}
            </ul>
          </div>
          <div className="toolbook paper-sheet">
            <h3 className="toolbook__title">Tools and technologies</h3>
            <dl className="toolbook__list">
              {[...skills.groups, { id: 'practice', ...skills.practice }].map((group) => (
                <div className="toolbook__row" key={group.id}>
                  <dt>{group.label}</dt>
                  <dd>{group.items.join(' · ')}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ personal */}
      <section id="personal" className="about-personal surface-leather surface-leather--deep" aria-labelledby="personal-title">
        <div className="about-personal__text">
          <SectionHeader id="personal-title" kicker="Personal" title="Away from the Desk" />
          {/* In brief: the full stories are in the Cabinet of Curiosities */}
          <ul className="pastimes" role="list">
            {curiosities.map((curio) => (
              <li className="pastime" key={curio.id}>
                <Link className="pastime__link" to={`/beyond/#${curio.cabinet}`}>
                  {curio.label}
                  <span className="visually-hidden">
                    {' '}(in {cabinetContents.find((entry) => entry.id === curio.cabinet)?.label})
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="about-personal__more">
            <ChapterLink to="/beyond/">More in the Cabinet of Curiosities</ChapterLink>
          </p>
        </div>
        <div className="about-personal__margin" aria-hidden="true">
          <Marginalia art="flower" sizes="10rem" className="about-personal__flower" />
          <p className="handwritten about-personal__signature">{profile.signature}</p>
        </div>
      </section>

      {/* --------------------------------------------------- involvement */}
      <section id="involvement" className="about-community surface-cloth" aria-labelledby="involvement-title">
        <SectionHeader
          id="involvement-title"
          kicker="Community"
          title="Leadership & Involvement"
          link={{ to: '/experience/#leadership', label: 'Full details in the Chronicle' }}
        />
        <div className="about-community__grid">
          <div>
            <h3 className="involvement__heading">Leadership and operational roles</h3>
            <ul className="societies" role="list">
              {leadership.map((role) => (
                <li className="society" key={role.id}>
                  <p className="society__name">{role.organisation}</p>
                  <p className="society__role">
                    {role.title}
                    {role.start && (
                      <span className="society__dates"> · <DateRange start={role.start} end={role.end} /></span>
                    )}
                  </p>
                </li>
              ))}
            </ul>
            <h3 className="involvement__heading">Memberships</h3>
            <ul className="memberships" role="list">
              {memberships.map((membership) => (
                <li key={membership.id}>
                  <span className="memberships__name">{membership.name}</span>
                  <span className="memberships__role">
                    {membership.role}
                    {membership.start && <> · since {membership.start.label}</>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="about-community__keepsake">
            <Marginalia art="lace" sizes="24rem" className="about-community__lace" />
            <MountedPhoto photo={photos['gwc-board']} sizes="(max-width: 47.99em) 90vw, 22rem" />
          </div>
        </div>
        <p className="chapter-turn">
          <ChapterLink to="/experience/">Chapter II · The Professional Chronicle</ChapterLink>
        </p>
      </section>
    </div>
  );
}
