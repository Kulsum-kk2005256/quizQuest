import React, { useEffect, useRef } from 'react'
import Phaser from 'phaser'
import QuizScene from './scenes/QuizScene'

export default function PhaserGame({ onResult }) {
  const gameRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    const config = {
      type: Phaser.AUTO,
      width: 800,
      height: 600,
      parent: containerRef.current,
      backgroundColor: '#f5f5f5',
      scene: [ new QuizScene({ onResult }) ]
    }

    gameRef.current = new Phaser.Game(config)

    return () => {
      if (gameRef.current) {
        gameRef.current.destroy(true)
        gameRef.current = null
      }
    }
  }, [onResult])

  return (
    <div className="phaser-container">
      <div ref={containerRef} />
    </div>
  )
}
