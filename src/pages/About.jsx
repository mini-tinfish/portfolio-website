import ChapterStub from './ChapterStub.jsx';
import { education, skills } from '../data/education.js';
import { memberships } from '../data/experience.js';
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
      <h2 className="chapter__subhead">Interests</h2>
      <p>{skills.interests.join(' · ')}</p>
      <h2 className="chapter__subhead">Tools</h2>
      <p>{skills.stack.join(' · ')}</p>
      <h2 className="chapter__subhead">Societies</h2>
      <p>{memberships.map((society) => society.name).join(' · ')}</p>
    </ChapterStub>
  );
}
