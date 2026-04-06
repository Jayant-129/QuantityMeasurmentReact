import { useState } from 'react'
import Header from './components/Header'
import HistoryPanel from './components/HistoryPanel'
import TypeSelector from './components/TypeSelector'
import ActionSelector from './components/ActionSelector'
import InputSection from './components/InputSection'
import ResultCard from './components/ResultCard'
import ErrorCard from './components/ErrorCard'
import {
  UNIT_CONFIG,
  convertQuantity,
  compareQuantity,
  addQuantity,
  subtractQuantity,
  divideQuantity,
  getOperationHistory,
} from './services/api'

/**
 * App.jsx - Root component for the Quantity Measurement React app.
 * Manages all state and orchestrates child components.
 * @author - developer
 * @version - 1.0
 */
function App() {
  // ── State ──
  const [type, setType] = useState('Length')
  const [action, setAction] = useState('Conversion')
  const [fromUnit, setFromUnit] = useState('')
  const [toUnit, setToUnit] = useState('')
  const [fromValue, setFromValue] = useState('')
  const [toValue, setToValue] = useState('')
  const [operator, setOperator] = useState('+')
  const [result, setResult] = useState(null)
  const [resultUnit, setResultUnit] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [historyOpen, setHistoryOpen] = useState(false)
  const [history, setHistory] = useState([])

  const measurementType = UNIT_CONFIG[type]?.measurementType || ''
  const units = UNIT_CONFIG[type]?.units || []

  // ── Handlers ──

  function handleTypeChange(newType) {
    setType(newType)
    setFromUnit('')
    setToUnit('')
    setFromValue('')
    setToValue('')
    setResult(null)
    setResultUnit('')
    setError('')
  }

  function handleActionChange(newAction) {
    setAction(newAction)
    setFromValue('')
    setToValue('')
    setResult(null)
    setResultUnit('')
    setError('')
  }

  async function handleCalculate() {
    const fVal = parseFloat(fromValue)
    if (isNaN(fVal) || !fromUnit) return

    setLoading(true)
    setError('')

    try {
      if (action === 'Conversion') {
        if (!toUnit) return setLoading(false)
        const data = await convertQuantity(fVal, fromUnit, toUnit, measurementType)
        if (data.error) {
          setError(data.errorMessage || 'Conversion failed')
          setResult(null)
        } else {
          setToValue(String(data.resultValue))
          setResult(data.resultValue)
          setResultUnit(data.resultUnit || toUnit)
        }
      } else if (action === 'Comparison') {
        const tVal = parseFloat(toValue)
        if (isNaN(tVal) || !toUnit) return setLoading(false)
        const data = await compareQuantity(fVal, fromUnit, tVal, toUnit, measurementType)
        if (data.error) {
          setError(data.errorMessage || 'Comparison failed')
          setResult(null)
        } else {
          const isEqual = data.resultString === 'true'
          const sentence = isEqual
            ? `${fVal} ${fromUnit} is EQUAL to ${tVal} ${toUnit}`
            : `${fVal} ${fromUnit} is NOT EQUAL to ${tVal} ${toUnit}`
          setResult(sentence)
          setResultUnit('')
        }
      } else {
        // Arithmetic
        const tVal = parseFloat(toValue)
        if (isNaN(tVal) || !toUnit) return setLoading(false)

        let data
        switch (operator) {
          case '+':
            data = await addQuantity(fVal, fromUnit, tVal, toUnit, measurementType)
            break
          case '-':
            data = await subtractQuantity(fVal, fromUnit, tVal, toUnit, measurementType)
            break
          case '/':
            data = await divideQuantity(fVal, fromUnit, tVal, toUnit, measurementType)
            break
          default:
            data = await addQuantity(fVal, fromUnit, tVal, toUnit, measurementType)
        }

        if (data.error) {
          setError(data.errorMessage || 'Operation failed')
          setResult(null)
        } else {
          setResult(data.resultValue)
          setResultUnit(data.resultUnit || fromUnit)
        }
      }
    } catch (err) {
      setError(err.message || 'An error occurred')
      setResult(null)
    } finally {
      setLoading(false)
    }
  }

  async function loadHistory() {
    try {
      const opMap = {
        Conversion: 'CONVERT',
        Comparison: 'COMPARE',
        Arithmetic: 'ADD',
      }
      const data = await getOperationHistory(opMap[action] || 'CONVERT')
      setHistory(Array.isArray(data) ? data : [])
    } catch {
      setHistory([])
    }
  }

  function toggleHistory() {
    setHistoryOpen(!historyOpen)
    if (!historyOpen) loadHistory()
  }

  // ── Render ──
  return (
    <div className="app-container">
      <Header onHistoryToggle={toggleHistory} />

      <div className="layout-wrapper">
        <HistoryPanel open={historyOpen} history={history} />

        <main className="main-content">
          <div className="content-inner">
            <TypeSelector type={type} onChange={handleTypeChange} />
            <ActionSelector action={action} onChange={handleActionChange} />

            {error && <ErrorCard message={error} />}

            <InputSection
              action={action}
              units={units}
              fromUnit={fromUnit}
              toUnit={toUnit}
              fromValue={fromValue}
              toValue={toValue}
              operator={operator}
              onFromUnitChange={setFromUnit}
              onToUnitChange={setToUnit}
              onFromValueChange={setFromValue}
              onToValueChange={setToValue}
              onOperatorChange={setOperator}
              onCalculate={handleCalculate}
              loading={loading}
            />

            {result !== null && action !== 'Conversion' && (
              <ResultCard value={result} unit={resultUnit} />
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
