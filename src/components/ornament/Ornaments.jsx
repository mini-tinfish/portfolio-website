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
 * A personal photograph in a brass-cornered mount, with its caption beneath
 * (the caption is never tilted with the mount). `photo` is an entry from
 * src/data/photos.js; `sizes` is the rendered width of the mount.
 */
export function MountedPhoto({ photo, sizes = '20rem', className }) {
  return (
    <figure className={cx('photo', `photo--${photo.shape}`, className)}>
      <div className="mount">
        <div className="mount__photo">
          <img
            src={photo.files[0][0]}
            srcSet={photo.files.map(([file, w]) => `${file} ${w}w`).join(', ')}
            sizes={sizes}
            width={photo.width}
            height={photo.height}
            alt={photo.alt}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
      <figcaption className="photo__caption">
        <span className="photo__title">{photo.title}</span>
        {photo.date && <span className="photo__date"> · {photo.date}</span>}
        {photo.caption && <span className="photo__text">{photo.caption}</span>}
      </figcaption>
    </figure>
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
