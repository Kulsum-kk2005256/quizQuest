# Quiz Game (React + Phaser)

The project uses Phaser integrated with React for structured UI and scene management.

## How to run
1. Install dependencies: `npm install`
2. Run dev server: `npm run dev`
3. Open `http://localhost:5173` in your browser

## Gameplay
- Start Screen: Title + “Play” button.  
- Quiz Scene:  
  - Answer multiple-choice questions.  
  - Correct answers play a *chime* and add score.  
  - Wrong answers play a *buzzer*. 
  - Has a Timer, game ends when the timer ends.
- Result Screen: Shows “You Win” or “Try Again” and lets you restart.

## Tools Used
- Phaser 3 – Game engine  
- React 18 – UI framework  
- Vite – Dev server  

## 💡 Design Notes
Simple quiz concept to focus on:
- Clean structure (React + Phaser integration)
- Clear feedback through sounds and transitions
- Smooth and responsive gameplay  

## Notes
- All logic runs client-side.
