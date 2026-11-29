import { pages } from '../data/pages.js';
import { additionalEmployment, chronicleIntro, leadership, memberships, positions } from '../data/experience.js';
import { distinctions } from '../data/distinctions.js';
import { ChapterHead, SectionHeader } from '../components/content/Headings.jsx';
import { ChapterLink } from '../components/content/Entries.jsx';
import { DateRange } from '../components/content/Text.jsx';
import { Marginalia } from '../components/ornament/Marginalia.jsx';
import { PhotoAlbum } from '../components/content/Album.jsx';
import { photos } from '../data/photos.js';

const ENTRIES = [
  { id: 'technical', label: 'Cybersecurity & technical' },
  { id: 'additional', label: 'Additional experience' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'competitions', label: 'Competitions' },
];

/** Dates in the timeline column */
function When({ start, end, date }) {
  return (
    <p className="record__when">
      {date ? <time dateTime={date.iso}>{date.label}</time> : start ? <DateRange start={start} end={end} /> : null}
    </p>
  );
}

/**
 * The Professional Chronicle: an antique record of professional work,
 * arranged for scanning. Five parts on alternating materials:
 *
 *   opening       introduction and an index card                          (leather)
 *   technical     the GRC role on a ruled ledger sheet: its duties grouped by
 *                 function, its figures, the ribbon and key; two notes with
 *                 photographs beneath; the internship as a plain entry     (green cloth)
 *   additional    condensed rows of other employment                       (leather)
 *   leadership    Girls Who Code first, with a photograph; the recruitment
 *                 logistics role clipped as a working sheet; memberships    (green cloth)
 *   competitions  results with what the work involved, two with their team or
 *                 award photograph, heralded by the rabbit                 (dark leather)
 *
 * Dates sit in a restrained timeline column; nothing essential is hidden.
 */
