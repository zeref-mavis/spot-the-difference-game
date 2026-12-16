// Everything the player sees change: the two pictures, the markers on them, the HUD
// numbers, the toasts and the overlays. The game state lives in main.js; this file only
// paints it.

import { HINT_PULSE_MS, WRONG_MARK_MS } from './config.js';
import { DIFFERENCES } from './differences.js';
import { buildSceneSVG } from './scene.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

function svgElement(tag, attrs) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
  return el;
}

/** Paints picture A into the left panel and picture B into the right panel. */
export function renderScenes() {
  document.getElementById('sceneA').innerHTML = buildSceneSVG('A');
  document.getElementById('sceneB').innerHTML = buildSceneSVG('B');
}

/** The two panels' marker layers, one per picture. */
export function markerLayers() {
  return [...document.querySelectorAll('.markers')];
}

export function effectLayers() {
  return [...document.querySelectorAll('.effects')];
}

/** Draws the green ring and check for a found difference on both pictures. */
export function drawFoundMarker(difference) {
  for (const layer of markerLayers()) {
    const ring = svgElement('circle', {
      cx: difference.x,
      cy: difference.y,
      r: difference.r,
      class: 'marker-ring',
    });
    const check = svgElement('text', {
      x: difference.x,
      y: difference.y + 1,
      class: 'marker-check',
      'text-anchor': 'middle',
      'dominant-baseline': 'middle',
    });
    check.textContent = '✓';
    layer.append(ring, check);
  }
}

/** Draws a fading red X where a wrong click landed, on that panel only. */
export function drawWrongMark(panelIndex, x, y) {
  const layer = effectLayers()[panelIndex];
  if (!layer) return;
  const group = svgElement('g', { class: 'wrong-mark' });
  const size = 14;
  group.append(
    svgElement('line', { x1: x - size, y1: y - size, x2: x + size, y2: y + size }),
    svgElement('line', { x1: x + size, y1: y - size, x2: x - size, y2: y + size }),
  );
  layer.append(group);
  window.setTimeout(() => group.remove(), WRONG_MARK_MS);
}

/** Pulses a dashed ring around one not-yet-found difference on both pictures. */
export function pulseHintMark(difference) {
  for (const layer of markerLayers()) {
    const ring = svgElement('circle', {
      cx: difference.x,
      cy: difference.y,
      r: difference.r + 4,
      class: 'hint-ring',
    });
    layer.append(ring);
    window.setTimeout(() => ring.remove(), HINT_PULSE_MS);
  }
}

/** Draws dashed rings with names for every difference (the "Lihat Jawaban" reveal). */
export function drawAnswerReveal() {
  for (const layer of markerLayers()) {
    for (const d of DIFFERENCES) {
      const ring = svgElement('circle', { cx: d.x, cy: d.y, r: d.r, class: 'answer-ring' });
      const label = svgElement('text', {
        x: d.x,
        y: Math.max(16, d.y - d.r - 8),
        class: 'answer-label',
        'text-anchor': 'middle',
      });
      label.textContent = d.name;
      layer.append(ring, label);
    }
  }
}

/** Removes every answer-reveal ring and label. */
export function clearAnswerReveal() {
  document.querySelectorAll('.answer-ring, .answer-label').forEach((el) => el.remove());
}

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.floor(totalSeconds % 60);
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

/** Refreshes the HUD numbers from the game state. */
export function updateHUD(state) {
  const found = state.found.size;
  const total = DIFFERENCES.length;
  document.getElementById('foundCount').textContent = `${found} / ${total}`;
  document.getElementById('leftCount').textContent = String(total - found);
  document.getElementById('timer').textContent = formatTime(state.elapsedSeconds);
  const clicks = state.correctClicks + state.wrongClicks;
  document.getElementById('accuracy').textContent = clicks === 0 ? '100%' : `${Math.round((state.correctClicks / clicks) * 100)}%`;
  document.getElementById('hintsLeft').textContent = `💡 × ${state.hintsLeft}`;
  document.getElementById('hintBtn').disabled = state.hintsLeft === 0 || state.screen !== 'play';
}

let toastTimer = 0;

/** Shows a short message under the HUD, then fades it away. */
export function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2400);
}

/** Announces a message to screen readers. */
export function announce(message) {
  document.getElementById('status').textContent = message;
}

export function showOverlay(id) {
  document.getElementById(id).classList.remove('hidden');
}

export function hideOverlay(id) {
  document.getElementById(id).classList.add('hidden');
}

/** Fills the win screen with the run's numbers. */
export function fillWinStats(state, bestSeconds) {
  document.getElementById('winTime').textContent = formatTime(state.elapsedSeconds);
  const clicks = state.correctClicks + state.wrongClicks;
  document.getElementById('winAccuracy').textContent = clicks === 0 ? '100%' : `${Math.round((state.correctClicks / clicks) * 100)}%`;
  document.getElementById('winWrong').textContent = String(state.wrongClicks);
  document.getElementById('winBest').textContent = bestSeconds === null ? '—' : formatTime(bestSeconds);
}
