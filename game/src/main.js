// Boot and the game loop: the two pictures, the hunt for seven differences, the timer,
// hints, wrong-click penalties, the win screen and restart. Keyboard: H for a hint,
// R to restart, Enter or Space to start from a screen.
//
// ?shot=start|play|near|end (with &seed=N) stages that scene instead of running the game
// and sets window.__shotReady for a screenshot. ?demo=N starts a game with the first N
// differences already found. The scene is fixed, so the seed changes nothing.

import { BEST_KEY, DIFFERENCE_COUNT, HINTS_START, HINT_TIME_COST_SECONDS, SCENE, WIN_DELAY_MS, WRONG_CLICK_TIME_COST_SECONDS } from './config.js';
import { DIFFERENCES, findDifferenceAt, firstUnfoundDifference } from './differences.js';
import { announce, clearAnswerReveal, drawAnswerReveal, drawFoundMarker, drawWrongMark, fillWinStats, hideOverlay, pulseHintMark, renderScenes, showOverlay, showToast, updateHUD } from './render.js';
import { playFoundSound, playHintSound, playWinSound, playWrongSound, setSoundEnabled } from './sound.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const demoParam = Number.parseInt(params.get('demo') ?? '', 10);

const state = {
  screen: 'start',
  found: new Set(),
  correctClicks: 0,
  wrongClicks: 0,
  hintsLeft: HINTS_START,
  elapsedSeconds: 0,
  soundOn: true,
  bestSeconds: readBest(),
  revealed: false,
};

let timerId = 0;

function readBest() {
  try {
    const value = Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '', 10);
    return Number.isInteger(value) && value > 0 ? value : null;
  } catch {
    return null;
  }
}

function saveBest(seconds) {
  try {
    window.localStorage.setItem(BEST_KEY, String(seconds));
  } catch {
    // Storage can be off (private windows): the best time then lasts this visit only.
  }
}

function startTimer() {
  stopTimer();
  timerId = window.setInterval(() => {
    if (state.screen === 'play' && !document.hidden) {
      state.elapsedSeconds += 1;
      updateHUD(state);
    }
  }, 1000);
}

function stopTimer() {
  window.clearInterval(timerId);
  timerId = 0;
}

/** Clears every marker and returns the game to a fresh, unplayed round. */
function resetRound() {
  stopTimer();
  state.found = new Set();
  state.correctClicks = 0;
  state.wrongClicks = 0;
  state.hintsLeft = HINTS_START;
  state.elapsedSeconds = 0;
  state.revealed = false;
  clearAnswerReveal();
  renderScenes();
  updateHUD(state);
}

function startGame() {
  resetRound();
  hideOverlay('startOverlay');
  hideOverlay('winOverlay');
  state.screen = 'play';
  startTimer();
  updateHUD(state);
  announce(`Bermain. Cari ${DIFFERENCE_COUNT} perbedaan.`);
  showToast('Klik perbedaan di gambar A atau B!');
}

function markDifferenceFound(difference, silent = false) {
  if (state.found.has(difference.id)) return;
  state.found.add(difference.id);
  state.correctClicks += 1;
  drawFoundMarker(difference);
  if (!silent) {
    playFoundSound();
    showToast(`Ketemu! ${difference.name} — ${difference.change}`);
    announce(`Ketemu: ${difference.name}. ${state.found.size} dari ${DIFFERENCE_COUNT}.`);
  }
  updateHUD(state);
  if (state.found.size === DIFFERENCE_COUNT) winGame();
}

function registerWrongClick(panelIndex, x, y) {
  state.wrongClicks += 1;
  state.elapsedSeconds += WRONG_CLICK_TIME_COST_SECONDS;
  drawWrongMark(panelIndex, x, y);
  playWrongSound();
  showToast(`Bukan di situ! +${WRONG_CLICK_TIME_COST_SECONDS} detik.`);
  announce('Bukan di situ. Coba lagi.');
  updateHUD(state);
}

function handlePanelClick(panelIndex, event) {
  if (state.screen !== 'play') return;
  const svg = event.currentTarget.querySelector('svg');
  if (!svg) return;
  const rect = svg.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * SCENE.width;
  const y = ((event.clientY - rect.top) / rect.height) * SCENE.height;
  const difference = findDifferenceAt(x, y);
  if (!difference) {
    registerWrongClick(panelIndex, x, y);
    return;
  }
  if (state.found.has(difference.id)) {
    showToast(`${difference.name} sudah ketemu!`);
    return;
  }
  markDifferenceFound(difference);
}

