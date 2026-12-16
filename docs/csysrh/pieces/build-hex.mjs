// Buduje hex[0]: obrys i półprzezroczysta kostka bazowa.

import { SYMBOLIC_DATA } from '../data/index.mjs';
import { modelRoot } from '../scene/stage.mjs';
import { allPieces } from '../state.mjs';
import { buildOutwardGeometry } from './geometry.mjs';
import { createCenterMarker, createNormalsGroup } from './markers.mjs';

export function buildHex() {
  const vUnit = SYMBOLIC_DATA.hex.verticesUnit[0];
  // 6 ścian kwadratowych podzielonych na 12 trójkątów (indeksy wg kolejności z main.ts):
  // 0:(-,-,-), 1:(-,-,+), 2:(-,+,-), 3:(-,+,+), 4:(+,-,-), 5:(+,-,+), 6:(+,+,-), 7:(+,+,+)
  const hexTris = [
    [0, 1, 3], [0, 3, 2], // X = -λ/2
    [4, 6, 7], [4, 7, 5], // X = +λ/2
    [0, 4, 5], [0, 5, 1], // Y = -λ/2
    [2, 3, 7], [2, 7, 6], // Y = +λ/2
    [0, 2, 6], [0, 6, 4], // Z = -λ/2
    [1, 5, 7], [1, 7, 3]  // Z = +λ/2
  ];
  const cHex = new THREE.Color(0x94a3b8);
  const geom = buildOutwardGeometry(vUnit, hexTris, [0, 0, 0], () => cHex);

  const mat = new THREE.MeshPhysicalMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.08,
    roughness: 0.25,
    metalness: 0.05,
    depthWrite: false,
    side: THREE.FrontSide
  });

  const mesh = new THREE.Mesh(geom, mat);
  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)),
    new THREE.LineBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.55 })
  );

  const holder = new THREE.Group();
  holder.add(mesh);
  holder.add(edges);

  const centerDot = createCenterMarker(0xe2e8f0);
  holder.add(centerDot);

  const normalsHelper = createNormalsGroup(geom.userData.normalsMeta, 0x94a3b8);
  holder.add(normalsHelper);

  modelRoot.add(holder);

  const pieceObj = {
    id: 'hex[0]',
    group: 'hex',
    index: 0,
    holder,
    mesh,
    edges,
    centerDot,
    normalsHelper,
    unitCenter: new THREE.Vector3(0, 0, 0),
    unitVerts: vUnit,
    symVerts: SYMBOLIC_DATA.hex.verticesSym[0],
    symCenter: SYMBOLIC_DATA.hex.centersSym[0],
    detUnit: null
  };
  mesh.userData.pieceId = pieceObj.id;
  allPieces.push(pieceObj);
}
