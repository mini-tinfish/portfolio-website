import { useEffect, useRef, useState } from 'react';
import { DUST, DUST_LIGHTS, DUST_PRESETS, currentAmbience, onAmbienceChange, setAmbience } from '../../lib/ambience.js';
import { cx } from '../../lib/ui.js';

/**
 * The air of the room behind a section's contents: a faint warm light
 * (`light`: where the afternoon sun falls, a static gradient) and, if `dust`
 * names a preset from DUST_PRESETS, motes drifting through it, brighter where
 * that light falls.
 *
 * Place it as the FIRST child of an element with the class `ambient-host`
 * (position: relative; isolation: isolate). It paints above that element's own
 * material and beneath everything inside it, so it can never cover text,
 * photographs, video controls or links; it is hidden from assistive
 * technology and ignores the pointer. The canvas is only ever as large as the
 * viewport (it is sticky inside the section) and runs only while the section
 * is on screen, the tab is visible and ambient effects are on.
 */
export function Ambience({ dust, light, className }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!dust || !canvasRef.current) return undefined;
    return startDust(canvasRef.current, { ...DUST, ...(DUST_PRESETS[dust] ?? {}), light: DUST_LIGHTS[light] ?? null });
  }, [dust, light]);

  return (
    <div className={cx('ambience', light && `ambience--light-${light}`, className)} aria-hidden="true">
      {dust && <canvas className="ambience__dust" ref={canvasRef} />}
    </div>
  );
}

/**
 * "Ambient effects: On / Off", for the colophon. Shown only when JavaScript
 * runs (nothing moves without it). The pressed state is filled in after the
 * page has loaded, so the pre-rendered HTML and the first client render match.
 */
