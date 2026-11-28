/**
 * A green cloth account book listing verified figures ("tallies").
 * Figures are shown as written (80+), never animated or rounded.
 */
export default function Ledger({ tallies, note, className = '' }) {
  return (
    <div className={`ledger ${className}`.trim()}>
      <p className="ledger__caption" aria-hidden="true">
        <span>Entries of record</span>
        <span>Tally</span>
      </p>
      <dl className="ledger__list">
        {tallies.map((tally) => (
          <div className="ledger__row" key={tally.label}>
            <dt className="ledger__entry">{tally.label}</dt>
            <dd className="ledger__tally">
              <span className="gilt">
                {tally.figure}
                <span className="ledger__plus">+</span>
              </span>
            </dd>
          </div>
        ))}
      </dl>
      {note && <p className="ledger__note">{note}</p>}
    </div>
  );
}
