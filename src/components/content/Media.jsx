import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router';
import { formatDuration } from '../../data/media.js';
import { ImageViewer, opensViewer } from './Album.jsx';

const cx = (...names) => names.filter(Boolean).join(' ');
const largest = (shot) => shot.files[shot.files.length - 1][0];
const pad = (n) => String(n).padStart(2, '0');
const megabytes = (bytes) => `${Math.round(bytes / 1e6)} MB`;

/* One video at a time: when any video on the page starts, pause the others.
   A single capturing listener on the document ('play' does not bubble). */
let onePlayerInstalled = false;
function installOnePlayer() {
  if (onePlayerInstalled) return;
  onePlayerInstalled = true;
  document.addEventListener('play', (event) => {
    for (const other of document.querySelectorAll('video, audio')) {
      if (other !== event.target && !other.paused) other.pause();
    }
  }, true);
}

/**
 * A demonstration video in a brass-cornered mount, with a catalogue caption.
 *
 * Native <video> with the browser's own (keyboard-accessible) controls and
 * fullscreen; never autoplays, loops or plays sound by itself; playsInline
 * keeps it in the page on phones. The opening frame is the preview: nothing
 * is fetched until the video comes near the viewport, then only its index
 * and first frame (preload="metadata"); the file is fast-start, so playback
 * begins before it has all arrived. Starting one video pauses any other.
 * If the file cannot be played, a note with a direct link replaces it.
 *
 * `describe` shows the description in words (the text alternative of a
 * silent video); elsewhere `describedAt` links to it.
 */
export function VideoMount({ video, className, decoration = null, note, describe = false, compact = false, describedAt, id }) {
  const ref = useRef(null);
  const captionId = useId();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    const source = element.querySelector('source');
    if (element.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) setFailed(true);   // failed before hydration
    const onError = () => setFailed(true);
    installOnePlayer();
    const upgrade = () => {
      if (element.preload !== 'none') return;
      element.preload = 'metadata';
      if (element.paused && element.readyState === 0) element.load();
    };
    let observer = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          upgrade();
          observer.disconnect();
        }
      }, { rootMargin: '480px 0px' });
      observer.observe(element);
    } else {
      upgrade();
    }
    source?.addEventListener('error', onError);
    return () => {
      observer?.disconnect();
      source?.removeEventListener('error', onError);
    };
  }, []);

  const fileLink = (
    <a href={video.src} target="_blank" rel="noopener">
      Open the video file<span className="visually-hidden"> (MP4, {megabytes(video.bytes)}, opens in a new tab)</span>
    </a>
  );

  return (
    <figure className={cx('shot', 'shot--video', className)} id={id}>
      <div className="shot__mount">
        {decoration}
        <div className="mount mount--screenshot mount--video">
          <div className="mount__photo">
            {failed ? (
              <p className="mount__placeholder mount__placeholder--video">
                The video can’t be played in this browser. {fileLink}
              </p>
            ) : (
              <video
                ref={ref}
                className="shot__video"
                width={video.width}
                height={video.height}
                controls
                playsInline
                preload="none"
                aria-label={video.title}
                aria-describedby={captionId}
              >
                <source src={`${video.src}#t=0.001`} type="video/mp4" />
                <p>Your browser can’t play this video here. {fileLink}</p>
              </video>
            )}
          </div>
        </div>
      </div>
      <figcaption className="shot__caption" id={captionId}>
        <span className="shot__text">
          <span className="shot__title">{video.title}</span>
          {' · '}
          {formatDuration(video.duration)}
          {video.silent && ' · silent'}
        </span>
        {video.caption && !compact && <span className="shot__text">{video.caption}</span>}
        {note && <span className="shot__note">{note}</span>}
        {!describe && describedAt && video.description?.length > 0 && (
          <Link className="shot__more" to={describedAt}>
            What the video shows<span className="visually-hidden">: {video.title}</span>
          </Link>
        )}
      </figcaption>
      {describe && video.description?.length > 0 && (
        <details className="video-notes paper-sheet">
          <summary>What the video shows</summary>
          <ol className="video-notes__list">
            {video.description.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ol>
        </details>
      )}
    </figure>
  );
}

/**
 * Several images browsed one at a time, each a mounted plate with its own
 * catalogue caption. Without JavaScript every plate is shown, one beneath the
 * other, each linking to its full-size image. With it: one plate at a time,
 * Previous/Next, a dot for each plate, "01 / 04", the arrow keys (and Home and
 * End) while focus is in the carousel, touch swipes, and Enlarge, which opens
 * the shared accessible image viewer. It never advances by itself.
 */
