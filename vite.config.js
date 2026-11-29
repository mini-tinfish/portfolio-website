import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/*
 * The site is served from https://mini-tinfish.github.io/portfolio-website/,
 * so every built URL is prefixed with this base path. Change it only if the
 * site moves (for example, to a custom domain, where it would become '/').
 */
const BASE = '/portfolio-website/';

/*
 * Content-Security-Policy for the published pages: only this site's own
 * files (plus data: images for small inlined ornaments). It is added at
 * build time only, because Vite's development server relies on inline
 * scripts that this policy would block.
 */
const CSP = [
  "default-src 'self'",
  "img-src 'self' data:",
  "style-src 'self'",
  "font-src 'self'",
  "script-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

function productionCsp() {
  return {
    name: 'the-study:production-csp',
    apply: 'build',
    transformIndexHtml(html) {
      return html.replace(
        '<!--app-csp-->',
        `<meta http-equiv="Content-Security-Policy" content="${CSP}">`,
      );
    },
  };
}

/*
 * The "Screenshot forthcoming" boards are for local review only: a release
 * build (PUBLISH_MODE=release) leaves them out, so a project without cleared
 * media shows its label alone. PLACEHOLDERS=off previews that locally.
 */
const SHOW_PLACEHOLDERS = process.env.PUBLISH_MODE !== 'release' && process.env.PLACEHOLDERS !== 'off';

export default defineConfig({
  base: BASE,
  define: {
    __SHOW_PLACEHOLDERS__: JSON.stringify(SHOW_PLACEHOLDERS),
  },
  plugins: [react(), productionCsp()],
  build: {
    // Keep every font and image a real file (no base64 inlining), so the
    // CSP stays simple and the browser can cache assets independently.
    assetsInlineLimit: 0,
  },
});
