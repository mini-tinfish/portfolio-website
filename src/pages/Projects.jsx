import ChapterStub from './ChapterStub.jsx';
import { projects } from '../data/projects.js';

export default function Projects() {
  return (
    <ChapterStub pageId="projects">
      <h2 className="chapter__subhead">The catalogue</h2>
      <ul className="chapter__list" role="list">
        {projects.map((project) => (
          <li key={project.id}>
            <strong>{project.title}</strong>
            {project.kind && ` · ${project.kind}`}
            {project.featured && ' · featured'}
          </li>
        ))}
      </ul>
    </ChapterStub>
  );
}
