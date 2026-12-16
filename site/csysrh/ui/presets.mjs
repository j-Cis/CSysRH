// Szybkie presety widoku.

import { applyStateToScene } from '../scene/apply-state.mjs';
import { state } from '../state.mjs';
import { selectPiece } from './select.mjs';
import { syncCheckboxes } from './toggles.mjs';

export function setupPresets() {
  document.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = btn.dataset.preset;
      state.isolateSelected = false;
      document.getElementById('chk-isolate').checked = false;

      if (preset === 'full') {
        state.showHex = true; state.showOct = true; state.showTet = true; state.showOcq = true;
        state.explodeTarget = 0.0; state.animatingExplode = true;
      } else if (preset === 'stella') {
        state.showHex = true; state.showOct = true; state.showTet = true; state.showOcq = false;
        state.explodeTarget = 0.0; state.animatingExplode = true;
        selectPiece('tet[7]');
      } else if (preset === 'oct') {
        state.showHex = true; state.showOct = true; state.showTet = false; state.showOcq = false;
        state.explodeTarget = 0.0; state.animatingExplode = true;
        selectPiece('oct[0]');
      } else if (preset === 'ocq') {
        state.showHex = true; state.showOct = false; state.showTet = false; state.showOcq = true;
        state.explodeTarget = 0.25; state.animatingExplode = true;
        selectPiece('ocq[0]');
      } else if (preset === 'exploded') {
        state.showHex = true; state.showOct = true; state.showTet = true; state.showOcq = true;
        state.explodeTarget = 1.15; state.animatingExplode = true;
      }
      syncCheckboxes();
      applyStateToScene();
    });
  });
}
