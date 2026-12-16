// Panel Nazwy osi, sekcja Krawędzie: pula 6 nazw.

import { getDefaultEdge } from '../data/edge-names.mjs';
import { updateAxisNames } from '../scene/axis-names.mjs';
import { state } from '../state.mjs';
import { updatePlaneNames } from './planes.mjs';

export function setupEdgeNames() {
  const letterInputs = [...document.querySelectorAll('[data-edge-letter]')];

  letterInputs.forEach((input, i) => {
    input.addEventListener('input', () => {
      state.edge.letters[i] = input.value;
      updateAxisNames();
      updatePlaneNames();
    });
  });

  // Reset przywraca stan predefiniowany
  const reset = () => {
    state.edge = getDefaultEdge();
    letterInputs.forEach((input, i) => { input.value = state.edge.letters[i]; });
    updateAxisNames();
    updatePlaneNames();
  };
  document.getElementById('btn-reset-names').addEventListener('click', reset);
  reset();
}
