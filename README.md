[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/miuoas47-gif/mirror-harbor-spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/miuoas47-gif/mirror-harbor-spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

# Mirror Harbor — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/miuoas47-gif/mirror-harbor-spot-the-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/miuoas47-gif/mirror-harbor-spot-the-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

An original spot-the-difference game for the make.fun bounty
[Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).
Two near-identical canvas paintings sit side by side; click a changed detail
on either panel to ring it on both. A big counter always shows how many
differences are still hiding.

## Play

Serve the `game/` folder with any static HTTP server and open `index.html`
in a desktop browser. It plays fully offline — every scene is drawn from
canvas primitives, with no images, fonts or network requests.

- **3 scenes, rising difficulty:** Harbor Dawn (8 differences, Easy),
  Market Noon (10, Medium), Observatory Night (12, Hard) — sun rays, a
  missing gull, a clock that jumps an hour, a comet, an owl that wakes up,
  and cats that keep appearing where they should not be.
- **HUD at a glance:** found count, a red "still hiding" counter, countdown
  timer with a draining time bar, score and streak multiplier, progress dots.
- **Feel:** pulsing red rings with green check badges on both panels, a
  satisfying chime that rises with your streak, a red X and −5 seconds for a
  wrong click, and 3 hints per scene that ring one hiding difference in gold.
- **Keyboard:** arrow keys move the spyglass, Enter marks a guess, H hints,
  1–3 switch scenes, R restarts, P pauses. Mouse clicks work on either panel.
- **Finish:** stars for a clean hunt, a time bonus, and on to the next scene.

## Layout

- `game/index.html` — page, HUD and styles
- `game/src/scenes.js` — scene catalogue and difference coordinates
- `game/src/paint.js` — canvas painting of the three scenes (original/altered)
- `game/src/main.js` — game state, timer, hints, scoring, input, shot presets
- `game/src/audio.js` — WebAudio chimes, no audio files
- `main.ts` — hand-in program: copies `game/` + `screenshots/` to `/output`
  and writes `dossier.json` with the vendored `vendor/makefun-game.ts`
- `screenshots/` — real renders of the game (cover first)

Run the hand-in locally with `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
(Node 22.18+). Screenshot presets: `game/index.html?shot=cover|market|night|complete`.

MIT licensed — see `LICENSE`.

---
Built for [make.fun](https://make.fun/?ref=6gvkzysc) · Bounty: https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?ref=6gvkzysc
