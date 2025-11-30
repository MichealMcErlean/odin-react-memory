import '../styles/ScoreBoard.css'

export function ScoreBoard({score, hiScore}) {

  return (
    <div className="scoreboard">
      <p>Current Score: {score}</p>
      <p>High Score: {hiScore}</p>
    </div>
  )
}