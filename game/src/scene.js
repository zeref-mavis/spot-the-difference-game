// The scene itself: one charming, fully original picture, "Taman Robot" (Robot Garden),
// drawn as inline SVG so the game loads nothing over the network. buildSceneSVG('A')
// draws the original; buildSceneSVG('B') draws the altered twin, changed in exactly the
// seven places differences.js lists. Everything else is identical between the two.

import { SCENE } from './config.js';

function cloud(x, y, scale) {
  return `<g fill="#ffffff" opacity="0.95" transform="translate(${x} ${y}) scale(${scale})">
    <ellipse cx="0" cy="0" rx="34" ry="20" /><ellipse cx="28" cy="6" rx="26" ry="16" />
    <ellipse cx="-28" cy="8" rx="24" ry="14" /><ellipse cx="6" cy="-12" rx="24" ry="16" />
  </g>`;
}

function bird(x, y, scale = 1) {
  return `<g stroke="#3d4852" stroke-width="3" fill="none" stroke-linecap="round" transform="translate(${x} ${y}) scale(${scale})">
    <path d="M -12 0 Q -6 -8 0 0 Q 6 -8 12 0" />
  </g>`;
}

function flower(x, y, petal, center, scale = 1) {
  const petals = [0, 60, 120, 180, 240, 300]
    .map((a) => `<ellipse cx="0" cy="-11" rx="6" ry="11" fill="${petal}" transform="rotate(${a})" />`)
    .join('');
  return `<g transform="translate(${x} ${y}) scale(${scale})">${petals}<circle r="6" fill="${center}" /></g>`;
}

function sunRays(cx, cy, count) {
  const rays = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const x1 = cx + Math.cos(a) * 50;
    const y1 = cy + Math.sin(a) * 50;
    const x2 = cx + Math.cos(a) * 66;
    const y2 = cy + Math.sin(a) * 66;
    rays.push(`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#f59e0b" stroke-width="6" stroke-linecap="round" />`);
  }
  return rays.join('');
}

function tree() {
  return `<g>
    <rect x="72" y="238" width="22" height="104" rx="8" fill="#8b5e3c" />
    <circle cx="83" cy="205" r="58" fill="#4caf50" />
    <circle cx="42" cy="232" r="40" fill="#66bb6a" />
    <circle cx="126" cy="232" r="42" fill="#43a047" />
    <circle cx="60" cy="185" r="10" fill="#e53935" /><circle cx="105" cy="172" r="10" fill="#e53935" />
    <circle cx="128" cy="205" r="10" fill="#e53935" /><circle cx="48" cy="215" r="10" fill="#e53935" />
  </g>`;
}

function house(curtain) {
  return `<g>
    <rect x="400" y="205" width="180" height="135" fill="#ffe0b2" stroke="#d9a05b" stroke-width="3" />
    <polygon points="388,208 490,138 592,208" fill="#e57373" stroke="#c62828" stroke-width="3" stroke-linejoin="round" />
    <rect x="468" y="272" width="44" height="68" rx="6" fill="#8d6e63" />
    <circle cx="504" cy="308" r="4" fill="#ffd54f" />
    <rect x="418" y="228" width="58" height="58" fill="#bbdefb" stroke="#8d6e63" stroke-width="3" />
    <rect x="418" y="228" width="58" height="58" fill="${curtain}" opacity="0.55" />
    <line x1="447" y1="228" x2="447" y2="286" stroke="#8d6e63" stroke-width="3" />
    <line x1="418" y1="257" x2="476" y2="257" stroke="#8d6e63" stroke-width="3" />
    <rect x="522" y="228" width="46" height="58" fill="#bbdefb" stroke="#8d6e63" stroke-width="3" />
    <line x1="545" y1="228" x2="545" y2="286" stroke="#8d6e63" stroke-width="3" />
    <circle cx="490" cy="160" r="9" fill="#ffd54f" stroke="#c62828" stroke-width="2" />
  </g>`;
}

