// Panel Położenie i obrót: X, Y, Z oraz aX, aY, aZ. Suwak i pole liczbowe pokazują to samo.
// Na starcie kłódka jest zamknięta, żeby niczego nie zmienić niechcący.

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

  const fields = document.getElementById('placement-fields');
  const lock = document.getElementById('btn-lock-placement');
  const setLocked = (locked) => {
    fields.disabled = locked;
    fields.classList.toggle('opacity-40', locked);
    lock.textContent = locked ? '🔒' : '🔓';
    lock.title = locked ? 'Odblokuj położenie i obrót' : 'Zablokuj położenie i obrót';
    lock.classList.toggle('!bg-sky-600', locked);
  };
  lock.addEventListener('click', () => setLocked(!fields.disabled));
  setLocked(true);
}
