// word-rules.js — the pure rules of VANISH!: what a vanish does to a word,
// how a round is scored, and when the game is won. No DOM in here, so the
// headless test can play whole games against these functions directly.

import { VANISH_ROUNDS, ACCIDENTAL_WORDS, REAL_ACCIDENTALS } from './rounds-data.js';

export const ROUND_SECONDS = 45;
export const BASE_POINTS = 100;
export const HINT_COST = 25;
export const MISS_COST = 15;

export function wordAfterVanish(startWord, vanishedIndexes) {
  const gone = new Set(vanishedIndexes);
  return [...startWord].filter((_, i) => !gone.has(i)).join('');
}

export function judgeVanish(round, vanishedIndexes) {
  const made = wordAfterVanish(round.startWord, vanishedIndexes);
  if (made === round.resultWord) {
    return { outcome: 'solved', madeWord: made };
  }
  const single = vanishedIndexes.length === 1 ? vanishedIndexes[0] : null;
  const named = single !== null ? (ACCIDENTAL_WORDS[round.startWord] || {})[single] : undefined;
  if (named && REAL_ACCIDENTALS.has(named)) {
    return { outcome: 'real-word-wrong-target', madeWord: made };
  }
  return { outcome: 'not-a-word', madeWord: made };
}

export function scoreForSolve(secondsLeft, streakBefore, misses, usedHint) {
  const timeBonus = Math.max(0, Math.floor(secondsLeft)) * 2;
  const streakBonus = Math.min(streakBefore, 5) * 10;
  const raw = BASE_POINTS + timeBonus + streakBonus - misses * MISS_COST - (usedHint ? HINT_COST : 0);
  return Math.max(20, raw);
}

export function createGameState() {
  return {
    roundIndex: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    solvedCount: 0,
    vanishedLetters: [],
    finished: false,
    results: [],
  };
}

export function currentRound(state) {
  return VANISH_ROUNDS[state.roundIndex];
}

export function recordSolve(state, points, lettersGone) {
  state.score += points;
  state.streak += 1;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  state.solvedCount += 1;
  state.vanishedLetters.push(...lettersGone);
  state.results.push({ round: state.roundIndex, solved: true, points });
  advanceRound(state);
}

export function recordTimeout(state) {
  state.streak = 0;
  state.results.push({ round: state.roundIndex, solved: false, points: 0 });
  advanceRound(state);
}

function advanceRound(state) {
  state.roundIndex += 1;
  if (state.roundIndex >= VANISH_ROUNDS.length) {
    state.finished = true;
  }
}

export function finalTitle(state) {
  if (state.solvedCount === VANISH_ROUNDS.length) return 'Master Vanisher';
  if (state.solvedCount >= 9) return 'Grand Illusionist';
  if (state.solvedCount >= 6) return 'Letter Magician';
  if (state.solvedCount >= 3) return 'Vanish Apprentice';
  return 'Stagehand';
}

export function stateHash(state) {
  const text = JSON.stringify([
    state.roundIndex, state.score, state.streak, state.bestStreak,
    state.solvedCount, state.vanishedLetters.join(''), state.finished,
  ]);
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    hash = ((hash << 5) - hash + text.charCodeAt(i)) | 0;
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}