function robot(antennaBall) {
  return `<g>
    <line x1="300" y1="222" x2="300" y2="196" stroke="#546e7a" stroke-width="5" stroke-linecap="round" />
    <circle cx="300" cy="188" r="11" fill="${antennaBall}" stroke="#37474f" stroke-width="3" />
    <rect x="262" y="222" width="76" height="58" rx="16" fill="#eceff1" stroke="#78909c" stroke-width="3" />
    <circle cx="286" cy="248" r="10" fill="#263238" /><circle cx="314" cy="248" r="10" fill="#263238" />
    <circle cx="289" cy="245" r="3" fill="#ffffff" /><circle cx="317" cy="245" r="3" fill="#ffffff" />
    <path d="M 284 264 Q 300 276 316 264" stroke="#263238" stroke-width="4" fill="none" stroke-linecap="round" />
    <rect x="292" y="228" width="16" height="5" rx="2" fill="#ef5350" />
    <rect x="252" y="282" width="96" height="88" rx="18" fill="#90caf9" stroke="#546e7a" stroke-width="3" />
    <rect x="272" y="300" width="56" height="34" rx="8" fill="#e3f2fd" stroke="#546e7a" stroke-width="2" />
    <circle cx="286" cy="312" r="5" fill="#43a047" /><circle cx="300" cy="312" r="5" fill="#fb8c00" /><circle cx="314" cy="312" r="5" fill="#e53935" />
    <rect x="288" y="322" width="24" height="6" rx="3" fill="#90a4ae" />
    <line x1="252" y1="306" x2="222" y2="330" stroke="#546e7a" stroke-width="8" stroke-linecap="round" />
    <line x1="348" y1="306" x2="378" y2="272" stroke="#546e7a" stroke-width="8" stroke-linecap="round" />
    <circle cx="222" cy="330" r="9" fill="#eceff1" stroke="#78909c" stroke-width="3" />
    <circle cx="378" cy="272" r="9" fill="#eceff1" stroke="#78909c" stroke-width="3" />
    <g transform="translate(196 318)">
      <path d="M 0 0 h 26 l -6 16 h -20 z" fill="#78909c" />
      <path d="M 26 4 q 14 -2 16 8 q -8 4 -16 2 z" fill="#90a4ae" />
      <circle cx="8" cy="24" r="2.5" fill="#4fc3f7" /><circle cx="14" cy="30" r="2.5" fill="#4fc3f7" /><circle cx="20" cy="24" r="2.5" fill="#4fc3f7" />
    </g>
    <rect x="272" y="370" width="14" height="22" rx="5" fill="#546e7a" />
    <rect x="314" y="370" width="14" height="22" rx="5" fill="#546e7a" />
    <ellipse cx="279" cy="396" rx="16" ry="7" fill="#37474f" />
    <ellipse cx="321" cy="396" rx="16" ry="7" fill="#37474f" />
  </g>`;
}

function cat(withBow) {
  const bow = withBow
    ? `<g transform="translate(140 398)"><polygon points="0,0 -16,-9 -16,9" fill="#e53935" /><polygon points="0,0 16,-9 16,9" fill="#e53935" /><circle r="5" fill="#c62828" /></g>`
    : '';
  return `<g>
    <ellipse cx="140" cy="428" rx="42" ry="26" fill="#fb8c00" />
    <circle cx="140" cy="382" r="26" fill="#fb8c00" />
    <polygon points="122,362 118,340 136,356" fill="#fb8c00" />
    <polygon points="158,362 162,340 144,356" fill="#fb8c00" />
    <polygon points="124,360 121,346 132,355" fill="#ffcc80" />
    <polygon points="156,360 159,346 148,355" fill="#ffcc80" />
    <path d="M 112 382 q -6 22 8 30" stroke="#e65100" stroke-width="4" fill="none" stroke-linecap="round" />
    <path d="M 168 382 q 6 22 -8 30" stroke="#e65100" stroke-width="4" fill="none" stroke-linecap="round" />
    <circle cx="131" cy="378" r="3.5" fill="#263238" /><circle cx="149" cy="378" r="3.5" fill="#263238" />
    <path d="M 135 390 q 5 5 10 0" stroke="#263238" stroke-width="2.5" fill="none" stroke-linecap="round" />
    <path d="M 122 398 h 10 M 122 404 h 10 M 148 398 h 10 M 148 404 h 10" stroke="#e65100" stroke-width="2" stroke-linecap="round" />
    <path d="M 176 420 q 26 -4 22 -26" stroke="#fb8c00" stroke-width="10" fill="none" stroke-linecap="round" />
    ${bow}
  </g>`;
}

