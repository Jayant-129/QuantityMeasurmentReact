/**
 * ErrorCard.jsx - Displays error messages in a styled card.
 * @author - developer
 * @version - 1.0
 */

function ErrorCard({ message }) {
  if (!message) return null

  return (
    <div className="error-card">
      <span className="error-icon">⚠️</span>
      <span className="error-text">{message}</span>
    </div>
  )
}

export default ErrorCard
