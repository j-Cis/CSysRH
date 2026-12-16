// Suwaki: rozsunięcie, λ, przezroczystość. Przycisk Rozsuń / Złóż.

import { applyStateToScene } from '../scene/apply-state.mjs';
import { state } from '../state.mjs';

export function setupSliders() {
  const sliderExplode = document.getElementById('slider-explode');
  const labelExplode = document.getElementById('label-explode');
  const btnAnimateExplode = document.getElementById('btn-animate-explode');
  const explodeBtnLabel = document.getElementById('explode-btn-label');

  sliderExplode.addEventListener('input', (e) => {
    state.animatingExplode = false;
    const pct = Number(e.target.value);
    state.explode = pct / 100;
    labelExplode.textContent = `${pct}%`;
    explodeBtnLabel.textContent = pct > 20 ? 'Złóż' : 'Rozsuń';
    applyStateToScene();
  });

  btnAnimateExplode.addEventListener('click', () => {
    state.explodeTarget = state.explode > 0.2 ? 0.0 : 1.25;
    state.animatingExplode = true;
  });

  document.getElementById('slider-lambda').addEventListener('input', (e) => {
    state.lambda = Number(e.target.value);
    applyStateToScene();
  });

  document.getElementById('slider-opacity').addEventListener('input', (e) => {
    const pct = Number(e.target.value);
    state.opacity = pct / 100;
    document.getElementById('label-opacity').textContent = `${pct}%`;
    applyStateToScene();
  });
}
