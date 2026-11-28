import ChapterStub from './ChapterStub.jsx';
import { education } from '../data/education.js';
import { nameOrigin } from '../data/curiosities.js';

export default function About() {
  return (
    <ChapterStub pageId="about">
      <h2 className="chapter__subhead">Education</h2>
      <ul className="chapter__list" role="list">
        {education.map((entry) => (
          <li key={entry.id}>
            <strong>{entry.degree}</strong>
            {entry.minor && `, minor in ${entry.minor}`} · {entry.institution}
            {entry.expected && ` · expected ${entry.expected}`}
            {entry.status === 'intended' && ' · intended future degree'}
          </li>
        ))}
      </ul>
      <h2 className="chapter__subhead">{nameOrigin.title}</h2>
      {nameOrigin.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </ChapterStub>
  );
}
