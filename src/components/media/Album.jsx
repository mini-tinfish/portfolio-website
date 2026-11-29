import { useRef, useState } from 'react';
import { Link } from 'react-router';
import { cx, largestFile } from '../../lib/ui.js';
import { ImageViewer, opensViewer } from './ImageViewer.jsx';

/**
 * A photo album: each photograph mounted with brass corners, its caption
 * beneath. Every photograph links to its full-size copy, so the album works
 * without JavaScript; with it, the link opens an accessible viewer instead
 * (a native modal <dialog>: focus is held inside, Escape closes it, the
 * arrow keys move between photographs, and focus returns afterwards).
 *
 * `photos` come from src/data/photos.js; nothing renders for an empty album.
 * `decorations` maps a photo's index to supplied artwork placed around it.
 * `sizes` is a sizes string, or a function of the index (a lead photograph
 * shown larger than the rest).
 */
export function PhotoAlbum({ photos, label, className, sizes = '(max-width: 47.99em) 90vw, 24rem', decorations = {} }) {
  const triggerRef = useRef(null);
  const [current, setCurrent] = useState(null);

  if (!photos.length) return null;

  const open = (index, event) => {
    if (!opensViewer(event)) return;
    triggerRef.current = event.currentTarget;
    setCurrent(index);
  };

  return (
    <>
      <ul className={cx('album', className)} role="list" aria-label={label}>
        {photos.map((photo, index) => (
          <li className={cx('album__item', `album__item--${photo.shape}`)} key={photo.id}>
            <figure className="album__photo">
              <div className="album__mount">
                {decorations[index]}
                <a className="mount album__link" href={largestFile(photo)} onClick={(event) => open(index, event)}>
                  <span className="mount__photo">
                    <img
                      src={photo.files[0][0]}
                      srcSet={photo.files.map(([file, w]) => `${file} ${w}w`).join(', ')}
                      sizes={typeof sizes === 'function' ? sizes(index) : sizes}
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
                {photo.note && <span className="album__note handwritten">{photo.note}</span>}
                {photo.credit && <span className="album__credit">Photograph: {photo.credit}</span>}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <ImageViewer
        items={photos}
        current={current}
        onChange={setCurrent}
        onClose={() => {
          setCurrent(null);
          triggerRef.current?.focus();
        }}
        label="Photograph"
      />
    </>
  );
}

/**
 * One themed album with its own heading (and an optional link, e.g. to the
 * project it belongs to). `id` is the anchor other pages link to. With
 * `groups` ([{ id, title }], matched to each photo's `group`) the album is
 * laid out as a few small sets of memories, each under a handwritten label.
 */
export function AlbumSet({ id, title, intro, photos, groups, link, className, children, ...albumProps }) {
  if (!photos.length) return null;
  const sets = groups
    ?.map((group) => ({ ...group, photos: photos.filter((photo) => photo.group === group.id) }))
    .filter((group) => group.photos.length > 0);
  return (
    <section className={cx('album-set', className)} id={id} aria-labelledby={`${id}-title`}>
      <h3 className="album-set__title" id={`${id}-title`}>{title}</h3>
      {intro && <p className="album-set__intro">{intro}</p>}
      {sets ? (
        sets.map((group) => (
          <div className={cx('album-group', `album-group--${group.id}`)} key={group.id}>
            <h4 className="album-group__title handwritten" id={`${id}-${group.id}`}>{group.title}</h4>
            <PhotoAlbum photos={group.photos} label={`${title}: ${group.title}`} {...albumProps} />
          </div>
        ))
      ) : (
        <PhotoAlbum photos={photos} label={title} {...albumProps} />
      )}
      {children}
      {link && (
        <p className="album-set__link">
          <Link className="link-arrow" to={link.to}>
            {link.label} <span className="link-arrow__mark" aria-hidden="true">→</span>
          </Link>
        </p>
      )}
    </section>
  );
}
