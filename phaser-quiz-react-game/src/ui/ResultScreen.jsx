import React from 'react'

export default function ResultScreen({ result, onRestart, onBack }) {
  if (!result) return null
  return (
    <div className="result-screen">
      <h2>{result.win ? 'You Win 🎉' : 'Try Again 😅'}</h2>
      <p>Score: {result.correct} / {result.total}</p>
      <div className="result-actions">
        <button onClick={() => onBack()}>Play Again</button>
      </div>
    </div>
  )
}