export default function Experience() {
  const page = pages.find((entry) => entry.id === 'experience');
  const [grc, ...otherPositions] = positions;
  const [featuredRole, ...otherRoles] = leadership;

  return (
    <div className="chronicle-page">
      {/* ------------------------------------------------------- opening */}
      <div className="xp-opening surface-leather">
        <div>
          <ChapterHead page={page} />
          <p className="xp-opening__intro">{chronicleIntro}</p>
        </div>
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

      {/* ----------------------------------------------------- technical */}
      <section id="technical" className="xp-section surface-cloth" aria-labelledby="technical-title">
        <SectionHeader id="technical-title" kicker="Employment" title="Cybersecurity & Technical Experience" />
        <div className="timeline">
          <article className="record record--feature" aria-labelledby="grc-title">
            <When start={grc.start} end={grc.end} />
            <div className="record__body">
              <div className="record__sheet paper-sheet">
                <p className="record__kind">{grc.kind}</p>
                <h3 className="record__title" id="grc-title">{grc.title}</h3>
                <p className="record__rank">{grc.rank}</p>
                <p className="record__org">{grc.organisation} · {grc.location}</p>
                <div className="record__columns">
                  <div className="record__work">
                    <p className="record__overview">{grc.overview}</p>
                    <dl className="duty-groups">
                      {grc.dutyGroups.map((group) => (
                        <div className="duty-group" key={group.title}>
                          <dt className="duty-group__title">{group.title}</dt>
                          <dd className="duty-group__duties">
                            <ul className="record__duties">
                              {group.duties.map((duty) => (
                                <li key={duty}>{duty}</li>
                              ))}
                            </ul>
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <dl className="record__tallies" aria-label="Figures to date">
                    {grc.tallies.map((tally) => (
                      <div key={tally.label}>
                        <dt>{tally.label}</dt>
                        <dd>{tally.figure}+</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
              <Marginalia art="ribbon" className="record__ribbon" />
            </div>
            {grc.supplements
              ?.map((note) => ({ ...note, shots: note.photos.map((id) => photos[id]).filter(Boolean) }))
              .filter((note) => note.shots.length > 0)
              .map((note) => (
                <aside className={`outreach outreach--${note.id}`} key={note.id} aria-labelledby={`${note.id}-title`}>
                  <div className="outreach__note">
                    <h4 className="outreach__title" id={`${note.id}-title`}>{note.title}</h4>
                    {note.text.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  <PhotoAlbum
                    photos={note.shots}
                    label={note.title}
                    className="album--outreach"
                    sizes={(index) => (index === 0 ? '(max-width: 47.99em) 80vw, 15rem' : '(max-width: 47.99em) 80vw, 17rem')}
                  />
                </aside>
              ))}
          </article>

          {otherPositions.map((position) => (
            <article className="record" key={position.id} aria-labelledby={`${position.id}-title`}>
              <When start={position.start} end={position.end} />
              <div className="record__body">
                <p className="record__kind">{position.kind}</p>
                <h3 className="record__title" id={`${position.id}-title`}>{position.title}</h3>
                <p className="record__org">{position.organisation} · {position.location}</p>
                <ul className="record__duties">
                  {position.duties.map((duty) => (
                    <li key={duty}>{duty}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------- additional */}
      <section id="additional" className="xp-section surface-leather" aria-labelledby="additional-title">
        <SectionHeader id="additional-title" kicker="Employment" title="Additional Experience" />
        <ul className="ledger-rows" role="list">
          {additionalEmployment.map((job) => (
            <li className="ledger-rows__row" key={job.id}>
              <When start={job.start} end={job.end} />
              <div>
                <h3 className="ledger-rows__title">
                  {job.title} <span className="ledger-rows__org">· {job.organisation}, {job.location}</span>
                </h3>
                <p className="ledger-rows__summary">{job.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------------------------------------------------- leadership */}
      <section id="leadership" className="xp-section surface-cloth" aria-labelledby="leadership-title">
        <SectionHeader id="leadership-title" kicker="Leadership" title="Leadership & Operational Experience" />
        <div className="timeline">
          <article className="record record--lead" aria-labelledby={`${featuredRole.id}-title`}>
            <When start={featuredRole.start} end={featuredRole.end} />
            <div className={photos[featuredRole.photo] ? 'record__body record__body--photo' : 'record__body'}>
              <div className="record__text">
                <h3 className="record__title" id={`${featuredRole.id}-title`}>{featuredRole.title}</h3>
                <p className="record__org record__org--lead">{featuredRole.organisation} · {featuredRole.detail}</p>
                <p className="record__summary">{featuredRole.summary}</p>
              </div>
              {photos[featuredRole.photo] && (
                <PhotoAlbum
                  photos={[photos[featuredRole.photo]]}
                  label={`${featuredRole.organisation}: a photograph`}
                  className="album--single record__keepsake record__keepsake--lead"
                  sizes="(max-width: 47.99em) 85vw, 19rem"
                />
              )}
            </div>
          </article>

          {otherRoles.map((role) => (
            <article className={`record${role.strengths ? ' record--worksheet' : ''}`} key={role.id} aria-labelledby={`${role.id}-title`}>
              <When start={role.start} end={role.end} />
              <div className="record__body">
                {role.strengths ? (
                  <div className={photos[role.photo] ? 'record__pair' : undefined}>
                  <div className="record__sheet record__sheet--clipped paper-sheet">
                    <Marginalia art="clip" sizes="4.25rem" className="record__clip" />
                    <h3 className="record__title" id={`${role.id}-title`}>{role.title}</h3>
                    <p className="record__org">{role.organisation} · {role.detail}</p>
                    <p className="record__summary">{role.summary}</p>
                    <ul className="record__strengths" role="list" aria-label="Skills applied">
                      {role.strengths.map((strength) => (
                        <li key={strength}>{strength}</li>
                      ))}
                    </ul>
                  </div>
                  {photos[role.photo] && (
                    <PhotoAlbum
                      photos={[photos[role.photo]]}
                      label={`${role.organisation}: ${role.title}`}
                      className="album--single record__photo"
                      sizes="(max-width: 47.99em) 85vw, 19rem"
                    />
                  )}
                  </div>
                ) : (
                  <>
                    <h3 className="record__title" id={`${role.id}-title`}>{role.title}</h3>
                    <p className="record__org">{[role.organisation, role.detail].filter(Boolean).join(' · ')}</p>
                    <p className="record__summary">{role.summary}</p>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>

        <h3 className="xp-memberships__title">Memberships</h3>
        <div className="xp-memberships__layout">
        <ul className="xp-memberships" role="list">
          {memberships.map((membership) => (
            <li key={membership.id}>
              <p className="xp-memberships__name">
                {membership.name}
                {membership.detail && <span className="xp-memberships__detail"> · {membership.detail}</span>}
              </p>
              <p className="xp-memberships__role">
                {membership.role}
                {membership.start && <> · since {membership.start.label}</>}
              </p>
              {membership.summary && <p className="xp-memberships__summary">{membership.summary}</p>}
            </li>
          ))}
        </ul>
        {memberships.filter((membership) => photos[membership.photo]).map((membership) => (
          <aside className="xp-memberships__keepsake" key={membership.id} aria-label={`${membership.name}: a photograph`}>
            <PhotoAlbum photos={[photos[membership.photo]]} label={membership.name} className={`album--single${membership.philanthropy ? " album--title-only" : ""}`} sizes="(max-width: 47.99em) 85vw, 20rem" />
            {membership.philanthropy && (
              <dl className="philanthropy paper-sheet">
                <dt className="philanthropy__event">{membership.philanthropy.event}</dt>
                <dd className="philanthropy__figure">{membership.philanthropy.figure}</dd>
                <dd className="philanthropy__text">{membership.philanthropy.text}</dd>
              </dl>
            )}
            <p className="xp-memberships__album">
              <ChapterLink to="/beyond/#album-zeta-tau-alpha">More in the Cabinet of Curiosities</ChapterLink>
            </p>
          </aside>
        ))}
        </div>
      </section>

      {/* -------------------------------------------------- competitions */}
      <section id="competitions" className="xp-section xp-competitions surface-leather surface-leather--deep" aria-labelledby="competitions-title">
        <Marginalia art="rabbit" sizes="8rem" className="xp-competitions__herald" />
        <SectionHeader id="competitions-title" kicker="Competitions" title="Competitions & Distinctions" />
        <div className="timeline">
          {distinctions.map((competition) => (
            <article className="record" key={competition.id} aria-labelledby={`${competition.id}-title`}>
              <When date={competition.date} />
              <div className={photos[competition.photo] ? 'record__body record__body--photo' : 'record__body'}>
                <div className="record__text">
                  <h3 className="record__title" id={`${competition.id}-title`}>{competition.event}</h3>
                  <p className="record__award">
                    {competition.title}
                    {competition.detail && <span className="record__award-detail"> · {competition.detail}</span>}
                  </p>
                  <ul className="record__duties">
                    {competition.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
                {photos[competition.photo] && (
                  <PhotoAlbum
                    photos={[photos[competition.photo]]}
                    label={`${competition.event}: a photograph`}
                    className="album--single album--title-only record__keepsake"
                    sizes="(max-width: 47.99em) 80vw, 15rem"
                  />
                )}
              </div>
            </article>
          ))}
        </div>
        <p className="chapter-turn">
          <ChapterLink to="/projects/">Chapter III · Selected Works</ChapterLink>
        </p>
      </section>
    </div>
  );
}
