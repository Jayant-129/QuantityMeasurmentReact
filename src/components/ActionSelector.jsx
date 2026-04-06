/**
 * ActionSelector.jsx - Toggle bar for Conversion/Comparison/Arithmetic.
 * @author - developer
 * @version - 1.0
 */

const ACTIONS = ['Conversion', 'Comparison', 'Arithmetic']

function ActionSelector({ action, onChange }) {
  return (
    <>
      <p className="section-label">Choose Action</p>
      <div className="action-bar" id="action-selector">
        {ACTIONS.map(a => (
          <button
            key={a}
            className={`action-btn${action === a ? ' active' : ''}`}
            data-action={a}
            onClick={() => onChange(a)}
          >
            {a}
          </button>
        ))}
      </div>
    </>
  )
}

export default ActionSelector
