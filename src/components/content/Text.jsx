/* Small text-level helpers shared by every page. Missing content is simply
   left out: no visible "to be supplied" notes in public copy. */

/** Link to another site, opening in a new tab, announced to screen readers. */
export function ExternalLink({ href, children, className }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  );
}

/** "January 2026 – Present" with machine-readable dates. */
export function DateRange({ start, end }) {
  if (!start) return null;
  if (end && end.iso === start.iso) return <time dateTime={start.iso}>{start.label}</time>;
  return (
    <>
      <time dateTime={start.iso}>{start.label}</time>
      {' – '}
      {end ? <time dateTime={end.iso}>{end.label}</time> : 'Present'}
    </>
  );
}
