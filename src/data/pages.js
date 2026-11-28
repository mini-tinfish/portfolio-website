/*
 * Every page of the site, in navigation order. Used by the navigation, the
 * page titles, and scripts/prerender.js (which writes one HTML file per
 * entry). Paths end with "/" so each page is a real folder on GitHub Pages.
 *
 * nav      plain navigation label (kept plain on purpose)
 * chapter  literary chapter title shown on the page itself
 */
export const pages = [
  {
    id: 'home',
    path: '/',
    nav: 'Home',
    chapter: 'The Study',
    title: 'Ericka Mae Tyndall — Information Technology & Cybersecurity',
    description:
      'Ericka Mae Tyndall (mini tinfish), Information Technology student at Augusta University pursuing cybersecurity, governance, risk and compliance.',
  },
  {
    id: 'about',
    path: '/about/',
    nav: 'About',
    chapter: 'Behind the Folio',
    numeral: 'I',
    ordinal: 'First',
    title: 'About — Ericka Mae Tyndall',
    description: 'About Ericka Mae Tyndall: education, interests and the story behind the name mini tinfish.',
  },
  {
    id: 'experience',
    path: '/experience/',
    nav: 'Experience',
    chapter: 'The Professional Chronicle',
    numeral: 'II',
    ordinal: 'Second',
    title: 'Experience — Ericka Mae Tyndall',
    description: 'Professional experience, leadership and distinctions of Ericka Mae Tyndall.',
  },
  {
    id: 'projects',
    path: '/projects/',
    nav: 'Projects',
    chapter: 'Selected Works',
    numeral: 'III',
    ordinal: 'Third',
    title: 'Projects — Ericka Mae Tyndall',
    description: 'Selected projects and the complete catalogue of works by Ericka Mae Tyndall.',
  },
  {
    id: 'beyond',
    path: '/beyond/',
    nav: 'Beyond the Desk',
    chapter: 'Cabinet of Curiosities',
    numeral: 'IV',
    ordinal: 'Fourth',
    title: 'Beyond the Desk — Ericka Mae Tyndall',
    description: 'Hobbies, music, events and curiosities from beyond the desk.',
  },
  {
    id: 'contact',
    path: '/contact/',
    nav: 'Contact',
    chapter: 'Correspondence',
    numeral: 'V',
    ordinal: 'Fifth',
    title: 'Contact — Ericka Mae Tyndall',
    description: 'How to reach Ericka Mae Tyndall.',
  },
];

export const notFoundPage = {
  id: 'not-found',
  path: '/404.html',
  chapter: 'A Missing Leaf',
  title: 'Page not found — Ericka Mae Tyndall',
  description: 'This page could not be found.',
};

/** Find the page record for a router pathname (without the base path). */
export function pageForPath(pathname) {
  const normalised = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return pages.find((page) => page.path === normalised) ?? notFoundPage;
}
