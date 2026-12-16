// Buduje res[0..11]: 12 klinów krawędziowych z rozróżnieniem ścianek zewn. λ²/4 i wewn. √3·λ²/8.

import { SYMBOLIC_DATA } from '../data/index.mjs';
import { allPieces, pickableMeshes } from '../state.mjs';
import { buildOutwardGeometry, computeTetraDeterminant } from './geometry.mjs';
import { createSolidPiece, tetraFaceCombos } from './solid.mjs';

export function buildRes() {
  const cResOuter = new THREE.Color(0x6366f1); // zewnętrzne ścianki λ²/4 na powierzchni kostki
  const cResInner = new THREE.Color(0xc084fc); // wewnętrzne ścianki √3·λ²/8 stykające się z tet

  for (let i = 0; i < 12; i++) {
    const vUnit = SYMBOLIC_DATA.res.verticesUnit[i];
    const cUnit = SYMBOLIC_DATA.res.centersUnit[i];
    const det = computeTetraDeterminant(vUnit);

    // Ścianka zewnętrzna leży na jednej ze ścian sześcianu (normalna równoległa do osi X, Y lub Z)
    const geom = buildOutwardGeometry(vUnit, tetraFaceCombos, cUnit, (_fIdx, normal) => {
      const maxComp = Math.max(Math.abs(normal.x), Math.abs(normal.y), Math.abs(normal.z));
      const isAxisAlignedOuterFace = maxComp > 0.98;
      return isAxisAlignedOuterFace ? cResOuter : cResInner;
    });

    const pieceObj = createSolidPiece({
      id: `res[${i}]`,
      group: 'res',
      index: i,
      geom,
      edgeColor: 0xc7d2fe,
      centerColor: 0xa855f7,
      unitCenter: cUnit,
      unitVerts: vUnit,
      symVerts: SYMBOLIC_DATA.res.verticesSym[i],
      symCenter: SYMBOLIC_DATA.res.centersSym[i],
      detUnit: det
    });
    allPieces.push(pieceObj);
    pickableMeshes.push(pieceObj.mesh);
  }
}
