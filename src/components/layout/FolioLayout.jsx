import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router';
import Masthead from './Masthead.jsx';
import OrnamentalNav from './OrnamentalNav.jsx';
import Colophon from './Colophon.jsx';
import { Cornice, Corners } from '../ornament/Ornaments.jsx';
import { pageForPath } from '../../data/pages.js';

/**
 * The volume every page lives in: a walnut-framed folio on the botanical
 * wallpaper with the brass vine corners, the scrapbook-cover masthead, the
 * full-width frieze, the navigation labels, the page and the colophon.
 */
export default function FolioLayout() {
  const { pathname, hash } = useLocation();
  const page = pageForPath(pathname);
  const mainRef = useRef(null);
  const previousPath = useRef(pathname);

  useEffect(() => {
    document.title = page.title;
  }, [page]);

  // Arriving with an anchor (/projects/#catalogue): once the page is interactive
  // some parts settle to a different height (a carousel folds its slides into
  // one), so bring the anchored section back into view after that.
  useEffect(() => {
    if (!window.location.hash) return undefined;
    const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (!target) return undefined;
    const before = target.getBoundingClientRect().top;
    const frame = requestAnimationFrame(() => requestAnimationFrame(() => {
      if (Math.abs(target.getBoundingClientRect().top - before) > 1 || before < 0) target.scrollIntoView();
    }));
    return () => cancelAnimationFrame(frame);
  }, []);

  // After in-app navigation, start at the top and move keyboard/screen-reader
  // focus to the new page's content (a full page load needs neither).
  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    mainRef.current?.focus({ preventScroll: true });
    const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (target) target.scrollIntoView();   // e.g. /experience/#leadership
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="folio">
        <Corners className="folio__corners" />
        <Masthead isHome={page.id === 'home'} />
        <Cornice />
        <OrnamentalNav />
        <main id="main" className="folio__body" ref={mainRef} tabIndex={-1}>
          {/* a fresh leaf per page: it settles into place (ambience.css) */}
          <div className="leaf" key={pathname}>
            <Outlet />
          </div>
        </main>
        <Cornice slim />
        <Colophon />
      </div>
    </>
  );
}
