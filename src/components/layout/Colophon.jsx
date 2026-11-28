import { Link } from 'react-router';
import { profile } from '../../data/profile.js';
import { links, resume } from '../../data/links.js';
import { COPYRIGHT_YEAR, publicUrl } from '../../lib/site.js';
import { ExternalLink } from '../content/Text.jsx';
import emblem160 from '../../assets/img/brand/emblem-tinfish-160.webp';
import emblem480 from '../../assets/img/brand/emblem-tinfish-480.webp';

/** The back of the book: an ex libris bookplate pasted in, and the imprint. */
export default function Colophon() {
  const professional = links.filter((link) => link.professional);
  return (
    <footer className="colophon">
      <div className="bookplate paper-sheet">
        <div className="bookplate__inner">
          <p className="bookplate__ex" aria-hidden="true">Ex Libris</p>
          <img
            className="bookplate__emblem"
            src={emblem160}
            srcSet={`${emblem160} 160w, ${emblem480} 480w`}
            sizes="6.5rem"
            width="160"
            height="75"
            alt=""
            loading="lazy"
          />
          <p className="bookplate__name">{profile.name}</p>
          <p className="bookplate__alias">{profile.alias}</p>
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
        <p className="colophon__imprint">
          © {COPYRIGHT_YEAR} {profile.name}. Set in Almendra, Alegreya and Pinyon Script.
        </p>
      </div>
    </footer>
  );
}
