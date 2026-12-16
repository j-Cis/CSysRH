// Stan strony: λ, rozsunięcie, widoczność, wybrana bryła.

import { getDefaultCycle } from './data/axis-names.mjs';
import { getDefaultDiagonal } from './data/diagonal-names.mjs';
import { getDefaultEdge } from './data/edge-names.mjs';
import { getDefaultHalf } from './data/half-names.mjs';
import { PLANES } from './data/planes.mjs';

// Wszystkie interaktywne bryły: lista obiektów metadanych
export const allPieces = [];
export const pickableMeshes = [];

// Stan aplikacji
export const state = {
  lambda: 2.0,
  cycle: getDefaultCycle(), // nazwy osi kostki: pula liter, oś początkowa, biegunowość
  diagonal: getDefaultDiagonal(), // nazwy przekątnych kostki: pula liter
  edge: getDefaultEdge(), // nazwy osi przez krawędzie kostki: pula nazw
  half: getDefaultHalf(), // nazwy osi w połowie między x, y, z a t, u, v, w: pula nazw
  center: [0, 0, 0], // położenie środka: X, Y, Z
  angles: [0, 0, 0], // obrót w stopniach: aX, aY, aZ
  explode: 0.0, // 0.0 .. 2.5
  opacity: 0.88,
  showHex: true,
  showOct: true,
  showTet: true,
  showOcq: true,
  showAxes: true,
  showCubeAxes: true,
  showDiagonalAxes: true,
  showEdgeAxes: true,
  showSharedFaceAxes: false,
  showOuterFaceAxes: false,
  showSharedEdgeAxes: false,
  showPlanes: PLANES.map(() => false), // płaszczyzny, w kolejności z data/planes.mjs
  showCenters: true,
  showNormals: false,
  wireframe: false,
  isolateSelected: false,
  selectedId: 'oct[0]',
  hoveredId: null,
  animatingExplode: false,
  explodeTarget: 0.0,
  lockRotate: false, // kłódka: palec nie obraca
  lockMove: false    // kłódka: palec nie przybliża i nie przesuwa
};
