/*
 * Static pre-rendering
 * ====================
 * Runs after the two Vite builds in `npm run build`:
 *
 *   1. `vite build`              -> dist/          (the browser bundle + index.html template)
 *   2. `vite build --ssr ...`    -> dist-ssr/      (a Node copy of the app that can render HTML)
 *   3. `node scripts/prerender.js` (this file)
 *
 * For every page listed in src/data/pages.js this script renders the React
 * app to HTML and writes it to its own file, e.g. dist/about/index.html.
 * Each page therefore works with JavaScript turned off and is served by
 * GitHub Pages as an ordinary file (no single-page-app 404 tricks). When
 * JavaScript is available, React "hydrates" the page and takes over
 * navigation.
 *
 * It also writes dist/404.html, which GitHub Pages serves for unknown URLs.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const escapeHtml = (text) =>
  String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

function fillTemplate(template, { appHtml, title, description, head }) {
  const required = ['<!--app-html-->', '<!--app-head-->', '<title>', '<meta name="description"'];
  for (const marker of required) {
    if (!template.includes(marker)) throw new Error(`index.html is missing ${marker}`);
  }
  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/,
      `<meta name="description" content="${escapeHtml(description)}">`)
    .replace('<!--app-head-->', head)
    .replace('<!--app-html-->', appHtml);
}

const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8');
const server = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const { render, pages, notFoundPage, basePath, fontPreloads } = server;

const head = fontPreloads
  .map((href) => `<link rel="preload" href="${href}" as="font" type="font/woff2" crossorigin>`)
  .join('\n  ');

const targets = [
  ...pages.map((page) => ({ page, url: basePath + page.path.slice(1), file: path.join(page.path, 'index.html') })),
  { page: notFoundPage, url: `${basePath}404.html`, file: '404.html' },
].map((target) => ({ ...target, file: target.file.replace(/^[/\\]+/, '') }));

for (const { page, url, file } of targets) {
  const html = fillTemplate(template, {
    appHtml: render(url),
    title: page.title,
    description: page.description,
    head,
  });
  const out = path.join(dist, file);
  await fs.mkdir(path.dirname(out), { recursive: true });
  await fs.writeFile(out, html);
  console.log(`prerendered ${url.padEnd(34)} -> dist/${file.replaceAll('\\', '/')}`);
}

// The Node bundle is only needed during the build.
await fs.rm(ssrDir, { recursive: true, force: true });

// Safety check: fail the build if any file listed in scripts/blocked-assets.json
// (for example the unredacted NCAE photograph) has found its way into dist/.
const { createHash } = await import('node:crypto');
const blocked = new Set(JSON.parse(await fs.readFile(path.join(root, 'scripts', 'blocked-assets.json'), 'utf8')).sha256);
async function walk(dir) {
  const files = [];
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else files.push(full);
  }
  return files;
}
for (const file of await walk(dist)) {
  const digest = createHash('sha256').update(await fs.readFile(file)).digest('hex');
  if (blocked.has(digest)) {
    console.error(`BLOCKED: ${path.relative(root, file)} must never be published.`);
    process.exit(1);
  }
}
console.log('checked dist/ against blocked assets: none found');

// Publication check: every image and video in dist/ must be one of
//   - design artwork (src/assets/img/ outside photos/, projects/, covers/, videos/ and portraits/),
//   - a photo/screenshot derivative recorded in src/assets/img/published.json
//     (or video derivative) whose asset is cleared in scripts/approved-assets.json and whose file
//     still matches its recorded fingerprint, or
//   - a public/ file listed and cleared in scripts/approved-assets.json.
// A release build (PUBLISH_MODE=release) accepts only "approved" assets with
// confirmed rights; ordinary builds also accept "preview".
const release = process.env.PUBLISH_MODE === 'release';
const accepted = release ? ['approved'] : ['approved', 'preview'];
const manifest = JSON.parse(await fs.readFile(path.join(root, 'scripts', 'approved-assets.json'), 'utf8')).assets;
const register = JSON.parse(await fs.readFile(path.join(root, 'src', 'assets', 'img', 'published.json'), 'utf8'));
const sha = async (file) => createHash('sha256').update(await fs.readFile(file)).digest('hex');
const cleared = (id) => {
  const entry = manifest[id];
  return entry && accepted.includes(entry.status) && (!release || ['confirmed', 'own-work'].includes(entry.rights));
};

const allowed = new Map();   // sha256 -> why it may be published
const img = path.join(root, 'src', 'assets', 'img');
const managed = ['photos', 'projects', 'covers', 'videos', 'portraits'];   // made only by tools/optimize_images.py
for (const file of await walk(img)) {
  const rel = path.relative(img, file).replaceAll('\\', '/');
  if (managed.some((folder) => rel.startsWith(`${folder}/`)) || !/\.(webp|png|jpe?g|svg|avif|gif)$/i.test(rel)) continue;
  allowed.set(await sha(file), `design artwork ${rel}`);
}
// Every file in photos/, projects/, covers/ and videos/ must have been made by
// the pipeline (an entry in published.json); a file placed there by hand is
// rejected even if it duplicates an approved image or video.
for (const folder of managed) {
  const dir = path.join(img, folder);
  const present = await fs.stat(dir).then(() => true, () => false);
  for (const file of present ? await walk(dir) : []) {
    const rel = path.relative(img, file).replaceAll('\\', '/');
    if (!register[rel]) {
      console.error(`UNAPPROVED: src/assets/img/${rel} was not made by tools/optimize_images.py from an approved asset.`);
      process.exit(1);
    }
  }
}
for (const [rel, entry] of Object.entries(register)) {
  const file = path.join(img, rel);
  const digest = await sha(file).catch(() => null);
  if (digest !== entry.sha256) {
    console.error(`UNAPPROVED: src/assets/img/${rel} does not match published.json (re-run tools/optimize_images.py).`);
    process.exit(1);
  }
  if (cleared(entry.asset)) allowed.set(digest, `${entry.asset} (${manifest[entry.asset].status})`);
}
for (const [id, entry] of Object.entries(manifest)) {
  if (entry.source?.startsWith('public/') && cleared(id)) {
    const digest = await sha(path.join(root, entry.source)).catch(() => null);
    if (digest) allowed.set(digest, `${id} (${entry.status})`);
  }
}

// Images and videos alike: a video in dist/ must be a cleared derivative too.
const mediaFile = /\.(webp|png|jpe?g|gif|avif|svg|ico|bmp|tiff?|heic|mp4|m4v|mov|webm|ogv|mkv|avi)$/i;
const rejected = [];
const preview = new Set();
for (const file of await walk(dist)) {
  if (!mediaFile.test(file)) continue;
  const why = allowed.get(await sha(file));
  if (!why) rejected.push(path.relative(root, file));
  else if (why.endsWith('(preview)')) preview.add(why.replace(' (preview)', ''));
}
if (rejected.length) {
  console.error(`UNAPPROVED images or videos in dist/ (not cleared in scripts/approved-assets.json${release ? ' for release' : ''}):`);
  for (const file of rejected) console.error(`  ${file}`);
  process.exit(1);
}
console.log(`checked dist/ images and videos against scripts/approved-assets.json: all cleared${release ? ' for release' : ''}`);
if (preview.size) console.log(`  preview only, not yet cleared for release: ${[...preview].sort().join(', ')}`);
