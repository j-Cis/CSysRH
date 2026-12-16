// Osie przez środek ośmiościanu i środki krawędzi brył.

import { allPieces } from '../state.mjs';
import { isFirstOfPair } from './face-axes.mjs';

/** Osie jednego rodzaju brył. Każda oś: punkt, przez który przechodzi, i środek jego bryły. */
export function findEdgeAxes(group) {
  return allPieces
    .filter((p) => p.group === group)
    .flatMap((p) => getEdgeCenters(p).map((point) => ({ point, unitCenter: p.unitCenter })))
    .filter(({ point }) => isFirstOfPair(point));
}

/** Środki krawędzi jednej bryły. Narysowane krawędzie to pary punktów: początek, koniec. */
function getEdgeCenters(piece) {
  const pos = piece.edges.geometry.attributes.position;
  const centers = [];
  for (let i = 0; i < pos.count; i += 2) {
    const from = new THREE.Vector3().fromBufferAttribute(pos, i);
    const to = new THREE.Vector3().fromBufferAttribute(pos, i + 1);
    centers.push(from.add(to).multiplyScalar(0.5));
  }
  return centers;
}
