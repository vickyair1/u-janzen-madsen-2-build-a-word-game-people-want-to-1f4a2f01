// feedback-banner.js — the big readable feedback line under the tiles:
// every vanish gets an instant verdict in plain words, so the player always
// knows what happened and why. Also renders the vanished-letters tray.

export function showFeedback(bannerEl, kind, headline, detail) {
  bannerEl.className = `feedback feedback-${kind}`;
  bannerEl.innerHTML = '';
  const head = document.createElement('div');
  head.className = 'feedback-headline';
  head.textContent = headline;
  bannerEl.appendChild(head);
  if (detail) {
    const sub = document.createElement('div');
    sub.className = 'feedback-detail';
    sub.textContent = detail;
    bannerEl.appendChild(sub);
  }
}

export function feedbackForVerdict(verdict, round) {
  if (verdict.outcome === 'solved') {
    return { kind: 'win', headline: `${round.startWord} → ${round.resultWord}!`, detail: round.winLine };
  }
  if (verdict.outcome === 'real-word-wrong-target') {
    return {
      kind: 'near',
      headline: `That makes ${verdict.madeWord} — a real word!`,
      detail: 'But it is not the target meaning. The letter pops back — try another.',
    };
  }
  return {
    kind: 'miss',
    headline: `${verdict.madeWord} is not a word.`,
    detail: 'The letter pops back. Vanish a different one!',
  };
}

export function renderVanishedTray(trayEl, letters) {
  trayEl.innerHTML = '';
  const label = document.createElement('span');
  label.className = 'tray-label';
  label.textContent = 'VANISHED:';
  trayEl.appendChild(label);
  if (letters.length === 0) {
    const empty = document.createElement('span');
    empty.className = 'tray-empty';
    empty.textContent = 'no letters yet — vanish one!';
    trayEl.appendChild(empty);
    return;
  }
  letters.forEach((letter) => {
    const chip = document.createElement('span');
    chip.className = 'tray-chip';
    chip.textContent = letter;
    trayEl.appendChild(chip);
  });
}
