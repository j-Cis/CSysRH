// Podpisy osi kostki na końcach półosi. Obracają się i przesuwają razem z kostką.

import { CYCLE_AXES, getCycleName } from '../data/axis-names.mjs';
import { state } from '../state.mjs';
import { createTextSprite } from './label.mjs';
import { AXIS_LEN } from './solid-axes.mjs';
import { modelRoot } from './stage.mjs';

const COLOR = '#e2e8f0';
const GAP = 0.27; // odstęp za końcem osi, żeby nie zasłaniać podpisów układu CSYS

let labels = [];  // { sprite, dir, halfAxis, shownName }

export function buildAxisNames() {
  labels = CYCLE_AXES.map((halfAxis) => {
    const shownName = getCycleName(halfAxis, state.cycle);
    const sprite = createTextSprite(shownName, COLOR);
    sprite.scale.set(0.28, 0.11, 1);
    sprite.renderOrder = 13;
    modelRoot.add(sprite);
    return { sprite, dir: new THREE.Vector3().fromArray(halfAxis.dir), halfAxis, shownName };
  });
}

export function updateAxisNames() {
  labels.forEach((label) => {
    const { sprite, dir } = label;
    const name = getCycleName(label.halfAxis, state.cycle);

    // Napis rysujemy od nowa tylko po zmianie nazwy
    if (label.shownName !== name) {
      sprite.material.map.dispose();
      sprite.material.dispose();
      sprite.material = createTextSprite(name, COLOR).material;
      label.shownName = name;
    }

    sprite.position.copy(dir).multiplyScalar(AXIS_LEN * (1 + state.explode) + GAP);
    sprite.visible = state.showCubeAxes && name !== '';
  });
}
