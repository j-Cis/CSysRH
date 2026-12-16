// Rysuje osie przez środki brył, ścian i krawędzi.
// Osie, które się nakładają, to jedna linia z odcinkami w kolorach wszystkich swoich brył.

import { state } from '../state.mjs';
import { findCenterAxes } from './center-axes.mjs';
import { findEdgeAxes } from './edge-axes.mjs';
import { findFaceAxes } from './face-axes.mjs';
import { modelRoot } from './stage.mjs';

export const AXIS_LEN = 1.05;  // w jednostkach λ (wystaje poza narożniki kostki)
const DASHES = 36;      // na ile odcinków dzieli się linia wielokolorowa

// Kolor linii mówi, do jakich brył należy oś
const COLORS = { hex: 0xe2e8f0, oct: 0xfbbf24, tet: 0x22d3ee, ocq: 0x818cf8 };

// Jeden wpis = te same linie = jeden przycisk. Osie trafiają tu według kierunku:
// pattern to proporcje x : y : z bez znaków, od najmniejszej do największej.
const AXIS_FAMILIES = [
  // ściany hex
  { show: 'showCubeAxes', pattern: [0, 0, 1], axes: [] },
  // środki tet, ściany oct i tet
  { show: 'showDiagonalAxes', pattern: [1, 1, 1], axes: [] },
  // środki ocq, krawędzie hex, oct, tet i ocq
  { show: 'showEdgeAxes', pattern: [0, 1, 1], axes: [] },
  // ściany tet i ocq
  { show: 'showSharedFaceAxes', pattern: [1, 2, 2], axes: [] },
  // ściany ocq na powierzchni sześcianu
  { show: 'showOuterFaceAxes', pattern: [0, 2, 3], axes: [] },
  // krawędzie tet i ocq: narożnik – środek ściany
  { show: 'showSharedEdgeAxes', pattern: [1, 1, 2], axes: [] }
];

let lines;

export function buildSolidAxes() {
  Object.entries(COLORS).forEach(([group, color]) => {
    [...findCenterAxes(group), ...findFaceAxes(group), ...findEdgeAxes(group)].forEach((axis) => {
      const family = AXIS_FAMILIES.find((f) => hasPattern(axis.point, f.pattern));
      family.axes.push({ ...axis, color });
    });
  });

  const mat = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.9, depthTest: false });
  lines = new THREE.LineSegments(new THREE.BufferGeometry(), mat);
  lines.renderOrder = 12;
  modelRoot.add(lines);
}

/**
 * Rysuje od nowa włączone osie, także po rozsunięciu brył.
 */
export function updateSolidAxes() {
  const positions = [];
  const colors = [];

  mergeVisibleAxes().forEach(({ dir, groupColors }) => {
    const len = AXIS_LEN * (1 + state.explode);
    const count = groupColors.length === 1 ? 1 : DASHES;

    for (let i = 0; i < count; i++) {
      const from = dir.clone().multiplyScalar(len * (2 * i / count - 1));
      const to = dir.clone().multiplyScalar(len * (2 * (i + 1) / count - 1));
      const col = new THREE.Color(groupColors[i % groupColors.length]);
      positions.push(from.x, from.y, from.z, to.x, to.y, to.z);
      colors.push(col.r, col.g, col.b, col.r, col.g, col.b);
    }
  });

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  lines.geometry.dispose();
  lines.geometry = geom;
  lines.visible = positions.length > 0;
}

/**
 * Zbiera włączone osie. Ta sama linia jest na liście raz, z kolorami wszystkich swoich brył.
 */
function mergeVisibleAxes() {
  const merged = [];

  AXIS_FAMILIES.filter((f) => state[f.show]).flatMap((f) => f.axes).forEach(({ point, unitCenter, color }) => {
    const dir = point.clone().addScaledVector(unitCenter, state.explode).normalize();
    const same = merged.find((m) => Math.abs(m.dir.dot(dir)) > 0.99999);

    if (!same) merged.push({ dir, groupColors: [color] });
    else if (!same.groupColors.includes(color)) same.groupColors.push(color);
  });
  return merged;
}

function hasPattern(point, pattern) {
  const sorted = point.toArray().map(Math.abs).sort((a, b) => a - b);
  const dir = new THREE.Vector3().fromArray(sorted).normalize();
  return dir.dot(new THREE.Vector3().fromArray(pattern).normalize()) > 0.99999;
}
