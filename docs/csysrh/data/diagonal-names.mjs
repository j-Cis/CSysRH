// Kolekcja 2, przekątne: 4 osie przez środek ośmiościanu i narożniki hex, każda to dwie półosie
export const DIAGONAL_AXES = [
  { axis: 0, sign: 1, dir: [1, -1, -1] },
  { axis: 0, sign: -1, dir: [-1, 1, 1] },
  { axis: 1, sign: 1, dir: [-1, 1, -1] },
  { axis: 1, sign: -1, dir: [1, -1, 1] },
  { axis: 2, sign: 1, dir: [-1, -1, 1] },
  { axis: 2, sign: -1, dir: [1, 1, -1] },
  { axis: 3, sign: 1, dir: [1, 1, 1] },
  { axis: 3, sign: -1, dir: [-1, -1, -1] }
];

// Kolory osi t, u, v, w. Należą do osi, nie do liter: zostają po każdej zmianie nazw.
export const DIAGONAL_COLORS = ['⚪', '🟤', '🟡', '🟣'];

// Stan predefiniowany: pula liter
export function getDefaultDiagonal() {
  return { letters: ['t', 'u', 'v', 'w'] };
}

/** Nazwa półosi: kolor, litera i znak. */
export function getDiagonalName({ axis, sign }, { letters }) {
  return DIAGONAL_COLORS[axis] + letters[axis].trim() + (sign > 0 ? '+' : '-');
}
