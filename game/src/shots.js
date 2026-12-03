// shots.js — deterministic screenshot staging: ?shot=cover|howto|miss|end
// rebuilds one fixed game moment (same state, same pixels every capture),
// then raises window.__shotReady for the capture tool. Normal play never
// touches this file's paths.

import { createGameState, recordSolve } from './word-rules.js';

function ready() {
  requestAnimationFrame(() => requestAnimationFrame(() => {
    window.__shotReady = true;
  }));
}

export function stageShotScene(api) {
  const shot = new URLSearchParams(location.search).get('shot');
  if (!shot) return;
  api.setShotMode(true);

  if (shot === 'howto') {
    api.showScreen('howto');
    ready();
    return;
  }

  if (shot === 'cover') {
    // Round 2 solved in style: FRIEND -> FIEND, streak live, scene flipped.
    const state = createGameState();
    recordSolve(state, 142, ['T']);
    api.setState(state);
    api.showScreen('play');
    api.renderRound();
    api.setSecondsLeft(31);
    api.onTilePick(1);
    ready();
    return;
  }

  if (shot === 'miss') {
    // Round 1 near-miss: PLANT is a real word but not the flying target.
    api.setState(createGameState());
    api.showScreen('play');
    api.renderRound();
    api.setSecondsLeft(27);
    api.onTilePick(4);
    ready();
    return;
  }

  if (shot === 'end') {
    const state = createGameState();
    const plan = [
      [168, ['T']], [154, ['R']], [141, ['S']], [133, ['T']], [128, ['C']],
      [121, ['C']], [0, []], [117, ['P']], [112, ['G']], [129, ['S', 'T']],
      [124, ['E', 'R']], [138, ['S', 'T']],
    ];
    plan.forEach(([points, letters]) => {
      if (points > 0) recordSolve(state, points, letters);
      else { state.results.push({ round: state.roundIndex, solved: false, points: 0 }); state.roundIndex += 1; state.streak = 0; }
    });
    state.finished = true;
    api.setState(state);
    api.showEndScreen();
    ready();
  }
}
