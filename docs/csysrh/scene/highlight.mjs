// Podświetlenie wybranej bryły: wierzchołki, środek, linia od (0,0,0).

import { allPieces, state } from '../state.mjs';
import { highlightGroup } from './stage.mjs';

/**
 * Rysuje wyraźne kule wierzchołków, środek ciężkości oraz wektor promieniowy dla wybranej bryły.
 */
export function updateHighlightMarkers() {
  while (highlightGroup.children.length > 0) {
    const child = highlightGroup.children.pop();
    if (child.geometry) child.geometry.dispose();
    if (child.material) child.material.dispose();
  }

  if (!state.selectedId || state.selectedId === 'ALL') return;
  const piece = allPieces.find((p) => p.id === state.selectedId);
  if (!piece || !piece.holder.visible) return;

  const offset = piece.unitCenter.clone().multiplyScalar(state.explode);

  // Świecące punkty na wierzchołkach wybranej bryły
  const vGeom = new THREE.SphereGeometry(0.032, 16, 16);
  const vMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, depthTest: false });

  piece.unitVerts.forEach((v) => {
    const marker = new THREE.Mesh(vGeom, vMat);
    marker.position.set(v[0] + offset.x, v[1] + offset.y, v[2] + offset.z);
    marker.renderOrder = 15;
    highlightGroup.add(marker);
  });

  // Złocisty pierścień / punkt w środku ciężkości wybranej bryły
  const cGeom = new THREE.SphereGeometry(0.04, 16, 16);
  const cMat = new THREE.MeshBasicMaterial({ color: 0xfacc15, depthTest: false });
  const cMesh = new THREE.Mesh(cGeom, cMat);
  cMesh.position.copy(piece.unitCenter).add(offset);
  cMesh.renderOrder = 16;
  highlightGroup.add(cMesh);

  // Linia od (0,0,0) do aktualnego położenia środka ciężkości
  if (piece.unitCenter.lengthSq() > 1e-6) {
    const lineG = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0, 0),
      piece.unitCenter.clone().add(offset)
    ]);
    const lineM = new THREE.LineDashedMaterial({
      color: 0xfacc15,
      dashSize: 0.05,
      gapSize: 0.03,
      depthTest: false
    });
    const line = new THREE.Line(lineG, lineM);
    line.computeLineDistances();
    line.renderOrder = 14;
    highlightGroup.add(line);
  }
}
