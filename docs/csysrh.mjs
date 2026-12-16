// Start strony CSysRH. Każdy temat ma swój plik w folderze csysrh/.

import { buildAllPiecesFromMainTS } from './csysrh/pieces/index.mjs';
import { animate } from './csysrh/scene/animate.mjs';
import { applyStateToScene } from './csysrh/scene/apply-state.mjs';
import { buildAxisNames } from './csysrh/scene/axis-names.mjs';
import { setupCameraGestures } from './csysrh/scene/camera-gestures.mjs';
import { resetView } from './csysrh/scene/camera-view.mjs';
import { buildCSysRHAxes } from './csysrh/scene/axes.mjs';
import { buildSolidAxes } from './csysrh/scene/solid-axes.mjs';
import { buildPlanes } from './csysrh/scene/planes.mjs';
import { createStage, onWindowResize, renderer } from './csysrh/scene/stage.mjs';
import { setupAxisNames } from './csysrh/ui/axis-names.mjs';
import { setupCameraBar } from './csysrh/ui/camera-bar.mjs';
import { setupCameraReset } from './csysrh/ui/camera-reset.mjs';
import { setupCopyButton } from './csysrh/ui/copy.mjs';
import { setupDiagonalNames } from './csysrh/ui/diagonal-names.mjs';
import { setupEdgeNames } from './csysrh/ui/edge-names.mjs';
import { setupHalfNames } from './csysrh/ui/half-names.mjs';
import { populateInspectorDropdown } from './csysrh/ui/inspector.mjs';
import { setupPanels } from './csysrh/ui/panels.mjs';
import { setupPlacement } from './csysrh/ui/placement.mjs';
import { setupPlanes } from './csysrh/ui/planes.mjs';
import { setupPointerInteractions } from './csysrh/ui/pointer.mjs';
import { setupPresets } from './csysrh/ui/presets.mjs';
import { selectPiece } from './csysrh/ui/select.mjs';
import { setupSliders } from './csysrh/ui/sliders.mjs';
import { setupToggles } from './csysrh/ui/toggles.mjs';

function start() {
  // Scena i bryły
  createStage();
  resetView();
  buildCSysRHAxes();
  buildAllPiecesFromMainTS();
  buildSolidAxes();
  buildAxisNames();
  buildPlanes();
  populateInspectorDropdown();

  applyStateToScene();
  selectPiece('oct[0]');

  // Zdarzenia okna i myszy / dotyku
  window.addEventListener('resize', onWindowResize);
  setupPointerInteractions(renderer.domElement);
  setupCameraGestures(renderer.domElement);

  // Panele i kontrolki
  setupSliders();
  setupPlacement();
  setupAxisNames();
  setupDiagonalNames();
  setupEdgeNames();
  setupHalfNames();
  setupToggles();
  setupPlanes();
  setupPresets();
  setupCameraBar();
  setupCameraReset();
  setupCopyButton();
  setupPanels();

  animate();
}

// Plik może się wczytać przed zdarzeniem load albo po nim
if (document.readyState === 'complete') start();
else window.addEventListener('load', start);
