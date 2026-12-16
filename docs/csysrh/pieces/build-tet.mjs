// Buduje tet[0..7]: 8 czworościanów foremnych.

import { SYMBOLIC_DATA } from '../data/index.mjs';
import { allPieces, pickableMeshes } from '../state.mjs';
import { buildOutwardGeometry, computeTetraDeterminant } from './geometry.mjs';
import { createSolidPiece, tetraFaceCombos } from './solid.mjs';

export function buildTet() {
  for (let i = 0; i < 8; i++) {
    const vUnit = SYMBOLIC_DATA.tet.verticesUnit[i];
    const cUnit = SYMBOLIC_DATA.tet.centersUnit[i];
    const det = computeTetraDeterminant(vUnit);

    const cTet = new THREE.Color(0x22d3ee);
    const geom = buildOutwardGeometry(vUnit, tetraFaceCombos, cUnit, () => cTet);

    const pieceObj = createSolidPiece({
      id: `tet[${i}]`,
      group: 'tet',
      index: i,
      geom,
      edgeColor: 0xa5f3fc,
      centerColor: 0x22d3ee,
      unitCenter: cUnit,
      unitVerts: vUnit,
      symVerts: SYMBOLIC_DATA.tet.verticesSym[i],
      symCenter: SYMBOLIC_DATA.tet.centersSym[i],
      detUnit: det
    });
    allPieces.push(pieceObj);
    pickableMeshes.push(pieceObj.mesh);
  }
}
