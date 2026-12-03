// letter-tiles.js — the giant clickable letter tiles: rendering them,
// marking a letter as vanishing, ghosting it out, and shaking the row when
// a vanish makes nonsense. Tiles are real buttons, so mouse and keyboard
// (number keys, handled in main.js) drive the same code path.

export function renderLetterTiles(container, word, pickedIndexes, options = {}) {
  container.innerHTML = '';
  [...word].forEach((letter, index) => {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'tile';
    tile.dataset.index = String(index);
    tile.setAttribute('aria-label', `Vanish the letter ${letter}, tile ${index + 1}`);
    if (pickedIndexes.includes(index)) tile.classList.add('tile-picked');
    if (options.ghostIndexes && options.ghostIndexes.includes(index)) tile.classList.add('tile-ghost');
    if (options.hintIndex === index) tile.classList.add('tile-hint');
    if (options.locked) tile.disabled = true;
    const face = document.createElement('span');
    face.className = 'tile-letter';
    face.textContent = letter;
    const key = document.createElement('span');
    key.className = 'tile-key';
    key.textContent = String(index + 1);
    tile.append(face, key);
    container.appendChild(tile);
  });
}

export function shakeTiles(container) {
  container.classList.remove('tiles-shake');
  void container.offsetWidth;
  container.classList.add('tiles-shake');
}

export function previewWord(word, pickedIndexes) {
  const gone = new Set(pickedIndexes);
  return [...word].filter((_, i) => !gone.has(i)).join('');
}
