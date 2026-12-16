// Panel inspektora: lista brył i szczegóły wybranej bryły.

import { SYMBOLIC_DATA } from '../data/index.mjs';
import { allPieces, state } from '../state.mjs';

export function populateInspectorDropdown() {
  const sel = document.getElementById('select-piece');
  sel.innerHTML = '';

  const groupsMeta = [
    { key: 'hex', label: 'hex — Sześcian bazowy (1)' },
    { key: 'oct', label: 'oct — Ośmiościan wpisany (1)' },
    { key: 'tet', label: 'tet — Czworościany foremne (8)' },
    { key: 'res', label: 'res — Kliny krawędziowe (12)' }
  ];

  groupsMeta.forEach((gm) => {
    const optGroup = document.createElement('optgroup');
    optGroup.label = gm.label;

    allPieces.filter((p) => p.group === gm.key).forEach((p) => {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = `${p.id}  •  CENTER: [${p.symCenter.join(', ')}]`;
      optGroup.appendChild(opt);
    });

    sel.appendChild(optGroup);
  });
}

function formatSymCoord(val) {
  return typeof val === 'string' ? `"${val}"` : String(val);
}

export function renderInspectorDetails() {
  const L = state.lambda;
  const L2 = L * L;
  const L3 = L2 * L;

  const piece = allPieces.find((p) => p.id === state.selectedId) || allPieces[1];
  const meta = SYMBOLIC_DATA[piece.group];

  document.getElementById('insp-title').textContent = piece.id;
  document.getElementById('insp-color-dot').style.backgroundColor = meta.colorHex;
  document.getElementById('insp-fraction').textContent = meta.fractionLabel;
  document.getElementById('insp-desc').textContent = meta.description;

  const volNum = meta.volumeCoeff * L3;
  const areaNum = meta.totalAreaCoeff * L2;

  document.getElementById('insp-vol-sym').textContent = meta.volumeSym;
  document.getElementById('insp-vol-num').textContent = `= ${volNum.toFixed(6)}`;
  document.getElementById('insp-area-sym').textContent = meta.totalAreaSym;
  document.getElementById('insp-area-num').textContent = `= ${areaNum.toFixed(6)}`;

  // Wyznacznik skrętności det(v1-v0, v2-v0, v3-v0) z oryginalnej kolejności main.ts
  const detBox = document.getElementById('insp-det-box');
  const detValEl = document.getElementById('insp-det-val');
  if (piece.detUnit !== null) {
    detBox.classList.remove('hidden');
    const signStr = piece.detUnit > 0 ? '+λ³/4 (dodatnia RH)' : '-λ³/4 (odwrócona → skorygowana)';
    detValEl.textContent = signStr;
    detValEl.className = piece.detUnit > 0
      ? 'text-emerald-400 font-semibold'
      : 'text-amber-300 font-semibold';
  } else {
    detBox.classList.remove('hidden');
    detValEl.textContent = 'zorientowano na zewnątrz (CSysRH)';
    detValEl.className = 'text-sky-400 font-semibold';
  }

  // Formatowanie bloku terminala dokładnie w stylu main.ts + wartości liczbowe dla aktualnego λ
  const symVertsLines = piece.symVerts
    .map((v) => `    [ ${v.map(formatSymCoord).join(', ')} ]`)
    .join(',\n');

  const numVertsLines = piece.unitVerts
    .map((v) => `    [ ${(v[0] * L).toFixed(4)}, ${(v[1] * L).toFixed(4)}, ${(v[2] * L).toFixed(4)} ]`)
    .join(',\n');

  const symCenterStr = `[ ${piece.symCenter.map(formatSymCoord).join(', ')} ]`;
  const numCenterStr = `[ ${(piece.unitCenter.x * L).toFixed(4)}, ${(piece.unitCenter.y * L).toFixed(4)}, ${(piece.unitCenter.z * L).toFixed(4)} ]`;

  const areasSymStr = `[ ${meta.areasSym.map((a) => `"${a}"`).join(', ')} ]`;
  const areasNumArr = meta.areasSym.map((a) => {
    if (a === 'λ²') return L2.toFixed(4);
    if (a === 'λ²/4') return (L2 / 4).toFixed(4);
    return ((Math.sqrt(3) / 8) * L2).toFixed(4);
  });

  const terminalOutput =
`---------- ${piece.id} ----------
VOLUME:
${meta.volumeSym}   // = ${volNum.toFixed(6)} (dla λ = ${L.toFixed(2)})
AREAS:
${areasSymStr}
// liczbowo: [ ${areasNumArr.join(', ')} ]
VERTICES (symbolicznie):
[
${symVertsLines}
]
VERTICES (liczbowo dla λ = ${L.toFixed(2)}):
[
${numVertsLines}
]
CENTER:
${symCenterStr}
// liczbowo: ${numCenterStr}`;

  document.getElementById('insp-terminal').textContent = terminalOutput;
}
