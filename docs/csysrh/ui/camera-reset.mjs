// Przycisk resetu kamery.

import { resetView } from '../scene/camera-view.mjs';

export function setupCameraReset() {
  document.getElementById('btn-reset-cam').addEventListener('click', resetView);
}
