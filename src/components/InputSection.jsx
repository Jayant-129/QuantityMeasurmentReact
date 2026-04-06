/**
 * InputSection.jsx - Two input cards with unit selectors and operator.
 * Handles Conversion/Comparison/Arithmetic modes.
 * @author - developer
 * @version - 1.0
 */
import { useState, useEffect, useCallback } from 'react'

function InputSection({
  action,
  units,
  fromUnit,
  toUnit,
  fromValue,
  toValue,
  operator,
  onFromUnitChange,
  onToUnitChange,
  onFromValueChange,
  onToValueChange,
  onOperatorChange,
  onCalculate,
  loading,
}) {
  const [opDropdownOpen, setOpDropdownOpen] = useState(false)
  const isConversion = action === 'Conversion'
  const isArithmetic = action === 'Arithmetic'

  // Debounced auto-calculate
  const stableCalculate = useCallback(() => {
    onCalculate()
  }, [onCalculate])

  useEffect(() => {
    const timer = setTimeout(() => {
      stableCalculate()
    }, 300)
    return () => clearTimeout(timer)
  }, [fromValue, toValue, fromUnit, toUnit, operator, stableCalculate])

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick() { setOpDropdownOpen(false) }
    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [])

  const opSymbols = {
    '+': '+',
    '-': '−',
    '/': '÷',
  }

  return (
    <div className="input-row">
      {/* FROM / VALUE 1 */}
      <div className="input-card">
        <div className="input-label" id="from-label">
          {isArithmetic ? 'VALUE 1' : 'FROM'}
        </div>
        <input
          type="number"
          id="from-input"
          className="value-input"
          placeholder="0"
          value={fromValue}
          onChange={e => onFromValueChange(e.target.value)}
        />
        <div className="unit-row">
          <select
            id="from-select"
            className="unit-select"
            value={fromUnit}
            onChange={e => onFromUnitChange(e.target.value)}
          >
            <option value="" disabled>-- Select Unit --</option>
            {units.map(u => (
              <option key={u.symbol} value={u.symbol}>
                {u.label} ({u.symbol})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* OPERATOR / ARROW */}
      <div className="op-center">
        {isArithmetic ? (
          <div className="op-box" onClick={e => e.stopPropagation()}>
            <button
              id="op-display-btn"
              className="op-main-btn"
              onClick={() => setOpDropdownOpen(!opDropdownOpen)}
            >
              {opSymbols[operator] || operator}
            </button>
            {opDropdownOpen && (
              <div id="op-dropdown" className="op-dropdown">
                {['+', '-', '/'].map(op => (
                  <button
                    key={op}
                    className="op-choice"
                    onClick={() => {
                      onOperatorChange(op)
                      setOpDropdownOpen(false)
                    }}
                  >
                    {opSymbols[op]}
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="arrow-icon">→</div>
        )}
      </div>

      {/* TO / VALUE 2 */}
      <div className="input-card">
        <div className="input-label" id="to-label">
          {isArithmetic ? 'VALUE 2' : 'TO'}
        </div>
        <input
          type="number"
          id="to-input"
          className={`value-input${isConversion ? ' readonly' : ''}`}
          placeholder={isConversion ? 'Result' : '0'}
          readOnly={isConversion}
          value={toValue}
          onChange={e => {
            if (!isConversion) onToValueChange(e.target.value)
          }}
        />
        <div className="unit-row">
          <select
            id="to-select"
            className="unit-select"
            value={toUnit}
            onChange={e => onToUnitChange(e.target.value)}
          >
            <option value="" disabled>-- Select Unit --</option>
            {units.map(u => (
              <option key={u.symbol} value={u.symbol}>
                {u.label} ({u.symbol})
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading && (
        <div className="loading-spinner" style={{ position: 'absolute', bottom: -30, left: '50%', transform: 'translateX(-50%)' }}>
          <div className="spinner" />
          <span>Calculating...</span>
        </div>
      )}
    </div>
  )
}

export default InputSection
