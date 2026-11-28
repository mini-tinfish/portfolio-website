import ChapterStub from './ChapterStub.jsx';
import { leadership, positions } from '../data/experience.js';
import { distinctions } from '../data/distinctions.js';
import { DateRange } from '../components/content/Text.jsx';

export default function Experience() {
  return (
    <ChapterStub pageId="experience">
      <h2 className="chapter__subhead">Professional Experience</h2>
      <ul className="chapter__list" role="list">
        {positions.map((position) => (
          <li key={position.id}>
            <strong>{position.title}</strong>
            {position.rank && `, ${position.rank}`} · {position.organisation} ·{' '}
            <DateRange start={position.start} end={position.end} />
          </li>
        ))}
      </ul>
      <h2 className="chapter__subhead">Leadership</h2>
      <ul className="chapter__list" role="list">
        {leadership.map((office) => (
          <li key={office.id}>
            <strong>{office.title}</strong> · {office.organisation}
          </li>
        ))}
      </ul>
      <h2 className="chapter__subhead">Awards</h2>
      <ul className="chapter__list" role="list">
        {distinctions.map((distinction) => (
          <li key={distinction.id}>
            <strong>{distinction.title}</strong> · {distinction.event}
            {distinction.detail && ` · ${distinction.detail}`}
          </li>
        ))}
      </ul>
    </ChapterStub>
  );
}
