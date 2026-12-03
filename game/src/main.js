// main.js — VANISH! screens and game loop: menu, how-to-play, the twelve
// vanish rounds, and the results screen. Wires the tiles, scenes, feedback
// and score board together; all rules live in word-rules.js.

import { VANISH_ROUNDS } from './rounds-data.js';
import {
  ROUND_SECONDS, createGameState, currentRound, judgeVanish,
  scoreForSolve, recordSolve, recordTimeout, finalTitle,
} from './word-rules.js';
import { sceneSvg } from './scene-art.js';
import { renderLetterTiles, shakeTiles, previewWord } from './letter-tiles.js';
import { showFeedback, feedbackForVerdict, renderVanishedTray } from './feedback-banner.js';
import { renderScoreBoard, renderTimeBar } from './score-board.js';
import { stageShotScene } from './shots.js';

const $ = (id) => document.getElementById(id);

const els = {
  screens: { menu: $('screen-menu'), howto: $('screen-howto'), play: $('screen-play'), end: $('screen-end') },
  hud: { score: $('hud-score'), streak: $('hud-streak'), round: $('hud-round'), solved: $('hud-solved') },
  timeBar: $('time-bar'),
  targetClue: $('target-clue'),
  vanishCount: $('vanish-count'),
  sceneBefore: $('scene-before'),
  sceneAfter: $('scene-after'),
  sceneBeforeWord: $('scene-before-word'),
  sceneAfterWord: $('scene-after-word'),
  tiles: $('tiles'),
  preview: $('preview-line'),
  feedback: $('feedback'),
  tray: $('vanished-tray'),
  hintButton: $('btn-hint'),
  nextButton: $('btn-next'),
  endScore: $('end-score'),
  endStats: $('end-stats'),
  endTitle: $('end-title'),
  status: $('status'),
};

let state = createGameState();
let picked = [];
let misses = 0;
let usedHint = false;
let hintIndex = -1;
let roundLocked = false;
let secondsLeft = ROUND_SECONDS;
let timerId = null;
let shotMode = false;

function showScreen(name) {
  Object.entries(els.screens).forEach(([key, el]) => {
    el.classList.toggle('screen-active', key === name);
  });
}

function announce(text) {
  els.status.textContent = text;
}

function renderScenes(round, solved) {
  els.sceneBefore.innerHTML = sceneSvg(round.sceneBefore);
  els.sceneBeforeWord.textContent = round.startWord;
  if (solved) {
    els.sceneAfter.innerHTML = sceneSvg(round.sceneAfter);
    els.sceneAfterWord.textContent = round.resultWord;
    els.sceneAfter.closest('.scene-card').classList.add('scene-flipped');
  } else {
    els.sceneAfter.innerHTML = '<div class="scene-mystery">?</div>';
    els.sceneAfterWord.textContent = '???';
    els.sceneAfter.closest('.scene-card').classList.remove('scene-flipped');
  }
}

function renderRound() {
  const round = currentRound(state);
  picked = [];
  misses = 0;
  usedHint = false;
  hintIndex = -1;
  roundLocked = false;
  secondsLeft = ROUND_SECONDS;
  els.targetClue.textContent = round.targetClue;
  els.vanishCount.textContent = round.vanishAt.length === 1
    ? 'VANISH 1 LETTER'
    : `VANISH ${round.vanishAt.length} LETTERS`;
  renderScenes(round, false);
  renderLetterTiles(els.tiles, round.startWord, picked, {});
  els.preview.textContent = `${round.startWord} → ?`;
  showFeedback(els.feedback, 'ready', 'Click a letter to vanish it!', 'Match the target meaning. Faster = more points.');
  els.nextButton.classList.add('hidden');
  els.hintButton.disabled = false;
  renderScoreBoard(els.hud, state, VANISH_ROUNDS.length);
  renderVanishedTray(els.tray, state.vanishedLetters);
  renderTimeBar(els.timeBar, secondsLeft, ROUND_SECONDS);
  announce(`Round ${state.roundIndex + 1}. ${round.targetClue}`);
  startTimer();
}

function startTimer() {
  stopTimer();
  if (shotMode) return;
  timerId = setInterval(() => {
    secondsLeft -= 0.25;
    renderTimeBar(els.timeBar, secondsLeft, ROUND_SECONDS);
    if (secondsLeft <= 0) onTimeout();
  }, 250);
}

function stopTimer() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
}

function onTilePick(index) {
  if (roundLocked) return;
  const round = currentRound(state);
  if (picked.includes(index)) {
    picked = picked.filter((i) => i !== index);
  } else {
    picked.push(index);
  }
  renderLetterTiles(els.tiles, round.startWord, picked, { hintIndex });
  els.preview.textContent = `${round.startWord} → ${previewWord(round.startWord, picked) || '?'}`;
  if (picked.length >= round.vanishAt.length) {
    judgePick();
  }
}

