import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { pickRandomWord } from '../utils/words.js';
import { WORD_LENGTH, MAX_GUESSES, buildKeyStatuses } from '../utils/gameLogic.js';

export default function useWordle() {
  const [solutionWord, setSolutionWord] = useState(pickRandomWord);
  const [currentGuess, setCurrentGuess] = useState('');
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState('IN_PROGRESS');
  const [message, setMessage] = useState('');
  const live = useRef({ guess: '', past: [], status: 'IN_PROGRESS' });
  useEffect(() => {
    if (!message) return;
    const id = setTimeout(() => setMessage(''), 1500);
    return () => clearTimeout(id);
  }, [message]);
  const handleKey = useCallback(
    (key) => {
      const s = live.current;
      if (s.status !== 'IN_PROGRESS') return; 
      if (key === 'ENTER') {
        if (s.guess.length < WORD_LENGTH) return setMessage('Not enough letters');
        const submitted = s.guess;
        s.past = [...s.past, submitted];
        s.guess = '';
        setPastGuesses(s.past);
        setCurrentGuess('');
        if (submitted === solutionWord) s.status = 'WON';
        else if (s.past.length >= MAX_GUESSES) s.status = 'LOST';
        setGameStatus(s.status);
      } else if (key === 'BACKSPACE') {
        s.guess = s.guess.slice(0, -1);
        setCurrentGuess(s.guess);
      } else if (/^[A-Z]$/.test(key) && s.guess.length < WORD_LENGTH) {
        s.guess += key;
        setCurrentGuess(s.guess);
      }    }, [solutionWord] );

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      handleKey(e.key.toUpperCase()); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);  }, [handleKey]);

  const keyStatuses = useMemo(
    () => buildKeyStatuses(pastGuesses, solutionWord),
    [pastGuesses, solutionWord] );

  const restart = useCallback(() => {
    live.current = { guess: '', past: [], status: 'IN_PROGRESS' };
    setSolutionWord(pickRandomWord());
    setCurrentGuess('');
    setPastGuesses([]);
    setGameStatus('IN_PROGRESS');
    setMessage('');
  }, []);
  return { solutionWord, currentGuess, pastGuesses, gameStatus, keyStatuses, message, handleKey, restart };
}
