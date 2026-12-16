// Nazwy osi kostki. To nie są osie układu CSYS: te obracają się razem z kostką.

// Kolekcja 1, cykliczność: 3 osie przez środki ścian hex, każda to dwie półosie
export const CYCLE_AXES = [
  { axis: 0, sign: 1, dir: [1, 0, 0] },
  { axis: 0, sign: -1, dir: [-1, 0, 0] },
  { axis: 1, sign: 1, dir: [0, 1, 0] },
  { axis: 1, sign: -1, dir: [0, -1, 0] },
  { axis: 2, sign: 1, dir: [0, 0, 1] },
  { axis: 2, sign: -1, dir: [0, 0, -1] }
];

// Stan predefiniowany: pula liter, oś początkowa (0 = X, 1 = Y, 2 = Z), biegunowość (1 albo -1)
export function getDefaultCycle() {
  return { letters: ['X', 'Y', 'Z'], start: 0, polarity: 1 };
}

/** Litera osi: pierwsza z puli trafia na oś początkową, następne po kolei X -> Y -> Z -> X. */
export function getCycleLetter(axis, { letters, start }) {
  return letters[(axis - start + 3) % 3].trim();
}

/** Nazwa półosi: litera i znak. Biegunowość zamienia + z - na wszystkich trzech osiach naraz. */
export function getCycleName({ axis, sign }, cycle) {
  const letter = getCycleLetter(axis, cycle);
  return letter === '' ? '' : letter + (sign * cycle.polarity > 0 ? '+' : '-');
}
