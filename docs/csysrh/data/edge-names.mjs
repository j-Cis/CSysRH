// Kolekcja 3, krawędzie: 6 osi przez środek ośmiościanu i środki krawędzi hex, każda to dwie półosie
export const EDGE_NAME_AXES = [
  { axis: 0, sign: 1, dir: [1, 1, 0] },
  { axis: 0, sign: -1, dir: [-1, -1, 0] },
  { axis: 1, sign: 1, dir: [-1, 1, 0] },
  { axis: 1, sign: -1, dir: [1, -1, 0] },
  { axis: 2, sign: 1, dir: [0, 1, 1] },
  { axis: 2, sign: -1, dir: [0, -1, -1] },
  { axis: 3, sign: 1, dir: [0, -1, 1] },
  { axis: 3, sign: -1, dir: [0, 1, -1] },
  { axis: 4, sign: 1, dir: [1, 0, 1] },
  { axis: 4, sign: -1, dir: [-1, 0, -1] },
  { axis: 5, sign: 1, dir: [1, 0, -1] },
  { axis: 5, sign: -1, dir: [-1, 0, 1] }
];

// Stan predefiniowany: pula nazw
export function getDefaultEdge() {
  return { letters: ['xy', 'yx', 'yz', 'zy', 'zx', 'xz'] };
}

/** Nazwa półosi: litery i znak. */
export function getEdgeName({ axis, sign }, { letters }) {
  return letters[axis].trim() + (sign > 0 ? '+' : '-');
}
