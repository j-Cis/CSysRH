// Osie +X, +Y, +Z ze znacznikami ±λ/2.

import { createTextSprite } from './label.mjs';
import { axesGroup } from './stage.mjs';

export function buildCSysRHAxes() {
  const axisLen = 0.92; // w jednostkach λ (czyli wystaje poza ±0.5λ)
  const axesDef = [
    { dir: new THREE.Vector3(1, 0, 0), color: 0xf87171, hex: '#f87171', name: '+X', posHalf: [0.5, 0, 0], negHalf: [-0.5, 0, 0] },
    { dir: new THREE.Vector3(0, 1, 0), color: 0x4ade80, hex: '#4ade80', name: '+Y', posHalf: [0, 0.5, 0], negHalf: [0, -0.5, 0] },
    { dir: new THREE.Vector3(0, 0, 1), color: 0x38bdf8, hex: '#38bdf8', name: '+Z', posHalf: [0, 0, 0.5], negHalf: [0, 0, -0.5] }
  ];

  axesDef.forEach((ax) => {
    // Linia od -axisLen do +axisLen
    const lineGeom = new THREE.BufferGeometry().setFromPoints([
      ax.dir.clone().multiplyScalar(-axisLen),
      ax.dir.clone().multiplyScalar(axisLen)
    ]);
    const lineMat = new THREE.LineBasicMaterial({ color: ax.color, transparent: true, opacity: 0.65 });
    axesGroup.add(new THREE.Line(lineGeom, lineMat));

    // Grot strzałki na dodatnim końcu
    const arrow = new THREE.ArrowHelper(ax.dir, ax.dir.clone().multiplyScalar(axisLen - 0.16), 0.18, ax.color, 0.1, 0.05);
    axesGroup.add(arrow);

    // Etykieta osi (+X, +Y, +Z)
    const lbl = createTextSprite(ax.name, ax.hex);
    lbl.position.copy(ax.dir.clone().multiplyScalar(axisLen + 0.12));
    lbl.scale.set(0.28, 0.11, 1);
    axesGroup.add(lbl);

    // Znaczniki ±λ/2 na osiach (odpowiadające wierzchołkom ośmiościanu i ścianom kostki)
    const tickGeom = new THREE.SphereGeometry(0.016, 12, 12);
    const tickMat = new THREE.MeshBasicMaterial({ color: ax.color });

    const pPos = new THREE.Mesh(tickGeom, tickMat);
    pPos.position.fromArray(ax.posHalf);
    axesGroup.add(pPos);

    const pNeg = new THREE.Mesh(tickGeom, tickMat);
    pNeg.position.fromArray(ax.negHalf);
    axesGroup.add(pNeg);
  });

  // Etykiety +λ/2 oraz -λ/2 na osi X dla czytelnego odniesienia skali
  const plusHalf = createTextSprite('+λ/2', '#fca5a5');
  plusHalf.position.set(0.5, 0.09, 0);
  plusHalf.scale.set(0.25, 0.095, 1);
  axesGroup.add(plusHalf);

  const minusHalf = createTextSprite('-λ/2', '#fca5a5');
  minusHalf.position.set(-0.5, 0.09, 0);
  minusHalf.scale.set(0.25, 0.095, 1);
  axesGroup.add(minusHalf);
}
