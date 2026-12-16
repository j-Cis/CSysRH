// Przezroczyste płaszczyzny przez środek ośmiościanu. Obracają się i przesuwają razem z kostką.

import { PLANES } from '../data/planes.mjs';
import { state } from '../state.mjs';
import { buildPlaneCuts, updatePlaneCuts } from './plane-cuts.mjs';
import { modelRoot } from './stage.mjs';

const RADIUS = 0.95;  // w jednostkach λ (wystaje poza kostkę)
const OPACITY = 0.35;

let discs = [];

export function buildPlanes() {
  const geom = new THREE.CircleGeometry(RADIUS, 96);
  const edgeGeom = new THREE.EdgesGeometry(geom);

  discs = PLANES.map(({ color, dir }) => {
    const disc = new THREE.Mesh(geom, new THREE.MeshBasicMaterial({
      color, transparent: true, opacity: OPACITY, side: THREE.DoubleSide, depthWrite: false
    }));
    const edge = new THREE.LineSegments(edgeGeom, new THREE.LineBasicMaterial({ color }));

    // Koło leży na początku w płaszczyźnie prostopadłej do Z, więc obracamy Z na kierunek osi
    const normal = new THREE.Vector3().fromArray(dir).normalize();
    disc.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
    disc.renderOrder = 5; // po bryłach, żeby było ją widać także w środku kostki
    edge.renderOrder = 5;

    disc.add(edge);
    modelRoot.add(disc);
    return disc;
  });

  buildPlaneCuts();
}

export function updatePlanes() {
  discs.forEach((disc, i) => {
    disc.visible = state.showPlanes[i];
    disc.scale.setScalar(1 + state.explode);
  });

  updatePlaneCuts();
}
