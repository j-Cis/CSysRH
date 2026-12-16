// Kolekcja 4, połowy: 12 osi w połowie między osią x, y, z a najbliższą osią t, u, v, w.
// Punkt w połowie między środkiem ściany hex a jej narożnikiem to środek wspólnej krawędzi tet i ocq.
// Znak nazwy jest taki jak znak osi x, y albo z.
export const HALF_AXES = [
  { axis: 0, sign: 1, dir: [1, 2, 1] }, // wy+: między y+ i w+
  { axis: 0, sign: -1, dir: [-1, -2, -1] }, // wy-: między y- i w-
  { axis: 1, sign: 1, dir: [-1, 2, -1] }, // yu+: między y+ i u+
  { axis: 1, sign: -1, dir: [1, -2, 1] }, // yu-: między y- i u-
  { axis: 2, sign: 1, dir: [2, 1, 1] }, // wx+: między x+ i w+
  { axis: 2, sign: -1, dir: [-2, -1, -1] }, // wx-: między x- i w-
  { axis: 3, sign: 1, dir: [2, -1, -1] }, // xt+: między x+ i t+
  { axis: 3, sign: -1, dir: [-2, 1, 1] }, // xt-: między x- i t-
  { axis: 4, sign: 1, dir: [1, 1, 2] }, // wz+: między z+ i w+
  { axis: 4, sign: -1, dir: [-1, -1, -2] }, // wz-: między z- i w-
  { axis: 5, sign: 1, dir: [-1, -1, 2] }, // zv+: między z+ i v+
  { axis: 5, sign: -1, dir: [1, 1, -2] }, // zv-: między z- i v-
  { axis: 6, sign: 1, dir: [2, -1, 1] }, // xu+: między x+ i u-
  { axis: 6, sign: -1, dir: [-2, 1, -1] }, // xu-: między x- i u+
  { axis: 7, sign: 1, dir: [2, 1, -1] }, // xv+: między x+ i v-
  { axis: 7, sign: -1, dir: [-2, -1, 1] }, // xv-: między x- i v+
  { axis: 8, sign: 1, dir: [-1, 2, 1] }, // yt+: między y+ i t-
  { axis: 8, sign: -1, dir: [1, -2, -1] }, // yt-: między y- i t+
  { axis: 9, sign: 1, dir: [1, 2, -1] }, // yv+: między y+ i v-
  { axis: 9, sign: -1, dir: [-1, -2, 1] }, // yv-: między y- i v+
  { axis: 10, sign: 1, dir: [-1, 1, 2] }, // zt+: między z+ i t-
  { axis: 10, sign: -1, dir: [1, -1, -2] }, // zt-: między z- i t+
  { axis: 11, sign: 1, dir: [1, -1, 2] }, // zu+: między z+ i u-
  { axis: 11, sign: -1, dir: [-1, 1, -2] } // zu-: między z- i u+
];

// Stan predefiniowany: pula nazw
export function getDefaultHalf() {
  return { letters: ['wy', 'yu', 'wx', 'xt', 'wz', 'zv', 'xu', 'xv', 'yt', 'yv', 'zt', 'zu'] };
}

/** Nazwa półosi: litery i znak. */
export function getHalfName({ axis, sign }, { letters }) {
  return letters[axis].trim() + (sign > 0 ? '+' : '-');
}
