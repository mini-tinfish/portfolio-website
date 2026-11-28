import ChapterStub from './ChapterStub.jsx';
import { links } from '../data/links.js';
import { DraftNote, ExternalLink } from '../components/content/Text.jsx';

export default function Contact() {
  return (
    <ChapterStub pageId="contact">
      <h2 className="chapter__subhead">Where to find me</h2>
      <ul className="chapter__list" role="list">
        {links.map((link) => (
          <li key={link.id}>
            <strong>{link.label}</strong> · <ExternalLink href={link.href}>{link.handle}</ExternalLink>
          </li>
        ))}
      </ul>
      <DraftNote>Email address to be confirmed before a working link is added.</DraftNote>
    </ChapterStub>
  );
}
