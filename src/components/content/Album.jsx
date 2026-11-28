import { useEffect, useRef, useState } from 'react';

const cx = (...names) => names.filter(Boolean).join(' ');
const largest = (photo) => photo.files[photo.files.length - 1][0];

/**
 * A photo album: each photograph mounted with brass corners, its caption
 * beneath. Every photograph links to its full-size copy, so the album works
 * without JavaScript; with it, the link opens an accessible viewer instead
 * (a native modal <dialog>: focus is held inside, Escape closes it, the
 * arrow keys move between photographs, and focus returns afterwards).
 *
 * `photos` come from src/data/photos.js; nothing renders for an empty album.
 * `decorations` maps a photo's index to supplied artwork placed around it.
 */
export function PhotoAlbum({ photos, label, className, sizes = '(max-width: 47.99em) 90vw, 24rem', decorations = {} }) {
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const [current, setCurrent] = useState(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (current !== null && !dialog.open) {
      dialog.showModal();
      dialog.querySelector(".viewer__button--close")?.focus();
    }
    if (current === null && dialog.open) dialog.close();
  }, [current]);

  if (!photos.length) return null;

  const open = (index, event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;  // let "open in new tab" work
    event.preventDefault();
    triggerRef.current = event.currentTarget;
    setCurrent(index);
  };
  const step = (delta) => setCurrent((index) => (index + delta + photos.length) % photos.length);
  const onClose = () => {
    setCurrent(null);
    triggerRef.current?.focus();
  };
  const onKeyDown = (event) => {
    if (photos.length < 2) return;
    if (event.key === 'ArrowRight') step(1);
    if (event.key === 'ArrowLeft') step(-1);
  };
  const shown = current !== null ? photos[current] : null;

  return (
    <>
      <ul className={cx('album', className)} role="list" aria-label={label}>
        {photos.map((photo, index) => (
          <li className={cx('album__item', `album__item--${photo.shape}`)} key={photo.id}>
            <figure className="album__photo">
              <div className="album__mount">
                {decorations[index]}
                <a className="mount album__link" href={largest(photo)} onClick={(event) => open(index, event)}>
                  <span className="mount__photo">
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
                  </span>
                  <span className="visually-hidden"> (view larger)</span>
                </a>
              </div>
              <figcaption className="album__caption">
                <span className="album__title">{photo.title}</span>
                {photo.date && <span className="album__date"> · {photo.date}</span>}
                {photo.location && <span className="album__date"> · {photo.location}</span>}
                {photo.caption && <span className="album__text">{photo.caption}</span>}
                {photo.credit && <span className="album__credit">Photograph: {photo.credit}</span>}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <dialog className="viewer" ref={dialogRef} onClose={onClose} onKeyDown={onKeyDown} aria-label={shown ? shown.title : 'Photograph'}>
        {shown && (
          <figure className="viewer__figure">
            <img
              src={largest(shown)}
              width={shown.files[shown.files.length - 1][1]}
              height={Math.round((shown.height * shown.files[shown.files.length - 1][1]) / shown.width)}
              alt={shown.alt}
            />
            <figcaption className="viewer__caption">
              <span className="album__title">{shown.title}</span>
              {shown.date && <span className="album__date"> · {shown.date}</span>}
              {shown.caption && <span className="album__text">{shown.caption}</span>}
              {photos.length > 1 && (
                <span className="viewer__count">
                  {current + 1} of {photos.length}
                </span>
              )}
            </figcaption>
          </figure>
        )}
        <div className="viewer__controls">
          {photos.length > 1 && (
            <>
              <button type="button" className="viewer__button" onClick={() => step(-1)}>
                <span aria-hidden="true">←</span> Previous
              </button>
              <button type="button" className="viewer__button" onClick={() => step(1)}>
                Next <span aria-hidden="true">→</span>
              </button>
            </>
          )}
          <button type="button" className="viewer__button viewer__button--close" onClick={() => dialogRef.current?.close()}>
            Close
          </button>
        </div>
      </dialog>
    </>
  );
}