function balloon(colour) {
  return `<g>
    <path d="M 548 128 q -4 44 4 84" stroke="#78909c" stroke-width="2" fill="none" />
    <ellipse cx="548" cy="88" rx="34" ry="42" fill="${colour}" />
    <polygon points="540,126 556,126 548,140" fill="${colour}" />
    <ellipse cx="536" cy="72" rx="9" ry="14" fill="#ffffff" opacity="0.45" transform="rotate(-18 536 72)" />
  </g>`;
}

/** The whole picture as one SVG string. Variant 'A' is the original, 'B' the altered twin. */
export function buildSceneSVG(variant) {
  const altered = variant === 'B';
  const sunRayCount = altered ? 5 : 8;
  const balloonColour = altered ? '#42a5f5' : '#ef5350';
  const antennaBall = altered ? '#66bb6a' : '#ef5350';
  const curtain = altered ? '#ffd54f' : '#42a5f5';
  const birds = altered
    ? `${bird(300, 70)}${bird(415, 78)}`
    : `${bird(300, 70)}${bird(352, 52)}${bird(415, 78)}`;
  const yellowFlower = altered ? '' : flower(520, 432, '#ffeb3b', '#f57f17', 1.1);

  return `<svg viewBox="0 0 ${SCENE.width} ${SCENE.height}" role="img" aria-label="Taman Robot, gambar ${variant}">
  <defs>
    <linearGradient id="sky-${variant}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7ec8f7" /><stop offset="1" stop-color="#dff3ff" />
    </linearGradient>
    <linearGradient id="grass-${variant}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8ed081" /><stop offset="1" stop-color="#5da24f" />
    </linearGradient>
  </defs>
  <rect width="640" height="480" fill="url(#sky-${variant})" />
  ${sunRays(90, 78, sunRayCount)}
  <circle cx="90" cy="78" r="40" fill="#ffca28" stroke="#f59e0b" stroke-width="4" />
  <circle cx="78" cy="70" r="6" fill="#fff59d" /><circle cx="102" cy="88" r="5" fill="#fff59d" />
  ${cloud(250, 62, 1)}${cloud(430, 42, 0.8)}${cloud(560, 130, 0.7)}
  ${birds}
  ${balloon(balloonColour)}
  <ellipse cx="320" cy="470" rx="420" ry="120" fill="url(#grass-${variant})" />
  <ellipse cx="80" cy="450" rx="260" ry="90" fill="#6fbf63" opacity="0.7" />
  ${house(curtain)}
  ${tree()}
  <g fill="#ffffff" stroke="#d7ccc8" stroke-width="2">
    <ellipse cx="300" cy="452" rx="26" ry="9" /><ellipse cx="330" cy="428" rx="22" ry="8" />
    <ellipse cx="272" cy="428" rx="20" ry="8" /><ellipse cx="300" cy="404" rx="20" ry="8" />
  </g>
  ${robot(antennaBall)}
  ${cat(!altered)}
  <g transform="translate(430 392)">
    <ellipse cx="0" cy="0" rx="14" ry="20" fill="#ff9800" transform="rotate(-24)" />
    <ellipse cx="0" cy="0" rx="14" ry="20" fill="#fb8c00" transform="rotate(24)" />
    <ellipse cx="-8" cy="14" rx="9" ry="12" fill="#ffa726" transform="rotate(-30)" />
    <ellipse cx="8" cy="14" rx="9" ry="12" fill="#ffa726" transform="rotate(30)" />
    <rect x="-2" y="-14" width="4" height="30" rx="2" fill="#5d4037" />
  </g>
  ${flower(40, 440, '#ff80ab', '#ad1457')}${flower(120, 448, '#ffffff', '#f9a825')}${flower(200, 440, '#ce93d8', '#6a1b9a')}
  ${flower(280, 452, '#ff8a65', '#bf360c')}${flower(360, 444, '#80d8ff', '#01579b')}${flower(440, 450, '#ff80ab', '#ad1457')}
  ${yellowFlower}
  <g stroke="#558b2f" stroke-width="3" stroke-linecap="round">
    <path d="M 40 452 q 4 -8 8 0 M 120 460 q 4 -8 8 0 M 200 452 q 4 -8 8 0 M 360 456 q 4 -8 8 0 M 440 462 q 4 -8 8 0" fill="none" />
  </g>
  <g class="markers"></g>
  <g class="effects"></g>
</svg>`;
}
