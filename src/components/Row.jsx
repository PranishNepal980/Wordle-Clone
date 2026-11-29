import Tile from './Tile.jsx';
import { WORD_LENGTH, evaluateGuess } from '../utils/gameLogic.js';

export default function Row({ guess = '', solution = null }) {
  const statuses = solution ? evaluateGuess(guess, solution) : [];
  return (
    <div className="row">
      {Array.from({ length: WORD_LENGTH }, (_, i) => (
        <Tile key={i} letter={guess[i]} status={statuses[i]} />
      ))}
    </div>
  );
}
