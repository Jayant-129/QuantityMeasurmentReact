/**
 * HistoryPanel.jsx - Sliding history panel showing past operations.
 * @author - developer
 * @version - 1.0
 */

function HistoryPanel({ open, history }) {
  return (
    <aside
      id="history-panel"
      className={`history-panel${open ? ' open' : ''}`}
    >
      <div className="history-title">Operation History</div>
      {(!history || history.length === 0) ? (
        <div className="no-history">No history yet.</div>
      ) : (
        <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {history.map((item, idx) => (
            <li key={idx} className="history-item">
              <span className="history-expr">
                {item.thisValue} {item.thisUnit} {item.operation} {item.thatValue} {item.thatUnit}
                {' = '}
                {item.resultString || item.resultValue}
                {item.resultUnit ? ` ${item.resultUnit}` : ''}
              </span>
              <span className="history-time">
                {item.operation} • {item.thisMeasurementType}
              </span>
            </li>
          ))}
        </ul>
      )}
    </aside>
  )
}

export default HistoryPanel
