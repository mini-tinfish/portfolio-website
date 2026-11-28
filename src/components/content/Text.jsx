/* Small text-level helpers shared by every page. */

/** Visible placeholder for content Ericka has not yet supplied. */
export function DraftNote({ children = 'To be supplied.', className = '' }) {
  return <p className={`draft-note ${className}`.trim()}>{children}</p>;
}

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
