// score-board.js — the top HUD: score, streak flame count, round counter
// and the shrinking time bar. One job: keep the player's standing readable
// at a glance from across the room.

export function renderScoreBoard(els, state, totalRounds) {
  els.score.textContent = String(state.score);
  els.streak.textContent = state.streak > 1 ? `STREAK x${state.streak}` : 'STREAK —';
  els.round.textContent = `ROUND ${Math.min(state.roundIndex + 1, totalRounds)} / ${totalRounds}`;
  els.solved.textContent = `SOLVED ${state.solvedCount}`;
}

export function renderTimeBar(barEl, secondsLeft, roundSeconds) {
  const fraction = Math.max(0, Math.min(1, secondsLeft / roundSeconds));
  barEl.style.width = `${Math.round(fraction * 100)}%`;
  barEl.classList.toggle('time-low', secondsLeft <= 10);
}
