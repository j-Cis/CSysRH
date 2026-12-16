// Linie przecięcia: miejsca, w których włączona płaszczyzna trafia na ściany widocznych brył.

import { PLANES } from '../data/planes.mjs';
import { allPieces, state } from '../state.mjs';
import { modelRoot } from './stage.mjs';

const EPS = 1e-6;

let lines;

export function buildPlaneCuts() {
  const mat = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.85 });
  lines = new THREE.LineSegments(new THREE.BufferGeometry(), mat);
  lines.renderOrder = 6;
  modelRoot.add(lines);
}

export function updatePlaneCuts() {
  const positions = [];
  const colors = [];

  PLANES.filter((_, i) => state.showPlanes[i]).forEach(({ color, dir }) => {
    const normal = new THREE.Vector3().fromArray(dir).normalize();
    const col = new THREE.Color(color).lerp(new THREE.Color(0xffffff), 0.15); // jaśniej niż płaszczyzna

    allPieces.filter((p) => p.holder.visible).forEach((piece) => {
      getTriangles(piece).forEach((triangle) => {
        const points = cutTriangle(triangle, normal);
        if (points.length !== 2) return;
        points.forEach((v) => {
          positions.push(v.x, v.y, v.z);
          colors.push(col.r, col.g, col.b);
        });
      });
    });
  });

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  lines.geometry.dispose();
  lines.geometry = geom;
  lines.visible = positions.length > 0;
}

/** Trójkąty ścian jednej bryły, razem z jej rozsunięciem. */
function getTriangles(piece) {
  const pos = piece.mesh.geometry.attributes.position;
  const triangles = [];
  for (let i = 0; i < pos.count; i += 3) {
    triangles.push([i, i + 1, i + 2].map((k) =>
      new THREE.Vector3().fromBufferAttribute(pos, k).addScaledVector(piece.unitCenter, state.explode)
    ));
  }
  return triangles;
}

/** Punkty, w których płaszczyzna przez (0,0,0) przecina brzeg trójkąta: 2 punkty to odcinek. */
function cutTriangle(triangle, normal) {
  const dist = triangle.map((v) => v.dot(normal));
  const points = triangle.filter((_, i) => Math.abs(dist[i]) < EPS); // wierzchołki na płaszczyźnie

  [[0, 1], [1, 2], [2, 0]].forEach(([a, b]) => {
    const crosses = Math.abs(dist[a]) >= EPS && Math.abs(dist[b]) >= EPS && dist[a] * dist[b] < 0;
    if (crosses) points.push(triangle[a].clone().lerp(triangle[b], dist[a] / (dist[a] - dist[b])));
  });
  return points;
}
