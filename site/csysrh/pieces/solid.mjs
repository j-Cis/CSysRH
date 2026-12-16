// Wspólne dla oct, tet i res: składa jedną bryłę ze ścian, krawędzi i znaczników.

import { modelRoot } from '../scene/stage.mjs';
import { state } from '../state.mjs';
import { createCenterMarker, createNormalsGroup } from './markers.mjs';

// Ściany czworościanu jako numery wierzchołków (wspólne dla tet i res)
export const tetraFaceCombos = [
  [0, 1, 2],
  [0, 1, 3],
  [0, 2, 3],
  [1, 2, 3]
];

/**
 * Pomocniczy konstruktor pojedynczej bryły (oct / tet / res) z krawędziami, punktem CENTER i wektorami normalnymi.
 */
export function createSolidPiece({ id, group, index, geom, edgeColor, centerColor, unitCenter, unitVerts, symVerts, symCenter, detUnit }) {
  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.34,
    metalness: 0.12,
    transparent: true,
    opacity: state.opacity,
    side: THREE.FrontSide,
    polygonOffset: true,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 1
  });

  const mesh = new THREE.Mesh(geom, mat);
  mesh.userData.pieceId = id;

  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(geom, 1),
    new THREE.LineBasicMaterial({ color: edgeColor, transparent: true, opacity: 0.85 })
  );

  const centerDot = createCenterMarker(centerColor);
  centerDot.position.fromArray(unitCenter);

  const normalsHelper = createNormalsGroup(geom.userData.normalsMeta, 0x34d399);

  const holder = new THREE.Group();
  holder.add(mesh);
  holder.add(edges);
  holder.add(centerDot);
  holder.add(normalsHelper);

  modelRoot.add(holder);

  return {
    id,
    group,
    index,
    holder,
    mesh,
    edges,
    centerDot,
    normalsHelper,
    unitCenter: new THREE.Vector3().fromArray(unitCenter),
    unitVerts,
    symVerts,
    symCenter,
    detUnit
  };
}