function judgePick() {
  const round = currentRound(state);
  const verdict = judgeVanish(round, picked);
  const fb = feedbackForVerdict(verdict, round);
  if (verdict.outcome === 'solved') {
    roundLocked = true;
    stopTimer();
    const points = scoreForSolve(secondsLeft, state.streak, misses, usedHint);
    renderLetterTiles(els.tiles, round.startWord, picked, { ghostIndexes: picked, locked: true });
    renderScenes(round, true);
    showFeedback(els.feedback, fb.kind, fb.headline, `${fb.detail}  +${points} points!`);
    els.preview.textContent = `${round.startWord} → ${round.resultWord}`;
    const goneLetters = picked.map((i) => round.startWord[i]);
    recordSolve(state, points, goneLetters);
    renderScoreBoard(els.hud, state, VANISH_ROUNDS.length);
    els.hud.round.textContent = `ROUND ${state.results.length} / ${VANISH_ROUNDS.length}`;
    renderVanishedTray(els.tray, state.vanishedLetters);
    els.hintButton.disabled = true;
    els.nextButton.textContent = state.finished ? 'SEE RESULTS →' : 'NEXT ROUND →';
    els.nextButton.classList.remove('hidden');
    announce(`${fb.headline} ${fb.detail}`);
  } else {
    misses += 1;
    shakeTiles(els.tiles);
    showFeedback(els.feedback, fb.kind, fb.headline, fb.detail);
    announce(fb.headline);
    const wrongPick = [...picked];
    picked = [];
    if (shotMode) {
      // Screenshot staging freezes the near-miss: the wrong tile stays lit.
      renderLetterTiles(els.tiles, round.startWord, wrongPick, { hintIndex });
      els.preview.textContent = `${round.startWord} → ${verdict.madeWord}`;
    } else {
      setTimeout(() => {
        if (!roundLocked) {
          renderLetterTiles(els.tiles, round.startWord, picked, { hintIndex });
          els.preview.textContent = `${round.startWord} → ?`;
        }
      }, 650);
    }
  }
}

function onTimeout() {
  if (roundLocked) return;
  roundLocked = true;
  stopTimer();
  const round = currentRound(state);
  renderLetterTiles(els.tiles, round.startWord, round.vanishAt, { ghostIndexes: round.vanishAt, locked: true });
  renderScenes(round, true);
  showFeedback(els.feedback, 'miss', `Time! ${round.startWord} → ${round.resultWord}`, round.winLine);
  els.preview.textContent = `${round.startWord} → ${round.resultWord}`;
  recordTimeout(state);
  renderScoreBoard(els.hud, state, VANISH_ROUNDS.length);
  els.hud.round.textContent = `ROUND ${state.results.length} / ${VANISH_ROUNDS.length}`;
  els.hintButton.disabled = true;
  els.nextButton.textContent = state.finished ? 'SEE RESULTS →' : 'NEXT ROUND →';
  els.nextButton.classList.remove('hidden');
  announce(`Time up. The answer was ${round.resultWord}.`);
}

function onHint() {
  if (roundLocked || usedHint) return;
  const round = currentRound(state);
  usedHint = true;
  hintIndex = round.vanishAt.find((i) => !picked.includes(i));
  renderLetterTiles(els.tiles, round.startWord, picked, { hintIndex });
  showFeedback(els.feedback, 'near', 'Hint: the glowing letter vanishes!', 'Hint costs 25 points from this round.');
  els.hintButton.disabled = true;
}

function onNext() {
  if (state.finished) {
    showEndScreen();
  } else {
    renderRound();
  }
}

function showEndScreen() {
  stopTimer();
  showScreen('end');
  els.endScore.textContent = String(state.score);
  els.endTitle.textContent = finalTitle(state);
  els.endStats.innerHTML = '';
  const lines = [
    `Rounds solved: ${state.solvedCount} / ${VANISH_ROUNDS.length}`,
    `Best streak: x${state.bestStreak}`,
    `Letters vanished: ${state.vanishedLetters.join(' ') || 'none'}`,
  ];
  lines.forEach((line) => {
    const div = document.createElement('div');
    div.className = 'end-stat-line';
    div.textContent = line;
    els.endStats.appendChild(div);
  });
  announce(`Game over. Score ${state.score}. ${finalTitle(state)}.`);
}

function startGame() {
  state = createGameState();
  showScreen('play');
  renderRound();
}

function wireControls() {
  $('btn-play').addEventListener('click', startGame);
  $('btn-howto').addEventListener('click', () => showScreen('howto'));
  $('btn-howto-play').addEventListener('click', startGame);
  $('btn-howto-back').addEventListener('click', () => showScreen('menu'));
  $('btn-again').addEventListener('click', startGame);
  $('btn-end-menu').addEventListener('click', () => showScreen('menu'));
  els.hintButton.addEventListener('click', onHint);
  els.nextButton.addEventListener('click', onNext);
  els.tiles.addEventListener('click', (event) => {
    const tile = event.target.closest('.tile');
    if (tile) onTilePick(Number(tile.dataset.index));
  });
  document.addEventListener('keydown', (event) => {
    if (!els.screens.play.classList.contains('screen-active')) return;
    const num = Number(event.key);
    if (num >= 1 && num <= 9) onTilePick(num - 1);
    else if (event.key === 'h' || event.key === 'H') onHint();
    else if (event.key === 'Enter' && !els.nextButton.classList.contains('hidden')) onNext();
  });
}

const api = {
  startGame, showScreen, onTilePick, onNext, onHint, renderRound, showEndScreen,
  getState: () => state,
  setState: (next) => { state = next; },
  setShotMode: (on) => { shotMode = on; document.body.classList.toggle('shot-mode', on); },
  setSecondsLeft: (s) => { secondsLeft = s; renderTimeBar(els.timeBar, s, ROUND_SECONDS); },
  els,
};

wireControls();
showScreen('menu');
stageShotScene(api);
