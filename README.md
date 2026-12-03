[![u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/vickyair1/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/vickyair1/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# VANISH! — One Letter Disappears, the Meaning Flips

A complete, original word game that runs offline in desktop Chrome from its own files. An entry for [make.fun's "Build a Word Game People Want to Play" bounty](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).

Every round shows a big word and a target meaning. Click a letter tile and that letter vanishes: PLANET − T = PLANE, FRIEND − R = FIEND, BRIDGE − G = BRIDE. Pick the right letter and the illustrated scene flips with it — the planet becomes an aeroplane, your friend becomes a fiend. Pick wrong and the game tells you exactly why, even when you accidentally spell a different real word ("That makes PLANT — a real word! But it is not the target meaning.").

## What is in the game

- **Twelve vanish rounds with rising difficulty**: nine single-letter vanishes, then three double vanishes (START − S − T = ART) that demand planning.
- **Scenes that flip**: each word pair has its own bold illustration — planet/plane, snail/nail, ghost/host — so the meaning change is visible, not just spelled.
- **Readable feedback on every move**: solved, real-word-but-wrong-target, and not-a-word verdicts each get their own banner, colour and explanation.
- **A complete loop**: menu, how-to-play screen, 45-second round timer, score with time and streak bonuses, 25-point hints, a vanished-letters tray collecting every letter you made disappear, and a results screen with your magician title.
- **Keyboard and mouse**: click tiles or press 1–6, H for a hint, Enter for the next round.
- **Deterministic screenshot scenes**: open with `?shot=cover|howto|miss|end` to replay a fixed moment.

## Play it

Serve `game/` with any static server and open `index.html` — no install, no network. With Node: `node serve.ts`, then http://localhost:8080.

## Files

- `main.ts` — the handover program; `vendor/makefun-game.ts` is the kit's file, unchanged.
- `game/` — the playable game as static files: `index.html`, `style.css`, `src/rounds-data.js` (the twelve rounds and accidental words), `src/word-rules.js` (vanish judging, scoring, game state), `src/scene-art.js` (the flipping scene illustrations), `src/letter-tiles.js` (the giant clickable tiles), `src/feedback-banner.js` (verdict banners and the vanished tray), `src/score-board.js` (score, streak, timer HUD), `src/shots.js` (deterministic screenshot staging), `src/main.js` (screens and game loop).
- `screenshots/` — four real renders: the FRIEND → FIEND cover solve, the how-to-play screen, a PLANT near-miss, and the results screen.
- `shots.json` — the screenshot scenes and their URLs.

MIT licensed. Built for the make.fun word-game bounty; the bounty page is https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.
