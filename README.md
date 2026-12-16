# spot-the-difference-game

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/zeref-mavis/spot-the-difference-game/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/zeref-mavis/spot-the-difference-game/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Cari Perbedaannya! — Taman Robot: game spot-the-difference orisinal berbahasa Indonesia. Dua gambar taman robot yang hampir sama, 7 perbedaan untuk ditemukan, murni file statis tanpa jaringan, tanpa library — semua gambar inline SVG, semua suara dibuat dengan WebAudio.

## Run it

```sh
node serve.ts            # serves game/ on http://localhost:8080
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=xf0t717c&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>

## How to play

Open `game/index.html` from any static server (see below) in a desktop browser.

- Click a difference on picture A **or** B — a green ring marks it on both pictures.
- HUD shows: found `n / 7`, remaining, timer, accuracy, hints left.
- Wrong click: red X, +3 seconds. Hint button (or `H`): pulses one unfound
  difference, costs one of 3 hints and +5 seconds.
- `R` restarts. `Enter`/`Space` starts from a screen.
- Find all 7 to reach the win screen (time, accuracy, wrong clicks, best time),
  with a "Lihat Jawaban" toggle that reveals every difference.

For screenshots, the game stages fixed scenes (no loop, `window.__shotReady` set when
painted): `?shot=start|play|near|end&seed=1` — see `shots.json`. `?demo=N` starts a
game with the first N differences already found.

Hand the entry in (copies `game/` + `screenshots/` to the output dir and writes
`dossier.json` with the vendored make.fun library):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` was written for this entry (same behaviour and caps as the kit starter's).
`vendor/makefun-game.ts` is the kit's copy, unchanged (sha256 matches the kit).

## Tests (no browser binary needed)

```sh
cd dev-shots
npm install            # playwright (screenshots) + jsdom (logic tests)
node jsdom-test.mjs       # 44 checks: full playthrough with real DOM clicks
node jsdom-shots-test.mjs # 14 checks: ?shot= / ?demo= staging
node test.mjs             # same playthrough in a real browser (needs Chromium, see below)
node shots.mjs            # takes screenshots/ from shots.json at 1280x800 JPEG
```

All jsdom checks pass (2026-12-17 ~03:45 WIB): scene A/B differ in exactly the 7
designed places; start → wrong click → hint → all 7 found on both panels → win
screen (88% accuracy with 1 wrong click) → reveal → restart → H/R keys → timer.
`main.ts` was verified end-to-end in a scratch copy (dossier.json 129,597 bytes,
exit 0, no refusals) using the kit's starter screenshots as stand-ins only.

## Layout

```
main.ts            hands the entry in (copies game/ + screenshots/, writes dossier.json)
serve.ts           tiny static server for local play
vendor/makefun-game.ts   kit library, unchanged
LICENSE            MIT
shots.json         the 4 screenshot scenes (first by name is the cover)
game/
  index.html       page: header, HUD, two panels, start + win overlays
  style.css        all styling (system fonts only)
  src/config.js    tuning numbers, palette
  src/differences.js   the 7 differences (position, radius, name, hint)
  src/scene.js     the Robot Garden picture as inline SVG (A original, B altered)
  src/render.js    markers, HUD, toasts, overlays
  src/sound.js     WebAudio pops/chimes (no audio files)
  src/shots.js     ?shot= staging for screenshots
  src/main.js      game state, input, timer, hints, win, restart
screenshots/      3–4 JPEGs, each ≤ 256 KiB, long side ≤ 1280 (see below)
dev-shots/       Playwright + jsdom tooling (NOT part of the entry)
kit/             the downloaded official kit (NOT part of the entry)
```
