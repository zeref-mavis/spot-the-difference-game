// Screenshot staging: ?shot=start|play|near|end (with &seed=N) paints one fixed scene
// instead of running the loop, so the screenshots are repeatable renders of the game's
// own code. ?demo=N is the same idea for a quick look: it starts a game with the first N
// differences already found. Both set window.__shotReady once painted, for the screenshot
// script to wait on.

import { DIFFERENCES } from './differences.js';

const SHOT_FOUND = {
  start: 0,
  play: 3,
  near: 6,
  end: 7,
};

const SHOT_ELAPSED_SECONDS = {
  start: 0,
  play: 72,
  near: 151,
  end: 178,
};

/**
 * Stages one named scene through the game's own controller: the controller is the small
 * object main.js builds (reset, markFoundSilently, setElapsed, showStartScreen,
 * showWinScreen). Returns false for an unknown shot name.
 */
export function stageShot(name, api) {
  if (!(name in SHOT_FOUND)) return false;
  api.reset();
  const count = SHOT_FOUND[name];
  for (let i = 0; i < count; i++) api.markFoundSilently(DIFFERENCES[i]);
  api.setElapsed(SHOT_ELAPSED_SECONDS[name]);
  if (name === 'start') api.showStartScreen();
  else if (name === 'end') api.showWinScreen();
  else api.showPlayScreen();
  return true;
}
