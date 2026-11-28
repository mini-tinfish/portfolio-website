/*
 * Small decorative building blocks. Every one is hidden from assistive
 * technology: they carry no information, only atmosphere. Their look lives
 * in src/styles/ornament.css.
 */

const cx = (...names) => names.filter(Boolean).join(' ');

/** The supplied engraved divider, repeated edge to edge. */
export function Frieze({ className }) {
  return <div className={cx('frieze', className)} aria-hidden="true" />;
}

/** A carved walnut band holding a frieze. */
export function Cornice({ slim = false, className }) {
  return (
    <div className={cx('cornice', slim && 'cornice--slim', className)} aria-hidden="true">
      <div className="frieze" />
    </div>
  );
}

/** Aldine leaf. `turned` = 'right' | 'left' rotates it to point along a line. */
export function Fleuron({ turned, className }) {
  const turn = turned === 'right' ? 'fleuron--turned' : turned === 'left' ? 'fleuron--turned-back' : null;
  return <span className={cx('fleuron', turn, className)} aria-hidden="true" />;
}

/** Calligraphic flourish beneath a heading. */
export function Swash({ className }) {
  return <div className={cx('swash', className)} aria-hidden="true" />;
}

/** Brass medallion holding a chapter numeral. */
export function Roundel({ children, className }) {
  return (
    <span className={cx('roundel', className)} aria-hidden="true">
      {children}
    </span>
  );
}

/**
 * The supplied vine corner, tinted brass and mirrored into all four corners
 * of the nearest positioned ancestor. Size with --corner-size.
 */
export function Corners({ className }) {
  return (
    <div className={cx('corners', className)} aria-hidden="true">
      {['tl', 'tr', 'bl', 'br'].map((pos) => (
        <span key={pos} className={`corner corner--${pos}`}>
          <span className="corner__art" />
        </span>
      ))}
    </div>
  );
}

/** A Gothic lancet window glazed with the botanical wallpaper. */
export function LancetWindow({ className }) {
  return (
    <div className={cx('lancet', className)} aria-hidden="true">
      <span className="lancet__reveal" />
      <span className="lancet__glass" />
      <span className="lancet__tracery" />
    </div>
  );
}

/**
 * A tall stained-glass window glazed with the botanical wallpaper. It grows
 * to fill the space left at the foot of a sidebar and hides itself when
 * that space is too small to read as a window.
 */
export function GlassPanel({ className }) {
  return (
    <div className={cx('glass-panel', className)} aria-hidden="true">
      <div className="glass-panel__pane" />
    </div>
  );
}

/** A shelf of leather spines (original SVG). */
export function Bookshelf({ className }) {
  return <div className={cx('bookshelf', className)} aria-hidden="true" />;
}

/** A small wax seal pressed with a leaf. */
export function SealMark({ className }) {
  return <span className={cx('seal-mark', className)} aria-hidden="true" />;
}
