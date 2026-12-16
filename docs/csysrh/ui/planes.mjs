// Sterowanie, panel Płaszczyzny: 25 pól do włączania.

import { PLANES } from '../data/planes.mjs';
import { updatePlanes } from '../scene/planes.mjs';
import { state } from '../state.mjs';

export function setupPlanes() {
  document.querySelectorAll('[data-plane]').forEach((input) => {
    input.addEventListener('change', () => {
      state.showPlanes[Number(input.dataset.plane)] = input.checked;
      updatePlanes();
    });
  });

  // Osie dwuliterowe nie mają serca, tylko kolorowy kwadracik
  document.querySelectorAll('[data-plane-swatch]').forEach((el) => {
    const { color } = PLANES[Number(el.dataset.planeSwatch)];
    el.style.backgroundColor = `#${color.toString(16).padStart(6, '0')}`;
  });

  updatePlaneNames();
}

/** Podpisy pól biorą litery z panelu Nazwy osi. Kolor należy do osi, więc się nie zmienia. */
export function updatePlaneNames() {
  document.querySelectorAll('[data-plane-name]').forEach((el) => {
    const { heart = '', getLetter } = PLANES[Number(el.dataset.planeName)];
    el.textContent = `${heart}⊥${getLetter(state)}`;
  });
}
