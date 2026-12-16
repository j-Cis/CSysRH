// Podpisy osi kostki na końcach półosi. Obracają się i przesuwają razem z kostką.

import { CYCLE_AXES, getCycleName } from '../data/axis-names.mjs';
import { DIAGONAL_AXES, getDiagonalName } from '../data/diagonal-names.mjs';
import { EDGE_NAME_AXES, getEdgeName } from '../data/edge-names.mjs';
import { getHalfName, HALF_AXES } from '../data/half-names.mjs';
import { state } from '../state.mjs';
import { createTextSprite } from './label.mjs';
import { AXIS_LEN } from './solid-axes.mjs';
import { modelRoot } from './stage.mjs';

const COLOR = '#e2e8f0';
const GAP = 0.27; // odstęp za końcem osi, żeby nie zasłaniać podpisów układu CSYS

// Podpisy widać razem z osiami swojej kolekcji
const COLLECTIONS = [
  { axes: CYCLE_AXES, getName: (halfAxis) => getCycleName(halfAxis, state.cycle), show: 'showCubeAxes' },
  { axes: DIAGONAL_AXES, getName: (halfAxis) => getDiagonalName(halfAxis, state.diagonal), show: 'showDiagonalAxes' },
  { axes: EDGE_NAME_AXES, getName: (halfAxis) => getEdgeName(halfAxis, state.edge), show: 'showEdgeAxes' },
  { axes: HALF_AXES, getName: (halfAxis) => getHalfName(halfAxis, state.half), show: 'showSharedEdgeAxes' }
];

let labels = [];  // { sprite, dir, readName, show, shownName }

export function buildAxisNames() {
  labels = COLLECTIONS.flatMap(({ axes, getName, show }) => axes.map((halfAxis) => {
    const readName = () => getName(halfAxis);
    const shownName = readName();
    const sprite = createTextSprite(shownName, COLOR);
    sprite.scale.set(0.28, 0.11, 1);
    sprite.renderOrder = 13;
    modelRoot.add(sprite);
    return { sprite, dir: new THREE.Vector3().fromArray(halfAxis.dir).normalize(), readName, show, shownName };
  }));
}

export function updateAxisNames() {
  labels.forEach((label) => {
    const { sprite, dir } = label;
    const name = label.readName();

    // Napis rysujemy od nowa tylko po zmianie nazwy
    if (label.shownName !== name) {
      sprite.material.map.dispose();
      sprite.material.dispose();
      sprite.material = createTextSprite(name, COLOR).material;
      label.shownName = name;
    }

    sprite.position.copy(dir).multiplyScalar(AXIS_LEN * (1 + state.explode) + GAP);
    sprite.visible = state[label.show];
  });
}
