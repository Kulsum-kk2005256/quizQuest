import React, { useState } from 'react'
import StartScreen from './ui/StartScreen'
import ResultScreen from './ui/ResultScreen'
import PhaserGame from './game/PhaserGame'

export default function App() {
  const [screen, setScreen] = useState('start') // 'start' | 'playing' | 'result'
  const [result, setResult] = useState(null) // {win: boolean, stats: {...}}

  function handlePlay() {
    setScreen('playing')
  }

  function handleResult(res) {
    setResult(res)
    setScreen('result')
  } 

  return (
    <div className="app-root">
      {screen === 'start' && <StartScreen onPlay={handlePlay} />}
      {screen === 'playing' && <PhaserGame onResult={handleResult} />}
      {screen === 'result' && (
        <ResultScreen result={result} onBack={() => setScreen('start')} />
      )}
    </div>
  )
}