export function Carousel({ shots, label, sizes = '(max-width: 63.99em) 92vw, 40rem', decoration = null, className }) {
  const [index, setIndex] = useState(0);
  const [enhanced, setEnhanced] = useState(false);
  const [viewing, setViewing] = useState(null);
  const [announcement, setAnnouncement] = useState('');
  const trackRef = useRef(null);
  const triggerRef = useRef(null);
  const enlargeRef = useRef(null);
  const swipeRef = useRef(null);
  const suppressClickRef = useRef(false);
  const count = shots.length;

  useEffect(() => setEnhanced(true), []);
  useEffect(() => {
    trackRef.current?.style.setProperty('--slide', String(index));   // CSSOM: CSP-safe
  }, [index]);

  const go = (next) => {
    const target = (next + count) % count;
    setIndex(target);
    setAnnouncement(`Slide ${target + 1} of ${count}: ${shots[target].title}`);
  };

  const onKeyDown = (event) => {
    if (viewing !== null || event.altKey || event.ctrlKey || event.metaKey) return;
    const moves = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: count - 1 };
    if (!(event.key in moves)) return;
    event.preventDefault();
    go(moves[event.key]);
  };

  const onPointerDown = (event) => {
    if (event.pointerType === 'mouse') return;
    swipeRef.current = { x: event.clientX, y: event.clientY };
  };
  const onPointerUp = (event) => {
    const start = swipeRef.current;
    swipeRef.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      suppressClickRef.current = true;
      window.setTimeout(() => { suppressClickRef.current = false; }, 350);
      go(index + (dx < 0 ? 1 : -1));
    }
  };

  const open = (target, event) => {
    if (suppressClickRef.current) {
      event.preventDefault();
      return;
    }
    if (!opensViewer(event)) return;
    triggerRef.current = event.currentTarget;
    setViewing(target);
  };

  return (
    <div
      className={cx('carousel', enhanced && 'carousel--enhanced', className)}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={onKeyDown}
    >
      <div className="carousel__stage">
        {decoration}
        <div
          className="carousel__viewport"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => { swipeRef.current = null; }}
        >
          <ol className="carousel__track" ref={trackRef} role="list">
            {shots.map((shot, slide) => {
              const away = enhanced && slide !== index;
              return (
                <li
                  className="carousel__slide"
                  key={shot.file}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${slide + 1} of ${count}: ${shot.title}`}
                  inert={away}
                  aria-hidden={away || undefined}
                >
                  <figure className="shot">
                    <a className="mount mount--screenshot carousel__link" href={largest(shot)} onClick={(event) => open(slide, event)}>
                      <span className="mount__photo">
                        <img
                          src={shot.files[0][0]}
                          srcSet={shot.files.map(([file, w]) => `${file} ${w}w`).join(', ')}
                          sizes={sizes}
                          width={shot.width}
                          height={shot.height}
                          alt={shot.alt}
                          loading={slide === 0 ? undefined : 'lazy'}
                          decoding="async"
                        />
                      </span>
                      <span className="visually-hidden"> (view larger)</span>
                    </a>
                    <figcaption className="shot__caption carousel__caption">
                      <span className="carousel__title">{shot.title}</span>
                      {shot.caption && <span className="shot__text">{shot.caption}</span>}
                      {shot.materials?.length > 0 && (
                        <span className="carousel__shown">
                          <span className="carousel__shown-label">Shown: </span>
                          {shot.materials.join(' · ')}
                        </span>
                      )}
                    </figcaption>
                  </figure>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {enhanced && count > 1 && (
        <div className="carousel__controls">
          <button type="button" className="carousel__arrow" onClick={() => go(index - 1)}>
            <span aria-hidden="true">←</span>
            <span className="visually-hidden">Previous slide</span>
          </button>
          <ol className="carousel__dots" role="list">
            {shots.map((shot, slide) => (
              <li key={shot.file}>
                <button
                  type="button"
                  className="carousel__dot"
                  aria-current={slide === index ? 'true' : undefined}
                  onClick={() => go(slide)}
                >
                  <span className="visually-hidden">Slide {slide + 1}: {shot.title}</span>
                </button>
              </li>
            ))}
          </ol>
          <button type="button" className="carousel__arrow" onClick={() => go(index + 1)}>
            <span aria-hidden="true">→</span>
            <span className="visually-hidden">Next slide</span>
          </button>
          <p className="carousel__count" aria-hidden="true">
            {pad(index + 1)} / {pad(count)}
          </p>
          <button
            type="button"
            className="carousel__enlarge"
            ref={enlargeRef}
            onClick={(event) => {
              triggerRef.current = event.currentTarget;
              setViewing(index);
            }}
          >
            Enlarge<span className="visually-hidden"> slide {index + 1}: {shots[index].title}</span>
          </button>
        </div>
      )}
      <p className="visually-hidden" aria-live="polite">{announcement}</p>

      <ImageViewer
        items={shots}
        current={viewing}
        onChange={setViewing}
        onClose={(last) => {
          setViewing(null);
          if (last !== null && last !== index) {
            // The viewer moved on: show that slide, and return focus to the
            // Enlarge button (the link that opened the viewer is now hidden).
            go(last);
            window.requestAnimationFrame(() => enlargeRef.current?.focus());
          } else {
            triggerRef.current?.focus();
          }
        }}
        label={label}
      />
    </div>
  );
}
