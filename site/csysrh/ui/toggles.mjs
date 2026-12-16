// Pola wyboru: co widać na scenie. Lista brył i przycisk czyszczenia wyboru.

import { applyStateToScene } from '../scene/apply-state.mjs';
import { state } from '../state.mjs';
import { selectPiece } from './select.mjs';

export function setupToggles() {
  // Przełączniki grup
  const bindCheck = (id, prop) => {
    document.getElementById(id).addEventListener('change', (e) => {
      state[prop] = e.target.checked;
      applyStateToScene();
    });
  };

  bindCheck('chk-hex', 'showHex');
  bindCheck('chk-oct', 'showOct');
  bindCheck('chk-tet', 'showTet');
  bindCheck('chk-ocq', 'showOcq');
  bindCheck('chk-axes', 'showAxes');
  bindCheck('chk-cube-axes', 'showCubeAxes');
  bindCheck('chk-diagonal-axes', 'showDiagonalAxes');
  bindCheck('chk-edge-axes', 'showEdgeAxes');
  bindCheck('chk-shared-face-axes', 'showSharedFaceAxes');
  bindCheck('chk-outer-face-axes', 'showOuterFaceAxes');
  bindCheck('chk-shared-edge-axes', 'showSharedEdgeAxes');
  bindCheck('chk-centers', 'showCenters');
  bindCheck('chk-normals', 'showNormals');
  bindCheck('chk-wireframe', 'showWireframe');

  document.getElementById('chk-wireframe').addEventListener('change', (e) => {
    state.wireframe = e.target.checked;
    applyStateToScene();
  });

  document.getElementById('chk-isolate').addEventListener('change', (e) => {
    state.isolateSelected = e.target.checked;
    applyStateToScene();
  });

  document.getElementById('select-piece').addEventListener('change', (e) => {
    selectPiece(e.target.value);
  });

  document.getElementById('btn-clear-selection').addEventListener('click', () => {
    state.isolateSelected = false;
    document.getElementById('chk-isolate').checked = false;
    state.showHex = true;
    state.showOct = true;
    state.showTet = true;
    state.showOcq = true;
    syncCheckboxes();
    applyStateToScene();
  });
}

export function syncCheckboxes() {
  document.getElementById('chk-hex').checked = state.showHex;
  document.getElementById('chk-oct').checked = state.showOct;
  document.getElementById('chk-tet').checked = state.showTet;
  document.getElementById('chk-ocq').checked = state.showOcq;
}
