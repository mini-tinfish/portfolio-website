/*
 * Node entry used only at build time by scripts/prerender.js.
 * It renders a page of the app to an HTML string.
 */
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App.jsx';
import { BASE_URL, ROUTER_BASENAME } from './lib/site.js';
import almendraBold from './assets/fonts/almendra-bold-latin.woff2?url';
import almendra from './assets/fonts/almendra-latin.woff2?url';
import alegreya from './assets/fonts/alegreya-latin-var.woff2?url';

/* Every page to pre-render, including the project case studies. */
export { allPages as pages, notFoundPage } from './data/pages.js';

export const basePath = BASE_URL;

/* Fonts needed for the first screen, preloaded in every page's <head>. */
export const fontPreloads = [almendraBold, almendra, alegreya];

export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter basename={ROUTER_BASENAME} location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}
