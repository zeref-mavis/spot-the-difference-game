// Every tuning number and colour in one place. The scene is a fixed 640x480 logical area;
// each panel's SVG scales it to the window, so no rule below depends on the screen size.

export const SCENE = { width: 640, height: 480 };

/** How many differences the hunt hides. */
export const DIFFERENCE_COUNT = 7;

/** Hints the player starts with; each hint costs time. */
export const HINTS_START = 3;
export const HINT_TIME_COST_SECONDS = 5;

/** Seconds added to the clock for a wrong click. */
export const WRONG_CLICK_TIME_COST_SECONDS = 3;

/** How long a hint pulse and a wrong-click mark stay on screen, in milliseconds. */
export const HINT_PULSE_MS = 2600;
export const WRONG_MARK_MS = 900;

/** Delay before the win screen appears after the last difference is found. */
export const WIN_DELAY_MS = 700;

/** Where the best time is kept between visits (this browser only). */
export const BEST_KEY = 'taman-robot.best-seconds';

export const PALETTE = {
  page: '#fdf6e3',
  ink: '#2d2a26',
  muted: '#7a6f63',
  panelBorder: '#e8dcc3',
  accent: '#ff8c42',
  accentDark: '#e56b1f',
  found: '#22c55e',
  wrong: '#ef4444',
  hint: '#f59e0b',
  hud: '#fffaf0',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