function useHint() {
  if (state.screen !== 'play') return;
  if (state.hintsLeft === 0) {
    showToast('Petunjuk habis!');
    return;
  }
  const target = firstUnfoundDifference(state.found);
  if (!target) return;
  state.hintsLeft -= 1;
  state.elapsedSeconds += HINT_TIME_COST_SECONDS;
  pulseHintMark(target);
  playHintSound();
  showToast(`${target.hint} (+${HINT_TIME_COST_SECONDS} detik)`);
  announce(`Petunjuk: ${target.hint}`);
  updateHUD(state);
}

function winGame() {
  state.screen = 'win';
  stopTimer();
  playWinSound();
  const isBest = state.bestSeconds === null || state.elapsedSeconds < state.bestSeconds;
  if (isBest) {
    state.bestSeconds = state.elapsedSeconds;
    saveBest(state.bestSeconds);
  }
  announce(`Hebat! Semua ${DIFFERENCE_COUNT} perbedaan ditemukan dalam ${state.elapsedSeconds} detik.`);
  window.setTimeout(() => {
    fillWinStats(state, state.bestSeconds);
    document.getElementById('winTitle').textContent = isBest ? '🎉 Waktu Terbaik Baru!' : '🎉 Hebat! Kamu Menang!';
    showOverlay('winOverlay');
  }, WIN_DELAY_MS);
}

function toggleReveal() {
  state.revealed = !state.revealed;
  if (state.revealed) {
    drawAnswerReveal();
    document.getElementById('revealBtn').textContent = 'Sembunyikan Jawaban';
  } else {
    clearAnswerReveal();
    document.getElementById('revealBtn').textContent = 'Lihat Jawaban';
  }
}

function toggleSound() {
  state.soundOn = !state.soundOn;
  setSoundEnabled(state.soundOn);
  document.getElementById('soundBtn').textContent = state.soundOn ? '🔊' : '🔇';
}

// ---- screenshot staging -----------------------------------------------------

const shotApi = {
  reset: resetRound,
  markFoundSilently: (difference) => markDifferenceFound(difference, true),
  setElapsed: (seconds) => {
    state.elapsedSeconds = seconds;
    updateHUD(state);
  },
  showStartScreen: () => {
    state.screen = 'start';
    showOverlay('startOverlay');
    hideOverlay('winOverlay');
  },
  showPlayScreen: () => {
    state.screen = 'play';
    hideOverlay('startOverlay');
    hideOverlay('winOverlay');
    updateHUD(state);
  },
  showWinScreen: () => {
    state.screen = 'win';
    fillWinStats(state, state.bestSeconds);
    showOverlay('winOverlay');
    hideOverlay('startOverlay');
  },
};

function runShot(name) {
  const staged = stageShot(name, shotApi);
  if (!staged) {
    document.getElementById('startOverlay').classList.remove('hidden');
    return;
  }
  // Paint twice, then signal the screenshot script that the scene is ready.
  let painted = 0;
  function paint() {
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

// ---- wiring -----------------------------------------------------------------

function wireUp() {
  renderScenes();
  updateHUD(state);
  document.getElementById('bestTime').textContent =
    state.bestSeconds === null ? 'Belum ada' : `${Math.floor(state.bestSeconds / 60)}:${String(state.bestSeconds % 60).padStart(2, '0')}`;

  document.querySelectorAll('.scene').forEach((scene, index) => {
    scene.addEventListener('click', (event) => handlePanelClick(index, event));
  });
  document.getElementById('startBtn').addEventListener('click', startGame);
  document.getElementById('hintBtn').addEventListener('click', useHint);
  document.getElementById('restartBtn').addEventListener('click', () => {
    if (state.screen === 'play' || state.screen === 'win') startGame();
  });
  document.getElementById('soundBtn').addEventListener('click', toggleSound);
  document.getElementById('playAgainBtn').addEventListener('click', startGame);
  document.getElementById('revealBtn').addEventListener('click', toggleReveal);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'h' || event.key === 'H') useHint();
    else if (event.key === 'r' || event.key === 'R') {
      if (state.screen === 'play' || state.screen === 'win') startGame();
    } else if ((event.key === 'Enter' || event.key === ' ') && state.screen !== 'play') {
      event.preventDefault();
      startGame();
    }
  });

  // Leaving the tab pauses a running game rather than letting the clock run unseen.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopTimer();
    else if (state.screen === 'play') startTimer();
  });

  announce('Cari Perbedaannya, Taman Robot. Tekan Enter atau klik Mulai Bermain.');
}

// A handle for the automated playthrough test: the real state and the real differences.
window.__game = { state, DIFFERENCES };

wireUp();

if (shot) {
  runShot(shot);
} else if (Number.isInteger(demoParam) && demoParam >= 0 && demoParam <= DIFFERENCE_COUNT) {
  startGame();
  stopTimer();
  for (let i = 0; i < demoParam; i++) markDifferenceFound(DIFFERENCES[i], true);
  state.elapsedSeconds = 40 + demoParam * 15;
  updateHUD(state);
  window.__shotReady = true;
}
