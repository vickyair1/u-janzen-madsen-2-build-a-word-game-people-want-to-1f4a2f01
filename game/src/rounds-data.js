// rounds-data.js — the twelve vanish rounds: each round gives a big word, the
// letter positions that must vanish, the word that remains, and the two scenes
// (before / after) whose flip is the game's whole joke. Difficulty rises:
// rounds 1-9 vanish one letter, rounds 10-12 vanish two letters in order.

export const VANISH_ROUNDS = [
  {
    startWord: 'PLANET',
    vanishAt: [5],
    resultWord: 'PLANE',
    sceneBefore: 'planet',
    sceneAfter: 'plane',
    targetClue: 'Make it fly: something that carries people through the sky',
    winLine: 'The T vanished — a whole planet became an aeroplane!',
  },
  {
    startWord: 'FRIEND',
    vanishAt: [1],
    resultWord: 'FIEND',
    sceneBefore: 'friend',
    sceneAfter: 'fiend',
    targetClue: 'Make it wicked: a devilish troublemaker',
    winLine: 'The R vanished — your friend turned into a fiend!',
  },
  {
    startWord: 'SNAIL',
    vanishAt: [0],
    resultWord: 'NAIL',
    sceneBefore: 'snail',
    sceneAfter: 'nail',
    targetClue: 'Make it handy: a carpenter hammers it into wood',
    winLine: 'The S vanished — the snail left only a nail behind!',
  },
  {
    startWord: 'TRAIN',
    vanishAt: [0],
    resultWord: 'RAIN',
    sceneBefore: 'train',
    sceneAfter: 'rain',
    targetClue: 'Make it weather: water falling from grey clouds',
    winLine: 'The T vanished — the train dissolved into rain!',
  },
  {
    startWord: 'CHAIR',
    vanishAt: [0],
    resultWord: 'HAIR',
    sceneBefore: 'chair',
    sceneAfter: 'hair',
    targetClue: 'Make it grow: it covers your head',
    winLine: 'The C vanished — the chair grew hair!',
  },
  {
    startWord: 'CLOUD',
    vanishAt: [0],
    resultWord: 'LOUD',
    sceneBefore: 'cloud',
    sceneAfter: 'loud',
    targetClue: 'Make it noisy: the opposite of quiet',
    winLine: 'The C vanished — the cloud got LOUD!',
  },
  {
    startWord: 'BRIDGE',
    vanishAt: [4],
    resultWord: 'BRIDE',
    sceneBefore: 'bridge',
    sceneAfter: 'bride',
    targetClue: 'Make it a wedding: she walks down the aisle',
    winLine: 'The G vanished — the bridge became a bride!',
  },
  {
    startWord: 'PLATE',
    vanishAt: [0],
    resultWord: 'LATE',
    sceneBefore: 'plate',
    sceneAfter: 'late',
    targetClue: 'Make it tardy: the train has already gone',
    winLine: 'The P vanished — dinner is late!',
  },
  {
    startWord: 'GHOST',
    vanishAt: [0],
    resultWord: 'HOST',
    sceneBefore: 'ghost',
    sceneAfter: 'host',
    targetClue: 'Make it welcoming: the person who throws the party',
    winLine: 'The G vanished — the ghost became the host!',
  },
  {
    startWord: 'START',
    vanishAt: [0, 1],
    resultWord: 'ART',
    sceneBefore: 'start',
    sceneAfter: 'art',
    targetClue: 'Make it creative: paintings, music, sculpture',
    winLine: 'S and T vanished — the start became art!',
  },
  {
    startWord: 'HEART',
    vanishAt: [1, 3],
    resultWord: 'HAT',
    sceneBefore: 'heart',
    sceneAfter: 'hat',
    targetClue: 'Make it wearable: it sits on your head',
    winLine: 'E and R vanished — the heart became a hat!',
  },
  {
    startWord: 'STONE',
    vanishAt: [0, 1],
    resultWord: 'ONE',
    sceneBefore: 'stone',
    sceneAfter: 'one',
    targetClue: 'Make it count: the very first number',
    winLine: 'S and T vanished — the stone became number one!',
  },
];

// Words a wrong vanish can accidentally spell. The game names them in its
// feedback ("That makes HAT — a real word, but not the target!") instead of
// pretending they are nonsense, so every move teaches something.
export const ACCIDENTAL_WORDS = {
  PLANET: { 0: 'LANET', 1: 'PANET', 2: 'PLNET', 3: 'PLAET', 4: 'PLANT' },
  FRIEND: { 0: 'RIEND', 2: 'FREND', 3: 'FRIND', 4: 'FRIED', 5: 'FRIEN' },
  SNAIL: { 1: 'SAIL', 2: 'SNIL', 3: 'SNAL', 4: 'SNAI' },
  TRAIN: { 1: 'TAIN', 2: 'TRIN', 3: 'TRAN', 4: 'TRAI' },
  CHAIR: { 1: 'CAIR', 2: 'CHIR', 3: 'CHAR', 4: 'CHAI' },
  CLOUD: { 1: 'COUD', 2: 'CLUD', 3: 'CLOD', 4: 'CLOU' },
  BRIDGE: { 0: 'RIDGE', 1: 'BIDGE', 2: 'BRDGE', 3: 'BRIGE', 5: 'BRIDG' },
  PLATE: { 1: 'PATE', 2: 'PLTE', 3: 'PLAE', 4: 'PLAT' },
  GHOST: { 1: 'GOST', 2: 'GHST', 3: 'GHOT', 4: 'GHOS' },
  START: { 2: 'STAT', 3: 'STAR', 4: 'STAR' },
  HEART: { 0: 'EART', 2: 'HERT', 4: 'HEAR' },
  STONE: { 2: 'STNE', 3: 'STOE', 4: 'STON' },
};

export const REAL_ACCIDENTALS = new Set([
  'PLANT', 'FRIED', 'SAIL', 'CHAR', 'CLOD', 'RIDGE', 'PATE', 'PLAT',
  'HEAR', 'STAR', 'STAT',
]);
