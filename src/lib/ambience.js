/*
 * The study's atmosphere: drifting dust in the afternoon light, the ribbon
 * stirring, photographs lifting from the page. All of it is decoration, so it
 * is switchable ("Ambient effects: On / Off" in the colophon), remembered in
 * this browser only, and off by default when the system asks for reduced
 * motion. public/ambient-init.js applies the choice before the first paint by
 * setting <html data-ambient="on|off">; CSS and the dust canvas read that.
 *
 * To make the dust stronger or quieter, change DUST (all pages) or a preset
 * in DUST_PRESETS (one kind of page). Conservative on purpose.
 */

export const AMBIENCE_KEY = 'emt-ambient';

/** Default dust: values for a viewport-sized canvas on a desktop screen. */
export const DUST = {
  density: 26,          // particles per million CSS px² of canvas (≈28 on a 1200 × 900 view)
  size: [0.8, 2.3],     // particle radius range, CSS px
  opacity: 0.36,        // peak opacity of an ordinary mote (0–1)
  speed: 5,             // drift, CSS px per second
  glow: 0.3,            // share of motes with a soft halo (0–1)
  glimmer: 0.004,       // chance per mote per second of a slow glimmer
  narrowFactor: 0.55,   // density multiplier below 48em
  maxDpr: 1.5,          // cap on canvas resolution
  resolution: 0.6,      // drawn at 60% of that (the motes are soft: no visible loss, far less to paint)
  fps: 20,              // frames a second (slow drift needs no more)
};

/** Per-page variations (merged over DUST). */
export const DUST_PRESETS = {
  study: {},
  quiet: { density: 12, opacity: 0.24, glimmer: 0.002 },
  cabinet: { density: 30, glimmer: 0.005 },
  library: { density: 34, opacity: 0.34, glow: 0.38, glimmer: 0.006 },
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
