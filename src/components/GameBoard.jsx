import Row from './Row.jsx';
import { MAX_GUESSES } from '../utils/gameLogic.js';

export default function GameBoard({ pastGuesses, currentGuess, solutionWord }) {
  return (
    <div className="board">
      {Array.from({ length: MAX_GUESSES }, (_, i) => {
        if (i < pastGuesses.length) return <Row key={i} guess={pastGuesses[i]} solution={solutionWord} />;
        if (i === pastGuesses.length) return <Row key={i} guess={currentGuess} />;
        return <Row key={i} />;
      })}
    </div>
  );
}
