// Geometria bryły: ściany z normalnymi na zewnątrz i wyznacznik skrętności.

/**
 * Oblicza wyznacznik det(v1 - v0, v2 - v0, v3 - v0) dla czworościanu w jednostkach λ³.
 * Informuje o oryginalnym znaku skrętności czwórki wierzchołków w main.ts.
 */
export function computeTetraDeterminant(verts) {
  const a = new THREE.Vector3().fromArray(verts[0]);
  const b = new THREE.Vector3().fromArray(verts[1]).sub(a);
  const c = new THREE.Vector3().fromArray(verts[2]).sub(a);
  const d = new THREE.Vector3().fromArray(verts[3]).sub(a);
  // (b × c) · d
  return new THREE.Vector3().crossVectors(b, c).dot(d);
}

/**
 * Buduje zorientowaną na zewnątrz BufferGeometry (w układzie prawoskrętnym CSysRH)
 * z listy ścian trójkątnych [i0, i1, i2], odwracając kolejność (i1 <-> i2),
 * gdy iloczyn mieszany ((v1-v0)×(v2-v0)) · (faceCenter - bodyCenter) < 0.
 * Obsługuje również kolory wierzchołków (np. dla wyróżnienia ścianek zewn./wewn. w `res`).
 */
export function buildOutwardGeometry(unitVerts, triIndices, unitCenter, faceColorFn) {
  const positions = [];
  const colors = [];
  const normalsMeta = []; // do rysowania strzałek wektorów normalnych
  const centerVec = new THREE.Vector3().fromArray(unitCenter);

  for (let f = 0; f < triIndices.length; f++) {
    let [i0, i1, i2] = triIndices[f];
    let v0 = new THREE.Vector3().fromArray(unitVerts[i0]);
    let v1 = new THREE.Vector3().fromArray(unitVerts[i1]);
    let v2 = new THREE.Vector3().fromArray(unitVerts[i2]);

    const e1 = new THREE.Vector3().subVectors(v1, v0);
    const e2 = new THREE.Vector3().subVectors(v2, v0);
    const normal = new THREE.Vector3().crossVectors(e1, e2);

    const faceCentroid = new THREE.Vector3()
      .add(v0).add(v1).add(v2)
      .multiplyScalar(1 / 3);

    const outwardDir = new THREE.Vector3().subVectors(faceCentroid, centerVec);

    // Weryfikacja CSysRH: normalna musi być skierowana na zewnątrz od CENTER
    if (normal.dot(outwardDir) < 0) {
      const tmp = v1;
      v1 = v2;
      v2 = tmp;
      normal.negate();
    }
    normal.normalize();

    positions.push(
      v0.x, v0.y, v0.z,
      v1.x, v1.y, v1.z,
      v2.x, v2.y, v2.z
    );

    const col = faceColorFn(f, normal, faceCentroid);
    for (let k = 0; k < 3; k++) {
      colors.push(col.r, col.g, col.b);
    }

    normalsMeta.push({
      centroid: faceCentroid,
      normal: normal
    });
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geom.computeVertexNormals();
  geom.userData.normalsMeta = normalsMeta;
  return geom;
}
