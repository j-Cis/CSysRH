// Panel Nazwy osi, sekcja Przekątne: pula 4 liter.

import { getDefaultDiagonal } from '../data/diagonal-names.mjs';
import { updateAxisNames } from '../scene/axis-names.mjs';
import { state } from '../state.mjs';
import { updatePlaneNames } from './planes.mjs';

export function setupDiagonalNames() {
  const letterInputs = [...document.querySelectorAll('[data-diagonal-letter]')];

  letterInputs.forEach((input, i) => {
    input.addEventListener('input', () => {
      state.diagonal.letters[i] = input.value;
      updateAxisNames();
      updatePlaneNames();
    });
  });

  // Reset przywraca stan predefiniowany
  const reset = () => {
    state.diagonal = getDefaultDiagonal();
    letterInputs.forEach((input, i) => { input.value = state.diagonal.letters[i]; });
    updateAxisNames();
    updatePlaneNames();
  };
  document.getElementById('btn-reset-names').addEventListener('click', reset);
  reset();
}
