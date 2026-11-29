import { Link } from 'react-router';
import { profile } from '../../data/profile.js';
import { links, resume } from '../../data/links.js';
import { COPYRIGHT_YEAR, publicUrl } from '../../lib/site.js';
import { ExternalLink } from '../content/Text.jsx';
import { AmbienceToggle } from '../ornament/Ambience.jsx';
import { Marginalia } from '../ornament/Marginalia.jsx';

/**
 * The back of the book: an ex libris bookplate pasted in (a pressed flower
 * slipped behind it), the imprint, and the ambient-effects switch. Type and
 * artwork credits are kept in CREDITS.md (the fonts' licence needs none here).
 */
export default function Colophon() {
  const professional = links.filter((link) => link.professional);
  return (
    <footer className="colophon">
      <div className="colophon__plate">
        <Marginalia art="flower" sizes="3.5rem" className="colophon__flower" />
        <div className="bookplate paper-sheet">
          <div className="bookplate__inner">
            <p className="bookplate__ex" aria-hidden="true">Ex Libris</p>
            <p className="bookplate__monogram" aria-hidden="true">{profile.monogram}</p>
            <p className="bookplate__name">{profile.name}</p>
          </div>
        </div>
      </div>

      <div className="colophon__notes">
        <ul className="colophon__links" role="list">
          {professional.map((link) => (
            <li key={link.id}>
              <ExternalLink href={link.href}>{link.label}</ExternalLink>
            </li>
          ))}
          <li>
            <a href={publicUrl(resume.file)} target="_blank" rel="noopener">
              {resume.label}
              <span className="visually-hidden"> (PDF, opens in a new tab)</span>
            </a>
          </li>
          <li>
            <Link to="/contact/">Contact</Link>
          </li>
        </ul>
        <p className="colophon__imprint">© {COPYRIGHT_YEAR} {profile.name}</p>
        <AmbienceToggle />
      </div>
    </footer>
  );
}
