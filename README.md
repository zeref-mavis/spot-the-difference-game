# Cari Perbedaannya! — Taman Robot

Entry for the make.fun bounty **"Make the best spot the difference game"**
(`best-spot-the-difference-game-20261216-0400`, $100, 50 places paid).
Deadline: **Thu 2026-12-17 11:00 WIB** (04:00 UTC).

A complete, original spot-the-difference game. Two near-identical pictures of a robot
garden, side by side, with **7 differences** to find. Pure static files, no network
requests, no libraries — all art is inline SVG, all sound is generated with WebAudio.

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

## Run it

```sh
node serve.ts            # serves game/ on http://localhost:8080
```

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

## ⚠️ WHAT REMAINS (not done — do not submit yet)

1. **Real screenshots — DONE 2026-12-17 ~03:44 WIB.** 4 JPEG asli di `screenshots/` (masing-masing ≤ 256 KiB), diambil dari render Chromium asli atas kode game ini, lolos tanpa console error / page error / request eksternal. Caranya: unduh Chrome for Testing lewat curl ke `~/.cache/ms-playwright/chromium-1259/` (unduhan Playwright sendiri sempat timeout, tapi curl berhasil), lalu jalankan `dev-shots/shots-run.mjs` (salinan `shots.mjs` dengan `executablePath` ke Chrome hasil unduhan itu). Satu perbaikan kecil: tambah `<link rel="icon" href="data:,">` di `game/index.html` supaya tidak ada request favicon 404. `main.ts` sudah dijalankan ulang sesudahnya: exit 0, `out/dossier.json` 555.477 byte.
2. **GitHub repo** — create a public repo under the user's own GitHub account
   (not connected yet) containing `main.ts`, `serve.ts`, `vendor/`, `game/`,
   `screenshots/`, `LICENSE`, `shots.json`, this README. Do NOT include `kit/`,
   `dev-shots/`, `out/`, `node_modules/` (see `.gitignore`).
3. **Transcript bundle + submission** — run the kit CLI (`cli/makefun.mjs`)
   from the session that built the game, bundle the agent transcripts, submit
   before **11:00 WIB today**. Max 10 submissions/day, 20 total.
4. Re-run `MAKEFUN_OUTPUT_DIR=out node main.ts` after the real screenshots land
   and confirm exit 0 with no refusals.
