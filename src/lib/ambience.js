/*
 * The study's atmosphere: drifting dust in the afternoon light, the ribbon
 * stirring, photographs lifting from the page. All of it is decoration, so it
 * is switchable ("Ambient effects: On / Off" in the colophon), remembered in
 * this browser only, and off by default when the system asks for reduced
 * motion. public/ambient-init.js applies the choice before the first paint by
 * setting <html data-ambient="on|off">; CSS and the dust canvas read that.
 *
 * To make the dust stronger or quieter, change DUST (all pages) or a preset
 * in DUST_PRESETS (one kind of page). The light each section stands in
 * (<Ambience light="…">) also decides where its motes catch the sun: see
 * DUST_LIGHTS.
 */

export const AMBIENCE_KEY = 'emt-ambient';

/**
 * Default dust: values for a viewport-sized canvas on a desktop screen.
 * Raised on 29 November 2026 (it was barely visible): density 26 → 48,
 * size 0.8–2.3 → 1–2.8 px, opacity 0.36 → 0.56, speed 5 → 5.5, glow
 * 0.3 → 0.5, glimmer 0.004 → 0.006, and drawn at full resolution (at 60% a
 * 2 px mote was smeared into a dim blur). Still 20 frames a second: 24 cost
 * a fifth more for no visible difference at this speed. Motes are brighter
 * where their section's light falls (`sunlit`, DUST_LIGHTS).
 */
export const DUST = {
  density: 48,          // particles per million CSS px² of canvas (≈52 on a 1200 × 900 view)
  size: [1, 2.8],       // particle radius range, CSS px
  opacity: 0.56,        // peak opacity of an ordinary mote (0–1)
  speed: 5.5,           // drift, CSS px per second
  glow: 0.5,            // share of motes with a soft halo (0–1)
  glimmer: 0.006,       // chance per mote per second of a slow glimmer
  sunlit: 0.7,          // how much brighter motes are where the light falls (0 = evenly lit)
  narrowFactor: 0.7,    // density multiplier below 48em (phones: fewer, smaller canvases)
  maxDpr: 1.5,          // cap on canvas resolution
  resolution: 1,        // share of that resolution actually drawn
  fps: 20,              // frames a second (slow drift needs no more)
};

/** Per-page variations (merged over DUST). */
export const DUST_PRESETS = {
  study: {},                                                                  // Home: the opening spread
  quiet: { density: 22, opacity: 0.42, glow: 0.35, glimmer: 0.003, sunlit: 0.5 },   // About, Home's awards
  cabinet: { density: 54, size: [1, 3], glow: 0.55, glimmer: 0.008 },          // a little more whimsical
  library: { density: 62, size: [1, 3], opacity: 0.6, glow: 0.6, glimmer: 0.008, sunlit: 0.9 },   // the strongest
};

/**
 * Where each kind of light (the static glow in ambience.css) comes from, as a
 * share of the canvas: motes near it are brighter, so the dust reads as dust
 * drifting through afternoon light rather than an even scatter of specks.
 */
export const DUST_LIGHTS = {
  window: { x: 0.1, y: -0.05, reach: 0.85 },   // sun through a window to the upper left
  high: { x: 0.8, y: -0.05, reach: 0.8 },      // light from above, falling to the right
  lamp: { x: 0.5, y: 0.08, reach: 0.75 },      // a reading lamp above the bookcase
};

const root = () => document.documentElement;

export function storedAmbience() {
  try {
    const value = window.localStorage.getItem(AMBIENCE_KEY);
    return value === 'on' || value === 'off' ? value : null;
  } catch {
    return null;
  }
}

function systemPrefersStill() {
  return typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** 'on' or 'off' (call only in the browser, e.g. in an effect). */
export function currentAmbience() {
  const applied = root().dataset.ambient;
  if (applied === 'on' || applied === 'off') return applied;
  return storedAmbience() ?? (systemPrefersStill() ? 'off' : 'on');
}

function apply(value) {
  root().dataset.ambient = value;
  window.dispatchEvent(new CustomEvent('ambiencechange', { detail: value }));
}

/** The visitor's explicit choice, remembered in this browser. */
export function setAmbience(value) {
  try {
    window.localStorage.setItem(AMBIENCE_KEY, value);
  } catch {
    /* private mode or storage blocked: the choice lasts for this page only */
  }
  apply(value);
}

/**
 * Calls `listener(value)` whenever the setting changes: the visitor's choice,
 * or the system's reduced-motion setting while no choice is stored.
 */
export function onAmbienceChange(listener) {
  const onChange = (event) => listener(event.detail);
  window.addEventListener('ambiencechange', onChange);
  const query = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const onSystem = () => {
    if (!storedAmbience()) apply(query.matches ? 'off' : 'on');
  };
  query?.addEventListener?.('change', onSystem);
  return () => {
    window.removeEventListener('ambiencechange', onChange);
    query?.removeEventListener?.('change', onSystem);
  };
}
