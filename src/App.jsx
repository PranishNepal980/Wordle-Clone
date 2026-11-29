import useWordle from './hooks/useWordle.js';
import GameBoard from './components/GameBoard.jsx';
import Keyboard from './components/Keyboard.jsx';
import Modal from './components/Modal.jsx';

export default function App() {
  const g = useWordle();
  return (
    <div className="app">
      <header><h1>WORDLE</h1></header>
      <div className="toast-slot">{g.message && <div className="toast">{g.message}</div>}</div>
      <GameBoard pastGuesses={g.pastGuesses} currentGuess={g.currentGuess} solutionWord={g.solutionWord} />
      <Keyboard keyStatuses={g.keyStatuses} onKey={g.handleKey} />
      <Modal gameStatus={g.gameStatus} solutionWord={g.solutionWord} guessCount={g.pastGuesses.length} onRestart={g.restart} />
    </div>
  );
}
