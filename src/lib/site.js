/*
 * Paths that depend on where the site is hosted. BASE_URL comes from `base`
 * in vite.config.js ('/portfolio-website/'), so nothing here hard-codes it.
 */
export const BASE_URL = import.meta.env.BASE_URL;

/** React Router expects the base without its trailing slash. */
export const ROUTER_BASENAME = BASE_URL.replace(/\/$/, '') || '/';

/** URL of a file in public/ (résumé, favicons, the archive redirect). */
export const publicUrl = (file) => `${BASE_URL}${file}`;

/** Year shown in the colophon. Fixed at build time so pages render identically on server and client. */
export const COPYRIGHT_YEAR = 2026;
