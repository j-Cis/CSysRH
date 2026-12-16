// Mysz i dotyk na scenie 3D: wskazanie i kliknięcie bryły.

import { applyStateToScene } from '../scene/apply-state.mjs';
import { camera, pointer, raycaster } from '../scene/stage.mjs';
import { allPieces, pickableMeshes, state } from '../state.mjs';
import { selectPiece } from './select.mjs';

export function setupPointerInteractions(domElement) {
  let downPos = { x: 0, y: 0 };

  domElement.addEventListener('pointerdown', (e) => {
    downPos = { x: e.clientX, y: e.clientY };
  });

  domElement.addEventListener('pointermove', (e) => {
    const rect = domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);
    const visibleMeshes = pickableMeshes.filter((m) => {
      const piece = allPieces.find((p) => p.id === m.userData.pieceId);
      return piece && piece.holder.visible;
    });

    const hits = raycaster.intersectObjects(visibleMeshes, false);
    const badge = document.getElementById('hover-badge');

    if (hits.length > 0) {
      const hitId = hits[0].object.userData.pieceId;
      if (state.hoveredId !== hitId) {
        state.hoveredId = hitId;
        domElement.style.cursor = 'pointer';
        const p = allPieces.find((item) => item.id === hitId);
        badge.textContent = `${hitId} • CENTER: [${p.symCenter.join(', ')}]`;
        badge.classList.remove('hidden');
        applyStateToScene();
      }
    } else if (state.hoveredId !== null) {
      state.hoveredId = null;
      domElement.style.cursor = 'grab';
      badge.classList.add('hidden');
      applyStateToScene();
    }
  });

  domElement.addEventListener('pointerup', (e) => {
    const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
    if (dist > 5) return; // obrót kamerą, nie kliknięcie

    const rect = domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);
    const visibleMeshes = pickableMeshes.filter((m) => {
      const piece = allPieces.find((p) => p.id === m.userData.pieceId);
      return piece && piece.holder.visible;
    });

    const hits = raycaster.intersectObjects(visibleMeshes, false);
    if (hits.length > 0) {
      selectPiece(hits[0].object.userData.pieceId);
    }
  });
}