export function AmbienceToggle() {
  const [value, setValue] = useState(null);

  useEffect(() => {
    setValue(currentAmbience());
    return onAmbienceChange(setValue);
  }, []);

  const pressed = (option) => (value === null ? undefined : value === option);
  return (
    <div className="ambience-toggle" role="group" aria-labelledby="ambience-toggle-label">
      <span className="ambience-toggle__label" id="ambience-toggle-label">Ambient effects:</span>
      <button type="button" className="ambience-toggle__option" aria-pressed={pressed('on')} onClick={() => setAmbience('on')}>
        On
      </button>
      <span className="ambience-toggle__slash" aria-hidden="true">/</span>
      <button type="button" className="ambience-toggle__option" aria-pressed={pressed('off')} onClick={() => setAmbience('off')}>
        Off
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------------ */
/* The dust: a few dozen soft motes on a 2D canvas (no library).            */
/* ------------------------------------------------------------------------ */

const TINTS = ['232 212 170', '238 220 188', '217 184 119'];   // champagne, warm cream, muted gold (never white)

function sprite(rgb, stops) {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  for (const [at, alpha] of stops) gradient.addColorStop(at, `rgb(${rgb} / ${alpha})`);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  return canvas;
}

function startDust(canvas, options) {
  const lowPower = (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) || navigator.connection?.saveData;
  const ctx = canvas.getContext('2d');
  if (!ctx || lowPower) return () => {};

  // A bright core with a soft edge, and a wide faint halo for the motes that glow
  const cores = TINTS.map((rgb) => sprite(rgb, [[0, 1], [0.38, 0.86], [0.7, 0.28], [1, 0]]));
  const halos = TINTS.map((rgb) => sprite(rgb, [[0, 0.6], [0.25, 0.26], [0.6, 0.07], [1, 0]]));
  const random = (low, high) => low + Math.random() * (high - low);

  let width = 0;
  let height = 0;
  let motes = [];
  let dirty = [];      // [x, y, size] of each sprite drawn last frame: only those are cleared
  let frame = 0;
  let timer = 0;
  let last = 0;
  let onScreen = false;
  let enabled = currentAmbience() === 'on';

  const mote = (fresh) => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: random(options.size[0], options.size[1]),
    tint: Math.floor(Math.random() * TINTS.length),
    halo: Math.random() < options.glow,
    alpha: random(0.45, 1) * options.opacity,
    driftX: random(-0.35, 0.35),
    driftY: random(-0.3, 0.12),                 // warm air: a little more rising than falling
    f1: random(0.04, 0.2), f2: random(0.05, 0.22),
    p1: random(0, Math.PI * 2), p2: random(0, Math.PI * 2),
    a1: random(0.3, 0.9), a2: random(0.25, 0.8),
    life: random(16, 42),
    age: fresh ? random(0, 30) : 0,
    glint: -1,
  });

  const resize = () => {
    const box = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, options.maxDpr) * options.resolution;
    width = box.width;
    height = box.height;
    canvas.width = Math.max(1, Math.round(width * ratio));
    canvas.height = Math.max(1, Math.round(height * ratio));
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    dirty = [];          // resizing a canvas clears it
    const narrow = window.matchMedia('(max-width: 47.99em)').matches;
    const target = Math.round(((width * height) / 1e6) * options.density * (narrow ? options.narrowFactor : 1));
    while (motes.length < target) motes.push(mote(true));
    motes.length = Math.min(motes.length, target);
  };

  // Brighter where the section's light falls (1 - sunlit/2 far from it, up to 1 + sunlit/2 in it)
  const light = options.light;
  const sunlight = (x, y) => {
    if (!light || !options.sunlit) return 1;
    const d = Math.hypot(x - light.x * width, y - light.y * height) / (Math.hypot(width, height) || 1);
    return 1 - options.sunlit / 2 + options.sunlit * Math.exp(-((d / light.reach) ** 2));
  };

  const draw = (time) => {
    frame = 0;
    const dt = last ? Math.min(0.1, (time - last) / 1000) : 0;
    last = time;
    // Clear only where motes were: far less for the browser to repaint than the whole canvas
    for (const [x, y, size] of dirty) ctx.clearRect(x - 1, y - 1, size + 2, size + 2);
    dirty = [];
    for (let i = 0; i < motes.length; i += 1) {
      let m = motes[i];
      m.age += dt;
      if (m.age > m.life) { m = motes[i] = mote(false); }
      const vx = m.driftX + Math.sin(m.age * m.f1 + m.p1) * m.a1;
      const vy = m.driftY + Math.cos(m.age * m.f2 + m.p2) * m.a2;
      m.x += vx * options.speed * dt;
      m.y += vy * options.speed * dt;
      if (m.x < -8) m.x += width + 16; else if (m.x > width + 8) m.x -= width + 16;
      if (m.y < -8) m.y += height + 16; else if (m.y > height + 8) m.y -= height + 16;

      // fade in and out over a few seconds, so nothing pops into view
      const fade = Math.min(1, m.age / 3, (m.life - m.age) / 3);
      // a rare, slow glimmer (2.6 s, never a flash)
      if (m.glint < 0 && Math.random() < options.glimmer * dt) m.glint = 0;
      let lift = 1;
      if (m.glint >= 0) {
        m.glint += dt;
        lift = 1 + 1.5 * Math.sin((Math.PI * m.glint) / 2.6);
        if (m.glint > 2.6) m.glint = -1;
      }
      const alpha = m.alpha * fade * Math.min(lift, 2.2) * sunlight(m.x, m.y);
      if (alpha <= 0.004) continue;
      if (m.halo || m.glint >= 0) {
        const s = m.r * 9;
        ctx.globalAlpha = Math.min(1, alpha * 0.45);
        ctx.drawImage(halos[m.tint], m.x - s / 2, m.y - s / 2, s, s);
        dirty.push([m.x - s / 2, m.y - s / 2, s]);
      }
      const s = m.r * 2.6;
      ctx.globalAlpha = Math.min(1, alpha);
      ctx.drawImage(cores[m.tint], m.x - s / 2, m.y - s / 2, s, s);
      if (!(m.halo || m.glint >= 0)) dirty.push([m.x - s / 2, m.y - s / 2, s]);
    }
    ctx.globalAlpha = 1;
    schedule();
  };

  const running = () => enabled && onScreen && !document.hidden;
  // A gentle frame rate is plenty for slow dust: wait on a timer, then draw in
  // the next animation frame, so the page is not asked for a frame it will not use.
  function schedule() {
    if (!running() || frame || timer) return;
    timer = setTimeout(() => {
      timer = 0;
      if (running()) frame = requestAnimationFrame(draw);
    }, Math.max(0, 1000 / options.fps - 8));
  }
  const update = () => {
    if (running()) {
      last = 0;
      schedule();
    } else {
      if (frame) cancelAnimationFrame(frame);
      clearTimeout(timer);
      frame = 0;
      timer = 0;
      ctx.clearRect(0, 0, width, height);
      dirty = [];
    }
  };

  resize();
  const sizes = new ResizeObserver(() => { resize(); });
  sizes.observe(canvas);
  const sight = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; update(); }, { rootMargin: '120px 0px' });
  sight.observe(canvas.parentElement);
  const onVisibility = () => update();
  document.addEventListener('visibilitychange', onVisibility);
  const stopListening = onAmbienceChange((value) => { enabled = value === 'on'; update(); });

  return () => {
    if (frame) cancelAnimationFrame(frame);
    clearTimeout(timer);
    sizes.disconnect();
    sight.disconnect();
    document.removeEventListener('visibilitychange', onVisibility);
    stopListening();
  };
}
