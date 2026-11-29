import { pages } from '../data/pages.js';
import { profile } from '../data/profile.js';
import { resume } from '../data/links.js';
import { directory, elsewhere, letter, openTo } from '../data/correspondence.js';
import { publicUrl } from '../lib/site.js';
import { ChapterHead } from '../components/content/Headings.jsx';
import { ChapterLink } from '../components/content/Entries.jsx';
import { ExternalLink } from '../components/content/Text.jsx';
import { Marginalia } from '../components/ornament/Marginalia.jsx';
import { Ambience } from '../components/ornament/Ambience.jsx';

/**
 * Correspondence: a writing desk. One composition on dark walnut rather
 * than a stack of bands:
 *
 *   left    the title, then the letter on parchment (an old manuscript
 *           tucked behind it, burgundy roses laid across its lower corner),
 *           signed "Ericka Mae" in Pinyon and sealed with wax
 *   right   a small green cloth address book: the professional directory on
 *           a ruled leaf held by the brass clip (LinkedIn, GitHub; email
 *           and the résumé only once approved), then "Open to Connecting"
 *           and, apart, the personal accounts
 *
 * Every contact method is an ordinary link in the pre-rendered HTML.
 */
export default function Contact() {
  const page = pages.find((entry) => entry.id === 'contact');
  const entries = [
    ...(profile.email ? [{ id: 'email', label: 'Email', href: `mailto:${profile.email}`, display: profile.email, purpose: 'For anything longer than a message.' }] : []),
    ...directory,
  ];

  return (
    <div className="desk ambient-host">
      <Ambience light="high" />
      <div className="desk__letter-side">
        <ChapterHead page={page} />
        <div className="desk__letter">
          <Marginalia art="manuscript" sizes="15rem" className="desk__manuscript" />
          <article className="letter-sheet paper" aria-label="A letter to visitors">
            <p className="letter-sheet__greeting">{letter.greeting}</p>
            {letter.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="letter-sheet__closing">{letter.closing}</p>
            <p className="letter-sheet__signoff">
              <span className="handwritten letter-sheet__signature">{profile.signature}</span>
              <Marginalia art="seal" sizes="4rem" className="letter-sheet__seal" />
            </p>
          </article>
          <Marginalia art="roses" sizes="10rem" className="desk__roses" />
        </div>
      </div>

      <aside className="address-book surface-cloth" aria-labelledby="directory-title">
        <div className="address-book__leaf paper-sheet">
          <Marginalia art="clip" sizes="4.25rem" className="address-book__clip" />
          <h2 className="address-book__title" id="directory-title">Where to Reach Me</h2>
          <ul className="address-book__entries" role="list">
            {entries.map((entry) => (
              <li className="address-entry" key={entry.id}>
                <p className="address-entry__label">{entry.label}</p>
                {entry.purpose && <p className="address-entry__purpose">{entry.purpose}</p>}
                {entry.id === 'email' ? (
                  <a className="address-entry__link" href={entry.href}>{entry.display}</a>
                ) : (
                  <ExternalLink className="address-entry__link" href={entry.href}>
                    Visit {entry.label} <span className="address-entry__mark" aria-hidden="true">→</span>
                  </ExternalLink>
                )}
              </li>
            ))}
            {resume.publicSafe && (
              <li className="address-entry">
                <p className="address-entry__label">{resume.label}</p>
                <a className="address-entry__link" href={publicUrl(resume.file)} target="_blank" rel="noopener">
                  Read my résumé<span className="visually-hidden"> (PDF, opens in a new tab)</span>
                </a>
              </li>
            )}
          </ul>
        </div>

        <section className="address-book__note" aria-labelledby="open-title">
          <h2 className="address-book__subtitle" id="open-title">Open to Connecting</h2>
          <p>I’m always glad to talk about:</p>
          <ul className="address-book__topics" role="list">
            {openTo.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        </section>

        {elsewhere.length > 0 && (
          <section className="address-book__elsewhere" aria-labelledby="elsewhere-title">
            <h2 className="address-book__subtitle" id="elsewhere-title">Elsewhere</h2>
            <ul role="list">
              {elsewhere.map((link) => (
                <li key={link.id}>
                  <ExternalLink href={link.href}>{link.label}</ExternalLink>
                </li>
              ))}
            </ul>
          </section>
        )}
      </aside>

      <p className="chapter-turn desk__turn">
        <ChapterLink to="/">Return to the Study</ChapterLink>
      </p>

    </div>
  );
}
