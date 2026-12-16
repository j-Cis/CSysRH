// Znaczniki bryły: kropka środka i strzałki normalnych.

export function createCenterMarker(colorHex) {
  const g = new THREE.SphereGeometry(0.022, 14, 14);
  const m = new THREE.MeshBasicMaterial({ color: colorHex, depthTest: false });
  const s = new THREE.Mesh(g, m);
  s.renderOrder = 10;
  return s;
}

export function createNormalsGroup(normalsMeta, colorHex) {
  const grp = new THREE.Group();
  normalsMeta.forEach(({ centroid, normal }) => {
    const arrow = new THREE.ArrowHelper(normal, centroid, 0.13, colorHex, 0.04, 0.025);
    grp.add(arrow);
  });
  return grp;
}
