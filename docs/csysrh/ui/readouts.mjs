// Liczby na stronie zależne od λ: bok, pole, objętość, bilans.

import { state } from '../state.mjs';
import { renderInspectorDetails } from './inspector.mjs';

export function updateNumericReadouts() {
  const L = state.lambda;
  const L2 = L * L;
  const L3 = L2 * L;

  document.getElementById('label-lambda').textContent = `λ = ${L.toFixed(2)}`;
  document.getElementById('stat-half-l').textContent = (L / 2).toFixed(3);
  document.getElementById('stat-l2').textContent = L2.toFixed(3);
  document.getElementById('stat-l3').textContent = L3.toFixed(3);

  document.getElementById('header-total-vol').textContent = `V = ${L3.toFixed(4)}`;

  document.getElementById('bal-oct').textContent = `λ³/6 = ${(L3 / 6).toFixed(4)}`;
  document.getElementById('bal-tet').textContent = `λ³/3 = ${(L3 / 3).toFixed(4)}`;
  document.getElementById('bal-ocq').textContent = `λ³/2 = ${(L3 / 2).toFixed(4)}`;
  document.getElementById('bal-hex').textContent = `λ³ = ${L3.toFixed(4)}`;

  renderInspectorDetails();
}
