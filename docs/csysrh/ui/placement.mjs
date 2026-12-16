// Panel Położenie i obrót: X, Y, Z oraz aX, aY, aZ. Suwak i pole liczbowe pokazują to samo.

import { applyStateToScene } from '../scene/apply-state.mjs';
import { state } from '../state.mjs';

export function setupPlacement() {
  document.querySelectorAll('[data-place]').forEach((row) => {
    const values = state[row.dataset.place]; // center albo angles
    const axis = Number(row.dataset.axis);
    const [slider, number] = row.querySelectorAll('input');

    const bind = (input, other) => {
      input.addEventListener('input', () => {
        values[axis] = Number(input.value);
        other.value = String(values[axis]);
        applyStateToScene();
      });
    };
    bind(slider, number);
    bind(number, slider);
  });
}
