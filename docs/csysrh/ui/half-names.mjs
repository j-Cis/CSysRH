// Panel Nazwy osi, sekcja Połowy: pula 12 nazw.

import { getDefaultHalf } from '../data/half-names.mjs';
import { updateAxisNames } from '../scene/axis-names.mjs';
import { state } from '../state.mjs';
import { updatePlaneNames } from './planes.mjs';

export function setupHalfNames() {
  const letterInputs = [...document.querySelectorAll('[data-half-letter]')];

  letterInputs.forEach((input, i) => {
    input.addEventListener('input', () => {
      state.half.letters[i] = input.value;
      updateAxisNames();
      updatePlaneNames();
    });
  });

  // Reset przywraca stan predefiniowany
  const reset = () => {
    state.half = getDefaultHalf();
    letterInputs.forEach((input, i) => { input.value = state.half.letters[i]; });
    updateAxisNames();
    updatePlaneNames();
  };
  document.getElementById('btn-reset-names').addEventListener('click', reset);
  reset();
}
