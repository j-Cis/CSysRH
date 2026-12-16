// Widok kamery względem środka ośmiościanu.
//
// ⬛o      punkt pośrodku ekranu, na płaszczyźnie kamery
// ⬛o-eye  oś od ekranu w głąb, do środka ośmiościanu
// ⚫o-ver  oś pionowa ekranu, przez środek ośmiościanu
// ⚫o-hor  oś pozioma ekranu, przez środek ośmiościanu
//
// Osie są wirtualne i zawsze ustawione do ekranu, także po obrocie.

import { state } from '../state.mjs';
import { camera } from './stage.mjs';

export const LIMITS = {
  zoom: [0.125, 8], // powiększenie, 1 = widok początkowy
  fov: [1, 100]     // kąt widzenia w stopniach: mały = prawie równolegle, duży = mocna perspektywa
};

const START = { position: [4.2, 3.3, 5.2], fov: 42 };
const START_SIZE = Math.hypot(...START.position) * halfTan(START.fov);

// Suma obrotów w stopniach wokół osi ekranu, od ostatniego resetu
const turns = { eye: 0, ver: 0, hor: 0 };

/** Widok początkowy: ośmiościan na środku ekranu. */
export function resetView() {
  camera.up.set(0, 1, 0);
  camera.position.fromArray(START.position).add(getCenter());
  camera.lookAt(getCenter());
  camera.fov = START.fov;
  Object.keys(turns).forEach((axis) => { turns[axis] = 0; });
  updateProjection();
}

/** Wszystkie wartości widoku: obroty, powiększenie, przesunięcia, perspektywa. */
export function getView() {
  const { hor, ver, depth } = getOffset();
  return { ...turns, zoom: START_SIZE / (depth * halfTan(camera.fov)), moveHor: hor, moveVer: ver, fov: camera.fov };
}

/** Obraca bryłę na ekranie wokół osi 'eye', 'ver' albo 'hor', prawoskrętnie. */
export function rotateView(axis, degrees) {
  const { right, up, forward } = getScreenAxes();
  const dir = { eye: forward, ver: up, hor: right }[axis];
  const center = getCenter();

  // Bryła stoi, więc kamera okrąża ją w przeciwną stronę
  const turn = new THREE.Quaternion().setFromAxisAngle(dir, -THREE.MathUtils.degToRad(degrees));
  camera.position.sub(center).applyQuaternion(turn).add(center);
  camera.quaternion.premultiply(turn).normalize();

  turns[axis] = wrapDegrees(turns[axis] + degrees);
  updateProjection();
}

/** Przybliża i oddala wzdłuż osi ⬛o-eye. */
export function setZoom(zoom) {
  const value = THREE.MathUtils.clamp(zoom, ...LIMITS.zoom);
  setOffset({ depth: START_SIZE / (value * halfTan(camera.fov)) });
}

/** Przesuwa widok wzdłuż osi ⚫o-hor. */
export function setMoveHor(hor) {
  setOffset({ hor });
}

/** Przesuwa widok wzdłuż osi ⚫o-ver. */
export function setMoveVer(ver) {
  setOffset({ ver });
}

/** Zmienia siłę perspektywy. Wielkość bryły na ekranie zostaje ta sama. */
export function setFov(fov) {
  const { zoom } = getView();
  camera.fov = THREE.MathUtils.clamp(fov, ...LIMITS.fov);
  setZoom(zoom);
}

/** Ile jednostek modelu ma wysokość ekranu na głębokości środka ośmiościanu. */
export function getViewHeight() {
  return 2 * getOffset().depth * halfTan(camera.fov);
}

function getCenter() {
  return new THREE.Vector3().fromArray(state.center);
}

function getScreenAxes() {
  return {
    right: new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion),
    up: new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion),
    forward: new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion)
  };
}

/** Położenie środka ośmiościanu widziane z kamery: w prawo, w górę, w głąb. */
function getOffset() {
  const { right, up, forward } = getScreenAxes();
  const toCenter = getCenter().sub(camera.position);
  return { hor: toCenter.dot(right), ver: toCenter.dot(up), depth: Math.max(toCenter.dot(forward), 0.01) };
}

function setOffset(change) {
  const { right, up, forward } = getScreenAxes();
  const { hor, ver, depth } = { ...getOffset(), ...change };
  camera.position.copy(getCenter())
    .addScaledVector(right, -hor)
    .addScaledVector(up, -ver)
    .addScaledVector(forward, -depth);
  updateProjection();
}

function updateProjection() {
  const { depth } = getOffset();
  camera.near = Math.max(0.05, depth - 100);
  camera.far = depth + 200;
  camera.updateProjectionMatrix();
}

function halfTan(fov) {
  return Math.tan(fov * Math.PI / 360);
}

function wrapDegrees(degrees) {
  return degrees > 180 ? degrees - 360 : degrees < -180 ? degrees + 360 : degrees;
}
