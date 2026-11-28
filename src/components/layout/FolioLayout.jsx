import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router';
import Masthead from './Masthead.jsx';
import OrnamentalNav from './OrnamentalNav.jsx';
import Colophon from './Colophon.jsx';
import { Cornice, Corners } from '../ornament/Ornaments.jsx';
import { pageForPath } from '../../data/pages.js';

/**
 * The bound volume every page lives in: a walnut-framed folio on the
 * botanical wallpaper, with brass vine corners, the illustrated masthead,
 * ornamental tabs, the page itself and the colophon.
 */
export default function FolioLayout() {
  const { pathname } = useLocation();
  const page = pageForPath(pathname);
  const mainRef = useRef(null);
  const previousPath = useRef(pathname);

  useEffect(() => {
    document.title = page.title;
  }, [page]);

  // After in-app navigation, start at the top and move keyboard/screen-reader
  // focus to the new page's content (a full page load needs neither).
  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    window.scrollTo(0, 0);
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="folio">
        <Corners className="folio__corners" />
        <Masthead isHome={page.id === 'home'} />
        <Cornice className="folio__cornice" />
        <OrnamentalNav />
        <main id="main" className="folio__body" ref={mainRef} tabIndex={-1}>
          <Outlet />
        </main>
        <Cornice slim className="folio__cornice" />
        <Colophon />
      </div>
    </>
  );
}
