// 25 płaszczyzn przez środek ośmiościanu. Każda jest prostopadła do jednej osi i ma jej kolor:
// 7 do osi jednoliterowych, 6 do osi przez krawędzie, 12 do osi w połowach.

import { getCycleLetter } from './axis-names.mjs';
import { EDGE_NAME_AXES, getDefaultEdge } from './edge-names.mjs';
import { getDefaultHalf, HALF_AXES } from './half-names.mjs';

const SINGLE_PLANES = [
  // prostopadłe do osi x, y, z
  { heart: '♥️', color: 0xdd2e44, dir: [1, 0, 0], getLetter: ({ cycle }) => getCycleLetter(0, cycle) },
  { heart: '💚', color: 0x78b159, dir: [0, 1, 0], getLetter: ({ cycle }) => getCycleLetter(1, cycle) },
  { heart: '💙', color: 0x55acee, dir: [0, 0, 1], getLetter: ({ cycle }) => getCycleLetter(2, cycle) },
  // prostopadłe do osi t, u, v, w
  { heart: '🤍', color: 0xe6e7e8, dir: [1, -1, -1], getLetter: ({ diagonal }) => diagonal.letters[0].trim() },
  { heart: '🤎', color: 0xc1694f, dir: [-1, 1, -1], getLetter: ({ diagonal }) => diagonal.letters[1].trim() },
  { heart: '💛', color: 0xfdcb58, dir: [-1, -1, 1], getLetter: ({ diagonal }) => diagonal.letters[2].trim() },
  { heart: '💜', color: 0xaa8ed6, dir: [1, 1, 1], getLetter: ({ diagonal }) => diagonal.letters[3].trim() }
];

// Kolory osi jednoliterowych, do mieszania kolorów osi dwuliterowych
const LETTER_COLORS = Object.fromEntries([...'xyztuvw'].map((letter, i) => [letter, SINGLE_PLANES[i].color]));

// Ile koloru daje pierwsza litera. Dzięki temu xy i yx mają różne kolory.
const FIRST_SHARE = 0.75;

export const PLANES = [
  ...SINGLE_PLANES,
  ...createPairPlanes(EDGE_NAME_AXES, getDefaultEdge().letters, ({ edge }) => edge.letters),
  ...createPairPlanes(HALF_AXES, getDefaultHalf().letters, ({ half }) => half.letters)
];

/** Płaszczyzny prostopadłe do osi dwuliterowych. Kolor zależy od osi, nie od wpisanych liter. */
function createPairPlanes(halfAxes, defaultNames, getNames) {
  return halfAxes.filter(({ sign }) => sign > 0).map(({ axis, dir }) => {
    const [first, second] = defaultNames[axis];
    return {
      color: mixColors(LETTER_COLORS[first], LETTER_COLORS[second]),
      dir,
      getLetter: (state) => getNames(state)[axis].trim()
    };
  });
}

function mixColors(first, second) {
  const channel = (color, shift) => (color >> shift) & 0xff;
  return [16, 8, 0].reduce((sum, shift) => {
    const value = channel(first, shift) * FIRST_SHARE + channel(second, shift) * (1 - FIRST_SHARE);
    return sum + (Math.round(value) << shift);
  }, 0);
}
