// Osie przez środek ośmiościanu i środki ścian brył: hex 3, oct 4, tet 16, ocq 24.

import { allPieces } from '../state.mjs';

/** Osie jednego rodzaju brył. Każda oś: punkt, przez który przechodzi, i środek jego bryły. */
export function findFaceAxes(group) {
  return allPieces
    .filter((p) => p.group === group)
    .flatMap((p) => getFaceCenters(p).map((point) => ({ point, unitCenter: p.unitCenter })))
    .filter(({ point }) => isFirstOfPair(point));
}

/** Punkty leżą parami naprzeciw siebie i jedna oś przechodzi przez oba: bierzemy jeden z pary. */
export function isFirstOfPair(point) {
  return point.toArray().find((n) => Math.abs(n) > 1e-6) > 0;
}

/**
 * Środki ścian jednej bryły. Ściana hex to 2 trójkąty o tej samej normalnej, więc łączymy je w jedną.
 */
function getFaceCenters(piece) {
  const faces = [];
  piece.mesh.geometry.userData.normalsMeta.forEach(({ centroid, normal }) => {
    const face = faces.find((f) => f.normal.dot(normal) > 0.999);
    if (face) face.centroids.push(centroid);
    else faces.push({ normal, centroids: [centroid] });
  });

  return faces.map(({ centroids }) => {
    const sum = new THREE.Vector3();
    centroids.forEach((c) => sum.add(c));
    return sum.multiplyScalar(1 / centroids.length);
  });
}
