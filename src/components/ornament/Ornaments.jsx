/*
 * Structural ornament built from Ericka's supplied artwork. Every piece is
 * hidden from assistive technology: they carry atmosphere, not information.
 * Styles live in src/styles/ornament.css.
 */

const cx = (...names) => names.filter(Boolean).join(' ');

/** A walnut band holding the supplied engraved divider, repeated edge to edge. */
export function Cornice({ slim = false, className }) {
  return (
    <div className={cx('cornice', slim && 'cornice--slim', className)} aria-hidden="true">
      <div className="frieze" />
    </div>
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

/**
 * A photograph mounted on dark board with the supplied brass photo corners.
 * Until a real image exists, a plain placeholder says what belongs there.
 */
export function PhotoMount({ image, placeholder = 'Screenshot forthcoming', className }) {
  return (
    <figure className={cx('mount', className)}>
      <div className="mount__photo">
        {image ? (
          <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" />
        ) : (
          <p className="mount__placeholder">{placeholder}</p>
        )}
      </div>
    </figure>
  );
}
