import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router';
import { formatDuration } from '../../data/media.js';
import { cx } from '../../lib/ui.js';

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
