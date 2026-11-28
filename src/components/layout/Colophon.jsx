import { Link } from 'react-router';
import { profile } from '../../data/profile.js';
import { links, resume } from '../../data/links.js';
import { COPYRIGHT_YEAR, publicUrl } from '../../lib/site.js';
import { ExternalLink } from '../content/Text.jsx';
import emblem160 from '../../assets/img/brand/emblem-tinfish-160.webp';
import emblem480 from '../../assets/img/brand/emblem-tinfish-480.webp';

/** Closing page of the volume: an ex libris bookplate and the colophon. */
export default function Colophon() {
  const professional = links.filter((link) => link.professional);
  return (
    <footer className="colophon">
      <div className="colophon__bookplate">
        <p className="colophon__ex" aria-hidden="true">
          <span className="gilt">Ex Libris</span>
        </p>
        <img
          className="colophon__emblem"
          src={emblem160}
          srcSet={`${emblem160} 160w, ${emblem480} 480w`}
          sizes="8rem"
          width="160"
          height="75"
          alt=""
          loading="lazy"
        />
        <p className="colophon__name">{profile.name}</p>
        <p className="colophon__alias">{profile.alias}</p>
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
            <Link to="/contact/">Correspondence</Link>
          </li>
        </ul>
        <p className="colophon__imprint">
          © {COPYRIGHT_YEAR} {profile.name}. Set in IM Fell English, EB Garamond, UnifrakturMaguntia &amp; Pinyon Script.
        </p>
      </div>
    </footer>
  );
}
