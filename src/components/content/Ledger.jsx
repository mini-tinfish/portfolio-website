/**
 * Verified figures entered on a ruled paper page, like an account book.
 * Figures are shown exactly as supplied (80+), never animated or rounded.
 */
export default function Ledger({ tallies, className = '' }) {
  return (
    <div className={`ledger paper ${className}`.trim()}>
      <dl className="ledger__list">
        {tallies.map((tally) => (
          <div className="ledger__row" key={tally.label}>
            <dt className="ledger__entry">{tally.label}</dt>
            <dd className="ledger__tally">{tally.figure}+</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
