/**
 * ResultCard.jsx - Displays the result of comparison/arithmetic operations.
 * @author - developer
 * @version - 1.0
 */
import { useEffect, useRef } from 'react'

function ResultCard({ value, unit }) {
  const valueRef = useRef(null)

  useEffect(() => {
    if (valueRef.current) {
      valueRef.current.classList.remove('animate')
      // Force reflow
      void valueRef.current.offsetWidth
      valueRef.current.classList.add('animate')
    }
  }, [value])

  const displayValue = value !== null && value !== undefined && value !== '' ? value : '—'

  return (
    <div className="result-card" id="result-card">
      <div className="result-label">Result</div>
      <div className="result-body">
        <span ref={valueRef} id="result-value" className="result-value">
          {displayValue}
        </span>
        {unit && (
          <span id="result-unit" className="result-unit">{unit}</span>
        )}
      </div>
    </div>
  )
}

export default ResultCard
