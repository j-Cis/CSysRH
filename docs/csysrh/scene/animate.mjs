// Pętla animacji: rozsuwanie brył i rysowanie klatek.

import { state } from '../state.mjs';
import { updateCameraBar } from '../ui/camera-bar.mjs';
import { applyStateToScene } from './apply-state.mjs';
import { camera, renderer, scene } from './stage.mjs';

export function animate() {
  requestAnimationFrame(animate);

  if (state.animatingExplode) {
    const diff = state.explodeTarget - state.explode;
    if (Math.abs(diff) < 0.004) {
      state.explode = state.explodeTarget;
      state.animatingExplode = false;
    } else {
      state.explode += diff * 0.1;
    }

    const pct = Math.round(state.explode * 100);
    document.getElementById('slider-explode').value = String(pct);
    document.getElementById('label-explode').textContent = `${pct}%`;
    document.getElementById('explode-btn-label').textContent = pct > 20 ? 'Złóż' : 'Rozsuń';
    applyStateToScene();
  }

  updateCameraBar();
  renderer.render(scene, camera);
}
