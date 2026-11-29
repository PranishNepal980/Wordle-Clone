export const WORD_LENGTH = 5;
export const MAX_GUESSES = 6;

export function evaluateGuess(guess, solution) {
  const result = Array(WORD_LENGTH).fill('absent');
  const remaining = {};

  for (let i = 0; i < WORD_LENGTH; i++) {
    if (guess[i] === solution[i]) result[i] = 'correct';
    else remaining[solution[i]] = (remaining[solution[i]] || 0) + 1;
  }
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (result[i] === 'correct') continue;
    if (remaining[guess[i]] > 0) {
      result[i] = 'present';
      remaining[guess[i]]--;
    }
  }
  return result;
}

const PRIORITY = { absent: 1, present: 2, correct: 3 };

export function buildKeyStatuses(pastGuesses, solution) {
  const statuses = {};
  pastGuesses.forEach((guess) => {
    evaluateGuess(guess, solution).forEach((status, i) => {
      const letter = guess[i];
      if (!statuses[letter] || PRIORITY[status] > PRIORITY[statuses[letter]]) {
        statuses[letter] = status;
      }
    });
  });
  return statuses;
}
