// Pasek kamery na dole: 7 suwaków, dwie kłódki i chowanie paska.

import { getView, rotateView, setFov, setMoveHor, setMoveVer, setZoom } from '../scene/camera-view.mjs';
import { onWindowResize } from '../scene/stage.mjs';
import { state } from '../state.mjs';

// Wartość pola -> widok. Obroty liczą się od miejsca, w którym suwak stoi teraz.
const SETTERS = {
  eye: (value) => rotateView('eye', value - getView().eye),
  ver: (value) => rotateView('ver', value - getView().ver),
  hor: (value) => rotateView('hor', value - getView().hor),
  zoom: (value) => setZoom(value / 100),
  moveVer: setMoveVer,
  moveHor: setMoveHor,
  fov: setFov
};

let rows = []; // { key, slider, number }

export function setupCameraBar() {
  rows = [...document.querySelectorAll('[data-camera]')].map((row) => {
    const [slider, number] = row.querySelectorAll('input');
    return { key: row.dataset.camera, slider, number };
  });

  rows.forEach(({ key, slider, number }) => {
    slider.addEventListener('input', () => SETTERS[key](fromSlider(key, Number(slider.value))));
    // Liczba wchodzi po Enterze albo po wyjściu z pola
    number.addEventListener('change', () => {
      if (number.value === '') return;
      const value = Math.min(Math.max(Number(number.value), Number(number.min)), Number(number.max));
      SETTERS[key](value);
      number.value = String(value);
    });
  });

  bindLock('btn-lock-rotate', 'lockRotate');
  bindLock('btn-lock-move', 'lockMove');

  const sliders = document.getElementById('camera-sliders');
  const toggle = document.getElementById('btn-toggle-camera');
  toggle.addEventListener('click', () => {
    const isHidden = sliders.classList.toggle('hidden');
    toggle.textContent = isHidden ? '▸ Kamera' : '▾ Kamera';
    onWindowResize();
  });
}

/** Suwaki i liczby pokazują to, co widać, także po ruchu palcem. */
export function updateCameraBar() {
  const view = getView();
  view.zoom *= 100;

  rows.forEach(({ key, slider, number }) => {
    const text = String(Number(view[key].toFixed(2)));
    if (slider.dataset.shown !== text) {
      slider.dataset.shown = text;
      slider.value = String(toSlider(key, view[key]));
      if (document.activeElement !== number) number.value = text;
    }
  });
}

// Suwak zoomu chodzi skokami ×2, żeby przybliżanie i oddalanie miało równą drogę
function toSlider(key, value) {
  return key === 'zoom' ? Math.log2(value / 100) : value;
}

function fromSlider(key, value) {
  return key === 'zoom' ? 100 * 2 ** value : value;
}

function bindLock(id, prop) {
  const button = document.getElementById(id);
  button.addEventListener('click', () => {
    state[prop] = !state[prop];
    button.classList.toggle('!bg-sky-600', state[prop]);
    button.querySelector('span').textContent = state[prop] ? '🔒' : '🔓';
  });
}
