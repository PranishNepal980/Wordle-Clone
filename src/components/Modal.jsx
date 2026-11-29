export default function Modal({ gameStatus, solutionWord, guessCount, onRestart }) {
  if (gameStatus === 'IN_PROGRESS') return null;
  const won = gameStatus === 'WON';
  return (
    <div className="overlay">
      <div className="modal">
        <h2>{won ? '🎉 You won!' : 'Game over'}</h2>
        <p>{won ? `Solved in ${guessCount} ${guessCount === 1 ? 'guess' : 'guesses'}.` : 'The correct word was:'}</p>
        {!won && <p className="solution">{solutionWord}</p>}
        <button className="play-again" onClick={onRestart}>Play again</button>
      </div> </div> ); }
