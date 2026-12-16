// Przycisk resetu kamery.

import { camera, controls } from '../scene/stage.mjs';

export function setupCameraReset() {
  document.getElementById('btn-reset-cam').addEventListener('click', () => {
    camera.position.set(4.2, 3.3, 5.2);
    controls.target.set(0, 0, 0);
    controls.update();
  });
}
