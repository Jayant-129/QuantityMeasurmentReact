/**
 * Header.jsx - App header with gradient title and history toggle.
 * @author - developer
 * @version - 1.0
 */

function Header({ onHistoryToggle }) {
  return (
    <header className="app-header">
      <button
        id="history-toggle"
        className="history-btn"
        aria-label="Toggle History"
        onClick={onHistoryToggle}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
        <span>History</span>
      </button>
      <h1 className="app-title">Quantity Measurement</h1>
    </header>
  )
}

export default Header
