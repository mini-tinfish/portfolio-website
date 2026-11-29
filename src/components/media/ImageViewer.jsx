import { useEffect, useRef } from 'react';

/** True for an ordinary click; modified clicks keep the link's own behaviour (new tab etc.). */
export function opensViewer(event) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return false;
  event.preventDefault();
  return true;
}

/**
 * The accessible image viewer shared by the photo albums and the project
 * carousels: a native modal <dialog> (focus held inside, Escape closes it),
 * the image at its largest web size with its caption, Previous/Next and the
 * arrow keys for a set of several. Controlled: `current` is the index shown
 * (null when closed); `onChange(index)` steps; `onClose(lastIndex)` runs when
 * the dialog closes, and the caller returns focus to what opened it.
 *
 * Items: { files: [[url, width], …], width, height, alt, title?, date?, caption? }
 */
export function ImageViewer({ items, current, onChange, onClose, label = 'Image' }) {
  const dialogRef = useRef(null);
  const lastRef = useRef(null);
  if (current !== null) lastRef.current = current;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (current !== null && !dialog.open) {
      dialog.showModal();
      dialog.querySelector('.viewer__button--close')?.focus();
    }
    if (current === null && dialog.open) dialog.close();
  }, [current]);

  const step = (delta) => onChange((current + delta + items.length) % items.length);
  const onKeyDown = (event) => {
    if (items.length < 2 || current === null) return;
    if (event.key === 'ArrowRight') step(1);
    if (event.key === 'ArrowLeft') step(-1);
  };
  const shown = current !== null ? items[current] : null;
  const [file, fileWidth] = shown ? shown.files[shown.files.length - 1] : [];

  return (
    <dialog className="viewer" ref={dialogRef} onClose={() => onClose(lastRef.current)} onKeyDown={onKeyDown} aria-label={shown?.title ?? label}>
      {shown && (
        <figure className="viewer__figure">
          <img src={file} width={fileWidth} height={Math.round((shown.height * fileWidth) / shown.width)} alt={shown.alt} />
          <figcaption className="viewer__caption">
            {shown.title && <span className="album__title">{shown.title}</span>}
            {shown.date && <span className="album__date"> · {shown.date}</span>}
            {shown.caption && <span className="album__text">{shown.caption}</span>}
            {shown.note && <span className="album__note handwritten">{shown.note}</span>}
            {items.length > 1 && (
              <span className="viewer__count">
                {current + 1} of {items.length}
              </span>
            )}
          </figcaption>
        </figure>
      )}
      <div className="viewer__controls">
        {items.length > 1 && (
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
  );
}
