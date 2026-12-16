// 7 płaszczyzn przez środek ośmiościanu. Każda jest prostopadła do jednej osi i ma jej kolor.

import { getCycleLetter } from './axis-names.mjs';

export const PLANES = [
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
