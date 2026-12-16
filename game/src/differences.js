// The seven differences between picture A (the original) and picture B (the altered one).
// Each entry is the centre of its click zone in the scene's 640x480 coordinates, the zone
// radius, the name the game announces when it is found, and the hint text the hint button
// shows while it pulses the spot.

export const DIFFERENCES = [
  {
    id: 'sun-rays',
    name: 'Sinar matahari',
    hint: 'Lihat ke langit, kiri atas…',
    x: 90,
    y: 78,
    r: 58,
    change: '8 sinar jadi 5 sinar',
  },
  {
    id: 'balloon-colour',
    name: 'Warna balon',
    hint: 'Ada balon di kanan atas…',
    x: 548,
    y: 88,
    r: 46,
    change: 'Balon merah jadi biru',
  },
  {
    id: 'missing-bird',
    name: 'Burung yang hilang',
    hint: 'Hitung burung di langit…',
    x: 352,
    y: 52,
    r: 30,
    change: '3 burung jadi 2 burung',
  },
  {
    id: 'antenna-ball',
    name: 'Bola antena robot',
    hint: 'Di atas kepala robot…',
    x: 300,
    y: 188,
    r: 30,
    change: 'Bola merah jadi hijau',
  },
  {
    id: 'window-curtain',
    name: 'Tirai jendela',
    hint: 'Jendela rumah di kanan…',
    x: 455,
    y: 250,
    r: 42,
    change: 'Tirai biru jadi kuning',
  },
  {
    id: 'cat-bow',
    name: 'Pita si kucing',
    hint: 'Si kucing oranye di kiri bawah…',
    x: 140,
    y: 398,
    r: 32,
    change: 'Pita merahnya hilang',
  },
  {
    id: 'yellow-flower',
    name: 'Bunga kuning',
    hint: 'Deretan bunga di bawah…',
    x: 520,
    y: 432,
    r: 34,
    change: 'Satu bunga kuning hilang',
  },
];

/** The first difference the player has not found yet, or undefined when all are found. */
export function firstUnfoundDifference(foundIds) {
  return DIFFERENCES.find((d) => !foundIds.has(d.id));
}

/** The difference whose click zone contains scene point (x, y), or undefined. */
export function findDifferenceAt(x, y) {
  return DIFFERENCES.find((d) => {
    const dx = x - d.x;
    const dy = y - d.y;
    return dx * dx + dy * dy <= d.r * d.r;
  });
}
