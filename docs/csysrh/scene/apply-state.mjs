// Przenosi stan strony na scenę: λ, rozsunięcie, widoczność, przezroczystość.

import { allPieces, state } from '../state.mjs';
import { updateNumericReadouts } from '../ui/readouts.mjs';
import { updateAxisNames } from './axis-names.mjs';
import { updateHighlightMarkers } from './highlight.mjs';
import { updatePlanes } from './planes.mjs';
import { updateSolidAxes } from './solid-axes.mjs';
import { axesGroup, modelRoot } from './stage.mjs';

export function applyStateToScene() {
  // Skalowanie całego modelu o parametr λ (wierzchołki bazowe są w jednostkach λ, tj. ±0.5)
  modelRoot.scale.setScalar(state.lambda);
  axesGroup.scale.setScalar(state.lambda);

  // Położenie i obrót jak setCenter i setRotation w CubeParts: układ prawoskrętny,
  // najpierw oś X, potem Y, potem Z, osie stoją w miejscu (w Three.js to kolejność 'ZYX')
  const [ax, ay, az] = state.angles.map(THREE.MathUtils.degToRad);
  modelRoot.position.fromArray(state.center);
  modelRoot.rotation.set(ax, ay, az, 'ZYX');
  modelRoot.updateMatrix();

  axesGroup.visible = state.showAxes;

  updateSolidAxes();
  updateAxisNames();

  allPieces.forEach((p) => {
    // Widoczność grup
    let groupVis = true;
    if (p.group === 'hex') groupVis = state.showHex;
    if (p.group === 'oct') groupVis = state.showOct;
    if (p.group === 'tet') groupVis = state.showTet;
    if (p.group === 'ocq') groupVis = state.showOcq;

    p.holder.visible = groupVis;

    // Przesunięcie Explode promieniście wzdłuż wektora CENTER * współczynnik
    p.holder.position.copy(p.unitCenter).multiplyScalar(state.explode);

    // Pomocnicze znaczniki
    p.centerDot.visible = state.showCenters;
    p.normalsHelper.visible = state.showNormals;

    // Przezroczystość, izolacja i podświetlenie
    const isSelected = state.selectedId === p.id;
    const isHovered = state.hoveredId === p.id;

    if (p.group === 'hex') {
      p.mesh.material.wireframe = state.wireframe;
      p.mesh.material.opacity = isSelected ? 0.22 : 0.07;
      p.edges.material.opacity = isSelected ? 0.95 : 0.45;
    } else {
      p.mesh.material.wireframe = state.wireframe;

      let targetOpacity = state.opacity;
      if (state.isolateSelected && state.selectedId && state.selectedId !== 'ALL' && !isSelected) {
        targetOpacity = Math.min(state.opacity, 0.12);
      }
      p.mesh.material.opacity = targetOpacity;
      p.mesh.material.depthWrite = targetOpacity > 0.96;

      // Emisja dla wybranej / wskazanej kursorem bryły
      if (isSelected) {
        p.mesh.material.emissive.setHex(0x38bdf8);
        p.mesh.material.emissiveIntensity = 0.35;
        p.edges.material.opacity = 1.0;
      } else if (isHovered) {
        p.mesh.material.emissive.setHex(0xffffff);
        p.mesh.material.emissiveIntensity = 0.18;
        p.edges.material.opacity = 1.0;
      } else {
        p.mesh.material.emissive.setHex(0x000000);
        p.mesh.material.emissiveIntensity = 0.0;
        p.edges.material.opacity = (state.isolateSelected && state.selectedId !== 'ALL') ? 0.22 : 0.85;
      }
    }
  });

  updatePlanes(); // po ustawieniu, które bryły widać
  updateHighlightMarkers();
  updateNumericReadouts();
}
