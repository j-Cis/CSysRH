// Panel Nazwy osi: pula liter, oś początkowa, biegunowość i przycisk Reset.

import { getCycleLetter, getDefaultCycle } from '../data/axis-names.mjs';
import { updateAxisNames } from '../scene/axis-names.mjs';
import { state } from '../state.mjs';
import { updatePlaneNames } from './planes.mjs';

export function setupAxisNames() {
  const letterInputs = [...document.querySelectorAll('[data-cycle-letter]')];
  const startButtons = [...document.querySelectorAll('[data-cycle-start]')];
  const results = [...document.querySelectorAll('[data-cycle-result]')];
  const polarityButton = document.getElementById('btn-cycle-polarity');

  const refresh = () => {
    const { start, polarity } = state.cycle;
    startButtons.forEach((button, axis) => button.classList.toggle('!bg-sky-600', axis === start));
    polarityButton.classList.toggle('!bg-sky-600', polarity < 0);
    results.forEach((el, axis) => { el.textContent = getCycleLetter(axis, state.cycle) || '—'; });
    updateAxisNames();
    updatePlaneNames();
  };

  letterInputs.forEach((input, i) => {
    input.addEventListener('input', () => {
      state.cycle.letters[i] = input.value;
      refresh();
    });
  });

  startButtons.forEach((button, axis) => {
    button.addEventListener('click', () => {
      state.cycle.start = axis;
      refresh();
    });
  });

  polarityButton.addEventListener('click', () => {
    state.cycle.polarity *= -1;
    refresh();
  });

  // Reset przywraca stan predefiniowany
  const reset = () => {
    state.cycle = getDefaultCycle();
    letterInputs.forEach((input, i) => { input.value = state.cycle.letters[i]; });
    refresh();
  };
  document.getElementById('btn-reset-names').addEventListener('click', reset);
  reset();
}
