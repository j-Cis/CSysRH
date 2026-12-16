// Wybór bryły.

import { applyStateToScene } from '../scene/apply-state.mjs';
import { state } from '../state.mjs';
import { renderInspectorDetails } from './inspector.mjs';

export function selectPiece(pieceId) {
  state.selectedId = pieceId;
  const sel = document.getElementById('select-piece');
  if (sel && sel.value !== pieceId && pieceId !== 'ALL') {
    sel.value = pieceId;
  }
  applyStateToScene();
  renderInspectorDetails();
}
