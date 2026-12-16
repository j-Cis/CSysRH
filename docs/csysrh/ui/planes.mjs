// Sterowanie, panel Płaszczyzny: 7 pól do włączania.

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
  updatePlaneNames();
}

/** Podpisy pól biorą litery z panelu Nazwy osi. Serce należy do osi, więc się nie zmienia. */
export function updatePlaneNames() {
  document.querySelectorAll('[data-plane-name]').forEach((el) => {
    const { heart, getLetter } = PLANES[Number(el.dataset.planeName)];
    el.textContent = `${heart}⊥${getLetter(state)}`;
  });
}
