import { pages } from '../data/pages.js';
import { profile } from '../data/profile.js';
import { courseAreas, coursework, education, skills } from '../data/education.js';
import { leadership, memberships } from '../data/experience.js';
import { nameOrigin } from '../data/curiosities.js';
import { photos } from '../data/photos.js';
import { ChapterHead, SectionHeader } from '../components/content/Headings.jsx';
import { ChapterLink } from '../components/content/Entries.jsx';
import { DraftNote } from '../components/content/Text.jsx';
import { Marginalia } from '../components/ornament/Marginalia.jsx';
import { MountedPhoto } from '../components/ornament/Ornaments.jsx';
import emblem160 from '../assets/img/brand/emblem-tinfish-160.webp';
import emblem480 from '../assets/img/brand/emblem-tinfish-480.webp';

/* The journal's entries, in order (also the "In this chapter" index) */
const ENTRIES = [
  { id: 'education', label: 'Education' },
  { id: 'interests', label: 'Interests and tools' },
  { id: 'name-story', label: 'Why “mini tinfish”?' },
  { id: 'societies', label: 'Societies' },
];

/**
 * Behind the Folio: a personal journal, in five entries on alternating
 * materials so academic, technical, personal and community matters read as
 * distinct pages of the same book.
 *
 *   opening    introduction, an index of the chapter, and a mounted photograph
 *              with a manuscript tucked behind and a fern laid across it  (leather)
 *   academic   the degree on a transcript leaf, the intended MS clipped on a
 *              torn note, and the coursework in an expandable list        (green cloth)
 *   technical  interests, and tools by category on a ruled leaf          (leather)
 *   personal   the whole mini tinfish story, with the fish in the margin  (dark leather)
 *   community  societies and offices, with a photograph resting on lace   (green cloth)
 */
export default function About() {
  const page = pages.find((entry) => entry.id === 'about');
  const degree = education.find((entry) => entry.id === 'bs-it');
  const masters = education.find((entry) => entry.id === 'ms-ism');
  const courseGroups = courseAreas
    .map((area) => ({ area, courses: coursework.filter((course) => course.area === area) }))
    .filter((group) => group.courses.length > 0);
  const societies = [
    ...leadership.map((office) => ({ name: office.organisation, role: office.title })),
    ...memberships.map((society) => ({
      name: society.name,
      role: society.since ? `Member since ${society.since}` : null,
      note: society.summary,
    })),
  ];

  return (
    <div className="about">
      {/* ------------------------------------------------------- opening */}
      <div className="about-opening surface-leather">
        <div className="about-opening__text">
          <ChapterHead page={page} />
          <p className="about-opening__lede drop-cap">{profile.about[0]}</p>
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
          <article className="transcript paper-sheet" aria-labelledby="degree-title">
            <p className="transcript__institution">{degree.institution}</p>
            <h3 className="transcript__degree" id="degree-title">{degree.degree}</h3>
            <p className="transcript__minor">Minor in {degree.minor}</p>
            <dl className="transcript__facts">
              <div>
                <dt>Expected graduation</dt>
                <dd>{degree.expected}</dd>
              </div>
            </dl>
            {degree.honours?.length > 0 && (
              <>
                <h4 className="transcript__subhead">Honours</h4>
                <ul className="transcript__honours" role="list">
                  {degree.honours.map((honour) => (
                    <li key={honour}>{honour}</li>
                  ))}
                </ul>
                {!degree.honoursConfirmed && <DraftNote>Honours from the previous site, awaiting confirmation.</DraftNote>}
              </>
            )}
          </article>

          <aside className="looking-ahead" aria-labelledby="ahead-title">
            <Marginalia art="clip" sizes="4.5rem" className="looking-ahead__clip" />
            <div className="looking-ahead__note paper">
              <h3 className="looking-ahead__label" id="ahead-title">Looking ahead</h3>
              <p className="looking-ahead__degree">{masters.degree}</p>
              <p className="looking-ahead__status">{masters.institution} · intended future degree</p>
              <p className="looking-ahead__words">{profile.about[1]}</p>
            </div>
          </aside>
        </div>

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
                      {course.inProgress && (
                        <span className="course__status">
                          in progress{course.statusConfirmed === false && ' (status awaiting confirmation)'}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </details>
      </section>

      {/* ----------------------------------------------------- technical */}
      <section id="interests" className="about-technical surface-leather" aria-labelledby="interests-title">
        <SectionHeader id="interests-title" kicker="Technical" title="Interests and Tools" />
        <div className="about-technical__grid">
          <div className="interests">
            <h3 className="interests__title">Interests</h3>
            <ul className="interests__list" role="list">
              {skills.interests.map((interest) => (
                <li key={interest}>{interest}</li>
              ))}
            </ul>
          </div>
          <div className="toolbook paper-sheet">
            <h3 className="toolbook__title">Tools</h3>
            <dl className="toolbook__list">
              {skills.groups.map((group) => (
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
      <section id="name-story" className="about-story surface-leather surface-leather--deep" aria-labelledby="story-title">
        <div className="about-story__text">
          <SectionHeader id="story-title" kicker="Personal" title={nameOrigin.title} />
          <p className="about-story__subhead">{nameOrigin.subhead}</p>
          {nameOrigin.paragraphs.map((paragraph) => (
            <p className="about-story__paragraph" key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="about-story__margin" aria-hidden="true">
          <img
            className="about-story__fish"
            src={emblem480}
            srcSet={`${emblem160} 160w, ${emblem480} 480w`}
            sizes="11rem"
            width="480"
            height="224"
            alt=""
            loading="lazy"
          />
          <p className="handwritten about-story__signature">{profile.alias}</p>
          <p className="handwritten about-story__quote">…and it felt right to keep it.</p>
        </div>
      </section>

      {/* ----------------------------------------------------- community */}
      <section id="societies" className="about-community surface-cloth" aria-labelledby="societies-title">
        <SectionHeader id="societies-title" kicker="Community" title="Societies" />
        <div className="about-community__grid">
          <ul className="societies" role="list">
            {societies.map((society) => (
              <li className="society" key={society.name}>
                <p className="society__name">{society.name}</p>
                {society.role && <p className="society__role">{society.role}</p>}
                {society.note && <p className="society__note">{society.note}</p>}
              </li>
            ))}
          </ul>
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
