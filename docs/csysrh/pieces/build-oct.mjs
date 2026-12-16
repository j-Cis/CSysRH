// Buduje oct[0]: wpisany ośmiościan foremny.

import { SYMBOLIC_DATA } from '../data/index.mjs';
import { allPieces, pickableMeshes } from '../state.mjs';
import { buildOutwardGeometry } from './geometry.mjs';
import { createSolidPiece } from './solid.mjs';

export function buildOct() {
  const vUnit = SYMBOLIC_DATA.oct.verticesUnit[0];
  // Indeksy wierzchołków w main.ts:
  // 0:[-λ/2,0,0], 1:[0,-λ/2,0], 2:[0,0,-λ/2], 3:[λ/2,0,0], 4:[0,λ/2,0], 5:[0,0,λ/2]
  const octTris = [
    [0, 1, 2], [0, 1, 5], [0, 4, 2], [0, 4, 5],
    [3, 1, 2], [3, 1, 5], [3, 4, 2], [3, 4, 5]
  ];
  const cOct = new THREE.Color(0xfbbf24);
  const geom = buildOutwardGeometry(vUnit, octTris, [0, 0, 0], () => cOct);

  const pieceObj = createSolidPiece({
    id: 'oct[0]',
    group: 'oct',
    index: 0,
    geom,
    edgeColor: 0xfef08a,
    centerColor: 0xfbbf24,
    unitCenter: [0, 0, 0],
    unitVerts: vUnit,
    symVerts: SYMBOLIC_DATA.oct.verticesSym[0],
    symCenter: SYMBOLIC_DATA.oct.centersSym[0],
    detUnit: null
  });
  allPieces.push(pieceObj);
  pickableMeshes.push(pieceObj.mesh);
}
