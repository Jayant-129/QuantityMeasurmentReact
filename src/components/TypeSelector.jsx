/**
 * TypeSelector.jsx - Card-based selector for measurement types.
 * @author - developer
 * @version - 1.0
 */

const TYPES = [
  { key: 'Length',      icon: '📏', label: 'Length' },
  { key: 'Weight',      icon: '⚖️', label: 'Weight' },
  { key: 'Temperature', icon: '🌡️', label: 'Temperature' },
  { key: 'Volume',      icon: '🧪', label: 'Volume' },
]

function TypeSelector({ type, onChange }) {
  return (
    <>
      <p className="section-label">Choose Type</p>
      <div className="type-cards-row" id="type-selector">
        {TYPES.map(t => (
          <button
            key={t.key}
            className={`type-card${type === t.key ? ' active' : ''}`}
            data-type={t.key}
            onClick={() => onChange(t.key)}
          >
            <div className="type-icon">{t.icon}</div>
            <span className="type-name">{t.label}</span>
          </button>
        ))}
      </div>
    </>
  )
}

export default TypeSelector
