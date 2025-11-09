import React from 'react'

export default function StartScreen({ onPlay }) {
  return (
    <div className="start-screen">
      <h1 className="title">✨Quiz Quest✨</h1>
      <p className="subtitle">Answer the questions before time runs out!</p>
      <button className="play-btn" onClick={onPlay}>Play</button>
    </div>
  )
}
