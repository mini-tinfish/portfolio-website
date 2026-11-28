import { NavLink } from 'react-router';
import { pages } from '../../data/pages.js';
import { resume } from '../../data/links.js';
import { publicUrl } from '../../lib/site.js';

/**
 * Ornamental tabs, like the gabled index tabs of a ledger. Plain labels;
 * the current page is marked with aria-current="page" (set by NavLink).
 * Works without JavaScript: on narrow screens the tabs simply wrap.
 */
export default function OrnamentalNav() {
  return (
    <nav className="tabs" aria-label="Main">
      <ul className="tabs__list" role="list">
        {pages.map((page) => (
          <li key={page.id} className="tabs__item">
            <NavLink className="tabs__tab" to={page.path} end={page.path === '/'}>
              {page.nav}
            </NavLink>
          </li>
        ))}
        <li className="tabs__item tabs__item--resume">
          <a className="tabs__tab tabs__tab--resume" href={publicUrl(resume.file)} target="_blank" rel="noopener">
            {resume.label}
            <span className="visually-hidden"> (PDF, opens in a new tab)</span>
          </a>
        </li>
      </ul>
    </nav>
  );
}
