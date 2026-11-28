/*
 * Node entry used only at build time by scripts/prerender.js.
 * It renders a page of the app to an HTML string.
 */
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App.jsx';
import { BASE_URL, ROUTER_BASENAME } from './lib/site.js';
import unifraktur from './assets/fonts/unifraktur-maguntia-latin.woff2?url';
import fellSmallCaps from './assets/fonts/im-fell-english-sc-latin.woff2?url';
import garamond from './assets/fonts/eb-garamond-latin-var.woff2?url';

export { pages, notFoundPage } from './data/pages.js';

export const basePath = BASE_URL;

/* Fonts needed for the first screen, preloaded in every page's <head>. */
export const fontPreloads = [unifraktur, fellSmallCaps, garamond];

export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter basename={ROUTER_BASENAME} location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}
