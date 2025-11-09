import Phaser from 'phaser'
import { QUESTIONS } from '../../data/questions'

export default class QuizScene extends Phaser.Scene {
  constructor(config) {
    super({ key: 'QuizScene' })
    this.onResult = config.onResult
    this.totalTime = 15 // seconds
  }

  preload() {
    this.load.audio('click', '/assets/sfx_click.wav')
    this.load.audio('correct', '/assets/sfx_correct.wav')
    this.load.audio('wrong', '/assets/sfx_wrong.wav')
  }

  create() {
    this.currentIndex = 0
    this.correctCount = 0
    this.wrongCount = 0

    this.timer = this.totalTime
    this.timerText = this.add.text(700, 20, `Time: ${this.timer}`, { font: '18px Arial', color: '#333' })

    this.clickSfx = this.sound.add('click')
    this.correctSfx = this.sound.add('correct')
    this.wrongSfx = this.sound.add('wrong')

    this.questionText = this.add.text(400, 120, '', { font: '22px Arial', color: '#111', align: 'center', wordWrap: { width: 700 } }).setOrigin(0.5)

    this.optionButtons = []
    for (let i = 0; i < 4; i++) {
      const y = 220 + i * 70
      const btn = this.add.text(400, y, '', { font: '20px Arial', backgroundColor: '#fff', padding: 10, color: '#000' })
        .setOrigin(0.5)
        .setInteractive({ useHandCursor: true })

      btn.on('pointerdown', () => this.handleAnswer(i))
      this.optionButtons.push(btn)
    }

    this.feedbackText = this.add.text(400, 520, '', { font: '20px Arial', color: '#000' }).setOrigin(0.5)

    const rect = this.add.rectangle(400, 300, 760, 520)
      .setStrokeStyle(2, 0x999999)
      .setFillStyle(0xffffff, 0.6)
    rect.setDepth(-1)

    this.startTimer()
    this.showQuestion()
  }

  startTimer() {
    this.timeEvent = this.time.addEvent({ delay: 1000, callback: () => {
      this.timer -= 1
      this.timerText.setText(`Time: ${this.timer}`)
      if (this.timer <= 0) {
        this.endGame(false)
      }
    }, callbackScope: this, loop: true })
  }

  showQuestion() {
    if (this.currentIndex >= QUESTIONS.length) {
      const win = this.correctCount >= QUESTIONS.length
      this.endGame(win)
      return
    }

    const q = QUESTIONS[this.currentIndex]
    this.questionText.setText(`${this.currentIndex + 1}. ${q.q}`)

    q.options.forEach((opt, idx) => {
      const btn = this.optionButtons[idx]
      btn.setText(opt)
      btn.setStyle({ backgroundColor: '#ffffff' })
      btn.alpha = 1
      btn.setScale(1)
    })

    this.feedbackText.setText('')
  }

  handleAnswer(choiceIdx) {
    this.clickSfx?.play()
    const q = QUESTIONS[this.currentIndex]
    const correct = q.answer === choiceIdx

    const btn = this.optionButtons[choiceIdx]

    if (correct) {
      this.correctSfx?.play()
      this.correctCount += 1
      this.showFeedback('Correct!')
      this.tweens.add({ targets: btn, scale: 1.05, duration: 150, yoyo: true })
    } else {
      this.wrongSfx?.play()
      this.wrongCount += 1
      this.showFeedback('Wrong!')
      this.tweens.add({ targets: btn, alpha: 0.4, duration: 150, yoyo: true })
    }

    this.time.delayedCall(700, () => {
      this.currentIndex += 1
      if (this.wrongCount >= 3) {
        this.endGame(false)
      } else {
        this.showQuestion()
      }
    })
  }

  showFeedback(text) {
    this.feedbackText.setText(text)
    this.tweens.add({ targets: this.feedbackText, alpha: 0, duration: 700, yoyo: true, repeat: 0 })
  }

  endGame(win) {
    if (this.timeEvent) this.timeEvent.remove()
    if (this.onResult) {
      const result = { win, correct: this.correctCount, total: QUESTIONS.length }
      this.time.delayedCall(200, () => {
        this.onResult(result)
      })
    }
  }
}
