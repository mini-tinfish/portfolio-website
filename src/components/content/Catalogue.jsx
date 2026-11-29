import { useEffect, useId, useState } from 'react';
import { categories, plateNumeral, projects } from '../../data/projects.js';
import { awardFor, ProjectLinks, projectMeta } from './Works.jsx';

const labelFor = Object.fromEntries(categories.map((category) => [category.id, category.label]));
const countIn = (id) => projects.filter((project) => project.categories.includes(id)).length;

/* Everything a search should look through, lower-cased once. */
const haystacks = Object.fromEntries(
  projects.map((project) => [
    project.id,
    [project.title, project.kind, project.brief ?? project.summary, ...(project.materials ?? []), ...project.categories.map((id) => labelFor[id])]
      .filter(Boolean)
      .join(' ')
      .toLowerCase(),
  ]),
);

/**
 * The complete catalogue: every work as a numbered index entry.
 *
 * All entries are in the pre-rendered HTML. The filter (by subject) and the
 * search are a progressive enhancement: they stay hidden until JavaScript is
 * running, so without it the full catalogue simply reads top to bottom.
 */
export default function Catalogue() {
  const id = useId();
  const [enhanced, setEnhanced] = useState(false);
  const [subject, setSubject] = useState('all');
  const [query, setQuery] = useState('');
  useEffect(() => setEnhanced(true), []);

  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches = (project) =>
    (subject === 'all' || project.categories.includes(subject)) &&
    terms.every((term) => haystacks[project.id].includes(term));
  const shown = enhanced ? projects.filter(matches).length : projects.length;
  const reset = () => {
    setSubject('all');
    setQuery('');
  };

  return (
    <>
      <form className="finder paper-sheet" hidden={!enhanced} role="search" aria-label="Catalogue" onSubmit={(event) => event.preventDefault()}>
        <fieldset className="finder__subjects">
          <legend className="finder__legend">Filed under</legend>
          {[{ id: 'all', label: 'All works' }, ...categories].map((category) => (
            <label className="finder__subject" key={category.id}>
              <input
                type="radio"
                name={`${id}-subject`}
                value={category.id}
                checked={subject === category.id}
                onChange={() => setSubject(category.id)}
              />
              <span>
                {category.label} <span className="finder__count">{category.id === 'all' ? projects.length : countIn(category.id)}</span>
              </span>
            </label>
          ))}
        </fieldset>
        <div className="finder__search">
          <label className="finder__legend" htmlFor={`${id}-search`}>
            Search the catalogue
          </label>
          <input
            id={`${id}-search`}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="e.g. Python, VBA, React"
            autoComplete="off"
          />
        </div>
      </form>

      <p className="catalogue__status" role="status" hidden={!enhanced}>
        {shown === projects.length ? `Showing all ${shown} works.` : `Showing ${shown} of ${projects.length} works.`}
        {shown > 0 && shown < projects.length && (
          <>
            {' '}
            <button type="button" className="catalogue__reset" onClick={reset}>
              Show all
            </button>
          </>
        )}
      </p>

      <ol className="catalogue__list" role="list">
        {projects.map((project, index) => {
          const award = awardFor(project);
          return (
            <li className="entry" key={project.id} hidden={enhanced && !matches(project)}>
              <p className="entry__number" aria-hidden="true">
                <span className="entry__no">No.</span>
                {String(index + 1).padStart(2, '0')}
              </p>
              <article className="entry__body" aria-labelledby={`entry-${project.id}`}>
                <h3 className="entry__title" id={`entry-${project.id}`}>
                  {project.title}
                  {project.plate && <span className="entry__plate"> · Plate {plateNumeral(project)}</span>}
                </h3>
                {projectMeta(project) && <p className="entry__meta">{projectMeta(project)}</p>}
                {award && <p className="entry__award">{award.title} · {award.event}</p>}
                {(project.brief ?? project.summary) && <p className="entry__summary">{project.brief ?? project.summary}</p>}
                {project.materials?.length > 0 && <p className="entry__materials">{project.materials.join(' · ')}</p>}
                <p className="entry__filed">
                  <span className="entry__filed-label">Filed under</span>{' '}
                  {project.categories.map((id, i) => (
                    <span className="entry__subject" key={id}>
                      {labelFor[id]}
                      {i < project.categories.length - 1 && ', '}
                    </span>
                  ))}
                </p>
                <ProjectLinks project={project} className="entry__links" />
              </article>
            </li>
          );
        })}
      </ol>
      {enhanced && shown === 0 && (
        <p className="catalogue__empty">
          No works match that search.{' '}
          <button type="button" className="catalogue__reset" onClick={reset}>
            Show all works
          </button>
        </p>
      )}
    </>
  );
}
