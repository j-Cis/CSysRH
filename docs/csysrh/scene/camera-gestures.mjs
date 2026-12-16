// Palec i mysz na scenie 3D: obracanie, zoom i przesuwanie widoku.
// Jeden palec albo lewy przycisk obraca, dwa palce przybliżają i przesuwają,
// prawy przycisk przesuwa, rolka przybliża. Kłódki na pasku kamery to blokują.

import { state } from '../state.mjs';
import { getView, getViewHeight, rotateView, setMoveHor, setMoveVer, setZoom } from './camera-view.mjs';

export function setupCameraGestures(domElement) {
  const fingers = new Map(); // pointerId -> { x, y }
  let isMoveButton = false;

  domElement.style.touchAction = 'none';

  domElement.addEventListener('pointerdown', (e) => {
    fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    isMoveButton = e.button === 1 || e.button === 2;
    domElement.setPointerCapture(e.pointerId);
  });

  domElement.addEventListener('pointermove', (e) => {
    if (!fingers.has(e.pointerId)) return;
    const before = measure(fingers);
    fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const after = measure(fingers);
    const dx = after.x - before.x;
    const dy = after.y - before.y;

    if (fingers.size === 1 && !isMoveButton) {
      if (state.lockRotate) return;
      rotateView('ver', dx * 360 / domElement.clientHeight);
      rotateView('hor', dy * 360 / domElement.clientHeight);
      return;
    }

    if (state.lockMove) return;
    const scale = getViewHeight() / domElement.clientHeight;
    const { moveHor, moveVer, zoom } = getView();
    setMoveHor(moveHor + dx * scale);
    setMoveVer(moveVer - dy * scale);
    if (before.spread > 0 && after.spread > 0) setZoom(zoom * after.spread / before.spread);
  });

  const release = (e) => fingers.delete(e.pointerId);
  domElement.addEventListener('pointerup', release);
  domElement.addEventListener('pointercancel', release);
  domElement.addEventListener('contextmenu', (e) => e.preventDefault());

  domElement.addEventListener('wheel', (e) => {
    e.preventDefault();
    if (!state.lockMove) setZoom(getView().zoom * Math.exp(-e.deltaY * 0.001));
  }, { passive: false });
}

/** Środek między palcami i odległość dwóch pierwszych palców. */
function measure(fingers) {
  const points = [...fingers.values()];
  const x = points.reduce((sum, p) => sum + p.x, 0) / points.length;
  const y = points.reduce((sum, p) => sum + p.y, 0) / points.length;
  const spread = points.length < 2 ? 0 : Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y);
  return { x, y, spread };
}
