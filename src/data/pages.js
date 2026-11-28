/*
 * Every page of the site, in navigation order. Used by the navigation, the
 * page titles, and scripts/prerender.js (which writes one HTML file per
 * entry). Paths end with "/" so each page is a real folder on GitHub Pages.
 *
 * nav      plain navigation label (kept plain on purpose)
 * chapter  literary chapter title shown on the page itself
 *
 * Project case studies (/projects/<id>/) are derived from the featured
 * projects in projects.js; they are pre-rendered too but not in the navigation.
 */
import { caseStudyPath, featuredProjects } from './projects.js';

export const pages = [
  {
    id: 'home',
    path: '/',
    nav: 'Home',
    chapter: 'The Study',
    title: 'Ericka Mae Tyndall — Information Technology & Cybersecurity',
    description:
      'Ericka Mae Tyndall, Information Technology student at Augusta University working in cybersecurity, governance, risk and compliance.',
  },
  {
    id: 'about',
    path: '/about/',
    nav: 'About',
    chapter: 'Behind the Folio',
    numeral: 'I',
    title: 'About — Ericka Mae Tyndall',
    description: 'About Ericka Mae Tyndall: education, honours, coursework, technical skills, and leadership and involvement.',
  },
  {
    id: 'experience',
    path: '/experience/',
    nav: 'Experience',
    chapter: 'The Professional Chronicle',
    numeral: 'II',
    title: 'Experience — Ericka Mae Tyndall',
    description: 'Professional experience, leadership, and competition results of Ericka Mae Tyndall: GRC cyber defense, internships and awards.',
  },
  {
    id: 'projects',
    path: '/projects/',
    nav: 'Projects',
    chapter: 'Selected Works',
    numeral: 'III',
    title: 'Projects — Ericka Mae Tyndall',
    description: 'Selected projects and the complete catalogue of works by Ericka Mae Tyndall.',
  },
  {
    id: 'beyond',
    path: '/beyond/',
    nav: 'Beyond the Desk',
    chapter: 'Cabinet of Curiosities',
    numeral: 'IV',
    title: 'Beyond the Desk — Ericka Mae Tyndall',
    description: 'Hobbies, music, events and curiosities from beyond the desk.',
  },
  {
    id: 'contact',
    path: '/contact/',
    nav: 'Contact',
    chapter: 'Correspondence',
    numeral: 'V',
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

export const caseStudyPages = featuredProjects.map((project) => ({
  id: `project-${project.id}`,
  path: caseStudyPath(project),
  nav: 'Projects',
  projectId: project.id,
  chapter: project.title,
  title: `${project.title} — Selected Works — Ericka Mae Tyndall`,
  description: project.brief,
}));

/* The Personal Library, a room of Beyond the Desk (keeps that tab current). */
export const libraryPage = {
  id: 'library',
  path: '/beyond/library/',
  nav: 'Beyond the Desk',
  chapter: 'The Personal Library',
  title: 'The Personal Library — Ericka Mae Tyndall',
  description: 'The books Ericka Mae Tyndall has read and is reading: an interactive bookshelf, a reading ledger and a catalogue.',
};

/** Every pre-rendered page: the chapters, the case studies and the library. */
export const allPages = [...pages, ...caseStudyPages, libraryPage];

/** Find the page record for a router pathname (without the base path). */
export function pageForPath(pathname) {
  const normalised = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return allPages.find((page) => page.path === normalised) ?? notFoundPage;
}
