// ============================================================================
    // 1. DOKŁADNE DANE SYMBOLICZNE I WSPÓŁRZĘDNE Z PROGRAMU main.ts
    // Współczynniki liczbowe są zapisane w jednostkach λ (np. "-λ/2" -> -0.5, "-3λ/8" -> -0.375),
    // dzięki czemu skalowanie przez dowolne λ jest dokładne co do bita.
    // ============================================================================

    const SYMBOLIC_DATA = {
      hex: {
        group: 'hex',
        title: 'Sześcian bazowy (hex)',
        description: 'Sześcian foremny o krawędzi λ wyśrodkowany w (0,0,0) w prawoskrętnym układzie współrzędnych CSysRH.',
        volumeSym: 'λ³',
        volumeCoeff: 1.0, // 1 * λ³
        fractionLabel: '24 / 24 λ³',
        totalAreaSym: '6·λ²',
        totalAreaCoeff: 6.0,
        areasSym: ['λ²', 'λ²', 'λ²', 'λ²', 'λ²', 'λ²'],
        colorHex: '#94a3b8',
        verticesSym: [
          [
            ['-λ/2', '-λ/2', '-λ/2'],
            ['-λ/2', '-λ/2', 'λ/2'],
            ['-λ/2', 'λ/2', '-λ/2'],
            ['-λ/2', 'λ/2', 'λ/2'],
            ['λ/2', '-λ/2', '-λ/2'],
            ['λ/2', '-λ/2', 'λ/2'],
            ['λ/2', 'λ/2', '-λ/2'],
            ['λ/2', 'λ/2', 'λ/2']
          ]
        ],
        verticesUnit: [
          [
            [-0.5, -0.5, -0.5],
            [-0.5, -0.5,  0.5],
            [-0.5,  0.5, -0.5],
            [-0.5,  0.5,  0.5],
            [ 0.5, -0.5, -0.5],
            [ 0.5, -0.5,  0.5],
            [ 0.5,  0.5, -0.5],
            [ 0.5,  0.5,  0.5]
          ]
        ],
        centersSym: [
          [0, 0, 0]
        ],
        centersUnit: [
          [0, 0, 0]
        ]
      },

      oct: {
        group: 'oct',
        title: 'Wpisany ośmiościan foremny (oct)',
        description: 'Ośmiościan foremny o 6 wierzchołkach w środkach ścian kostki (±λ/2 na osiach X, Y, Z). Stanowi 1/6 (4/24) objętości sześcianu.',
        volumeSym: 'λ³/6',
        volumeCoeff: 1 / 6,
        fractionLabel: '4 / 24 λ³',
        totalAreaSym: '√3·λ²',
        totalAreaCoeff: Math.sqrt(3),
        areasSym: [
          '√3·λ²/8', '√3·λ²/8',
          '√3·λ²/8', '√3·λ²/8',
          '√3·λ²/8', '√3·λ²/8',
          '√3·λ²/8', '√3·λ²/8'
        ],
        colorHex: '#fbbf24',
        verticesSym: [
          [
            ['-λ/2', 0, 0],
            [0, '-λ/2', 0],
            [0, 0, '-λ/2'],
            ['λ/2', 0, 0],
            [0, 'λ/2', 0],
            [0, 0, 'λ/2']
          ]
        ],
        verticesUnit: [
          [
            [-0.5, 0, 0],
            [0, -0.5, 0],
            [0, 0, -0.5],
            [0.5, 0, 0],
            [0, 0.5, 0],
            [0, 0, 0.5]
          ]
        ],
        centersSym: [
          [0, 0, 0]
        ],
        centersUnit: [
          [0, 0, 0]
        ]
      },

      tet: {
        group: 'tet',
        title: 'Czworościan foremny narożny (tet)',
        description: 'Jeden z 8 czworościanów foremnych doklejonych do ścian ośmiościanu (razem z oct tworzą gwiazdę ośmioramienną — stella octangula).',
        volumeSym: 'λ³/24',
        volumeCoeff: 1 / 24,
        fractionLabel: '1 / 24 λ³ (grupa: 8/24)',
        totalAreaSym: '√3·λ²/2',
        totalAreaCoeff: Math.sqrt(3) / 2,
        areasSym: ['√3·λ²/8', '√3·λ²/8', '√3·λ²/8', '√3·λ²/8'],
        colorHex: '#22d3ee',
        verticesSym: [
          [['-λ/2', 0, 0], [0, '-λ/2', 0], [0, 0, '-λ/2'], ['-λ/2', '-λ/2', '-λ/2']],
          [['-λ/2', 0, 0], [0, '-λ/2', 0], [0, 0, 'λ/2'],  ['-λ/2', '-λ/2', 'λ/2']],
          [['-λ/2', 0, 0], [0, 'λ/2', 0],  [0, 0, '-λ/2'], ['-λ/2', 'λ/2', '-λ/2']],
          [['-λ/2', 0, 0], [0, 'λ/2', 0],  [0, 0, 'λ/2'],  ['-λ/2', 'λ/2', 'λ/2']],
          [['λ/2', 0, 0],  [0, '-λ/2', 0], [0, 0, '-λ/2'], ['λ/2', '-λ/2', '-λ/2']],
          [['λ/2', 0, 0],  [0, '-λ/2', 0], [0, 0, 'λ/2'],  ['λ/2', '-λ/2', 'λ/2']],
          [['λ/2', 0, 0],  [0, 'λ/2', 0],  [0, 0, '-λ/2'], ['λ/2', 'λ/2', '-λ/2']],
          [['λ/2', 0, 0],  [0, 'λ/2', 0],  [0, 0, 'λ/2'],  ['λ/2', 'λ/2', 'λ/2']]
        ],
        verticesUnit: [
          [[-0.5, 0, 0], [0, -0.5, 0], [0, 0, -0.5], [-0.5, -0.5, -0.5]],
          [[-0.5, 0, 0], [0, -0.5, 0], [0, 0,  0.5], [-0.5, -0.5,  0.5]],
          [[-0.5, 0, 0], [0,  0.5, 0], [0, 0, -0.5], [-0.5,  0.5, -0.5]],
          [[-0.5, 0, 0], [0,  0.5, 0], [0, 0,  0.5], [-0.5,  0.5,  0.5]],
          [[ 0.5, 0, 0], [0, -0.5, 0], [0, 0, -0.5], [ 0.5, -0.5, -0.5]],
          [[ 0.5, 0, 0], [0, -0.5, 0], [0, 0,  0.5], [ 0.5, -0.5,  0.5]],
          [[ 0.5, 0, 0], [0,  0.5, 0], [0, 0, -0.5], [ 0.5,  0.5, -0.5]],
          [[ 0.5, 0, 0], [0,  0.5, 0], [0, 0,  0.5], [ 0.5,  0.5,  0.5]]
        ],
        centersSym: [
          ['-λ/4', '-λ/4', '-λ/4'],
          ['-λ/4', '-λ/4', 'λ/4'],
          ['-λ/4', 'λ/4', '-λ/4'],
          ['-λ/4', 'λ/4', 'λ/4'],
          ['λ/4', '-λ/4', '-λ/4'],
          ['λ/4', '-λ/4', 'λ/4'],
          ['λ/4', 'λ/4', '-λ/4'],
          ['λ/4', 'λ/4', 'λ/4']
        ],
        centersUnit: [
          [-0.25, -0.25, -0.25],
          [-0.25, -0.25,  0.25],
          [-0.25,  0.25, -0.25],
          [-0.25,  0.25,  0.25],
          [ 0.25, -0.25, -0.25],
          [ 0.25, -0.25,  0.25],
          [ 0.25,  0.25, -0.25],
          [ 0.25,  0.25,  0.25]
        ]
      },

      res: {
        group: 'res',
        title: 'Klin krawędziowy — ćwiartka ośmiościanu (res)',
        description: 'Jeden z 12 klinów krawędziowych dopełniających gwiazdę ośmioramienną do pełnego sześcianu. Posiada 2 ścianki zewnętrzne (λ²/4) na ścianach kostki i 2 wewnętrzne (√3·λ²/8).',
        volumeSym: 'λ³/24',
        volumeCoeff: 1 / 24,
        fractionLabel: '1 / 24 λ³ (grupa: 12/24)',
        totalAreaSym: '(2 + √3)/4 · λ²',
        totalAreaCoeff: 0.5 + Math.sqrt(3) / 4,
        areasSym: ['λ²/4', 'λ²/4', '√3·λ²/8', '√3·λ²/8'],
        colorHex: '#818cf8',
        verticesSym: [
          [['-λ/2', '-λ/2', '-λ/2'], ['λ/2', '-λ/2', '-λ/2'],  [0, '-λ/2', 0], [0, 0, '-λ/2']],
          [['-λ/2', '-λ/2', '-λ/2'], ['-λ/2', 'λ/2', '-λ/2'],  ['-λ/2', 0, 0], [0, 0, '-λ/2']],
          [['-λ/2', '-λ/2', '-λ/2'], ['-λ/2', '-λ/2', 'λ/2'],  ['-λ/2', 0, 0], [0, '-λ/2', 0]],
          [['-λ/2', '-λ/2', 'λ/2'],  ['λ/2', '-λ/2', 'λ/2'],   [0, '-λ/2', 0], [0, 0, 'λ/2']],
          [['-λ/2', '-λ/2', 'λ/2'],  ['-λ/2', 'λ/2', 'λ/2'],   ['-λ/2', 0, 0], [0, 0, 'λ/2']],
          [['-λ/2', 'λ/2', '-λ/2'],  ['-λ/2', 'λ/2', 'λ/2'],   ['-λ/2', 0, 0], [0, 'λ/2', 0]],
          [['-λ/2', 'λ/2', '-λ/2'],  ['λ/2', 'λ/2', '-λ/2'],   [0, 'λ/2', 0],  [0, 0, '-λ/2']],
          [['λ/2', '-λ/2', '-λ/2'],  ['λ/2', 'λ/2', '-λ/2'],   ['λ/2', 0, 0],  [0, 0, '-λ/2']],
          [['λ/2', '-λ/2', '-λ/2'],  ['λ/2', '-λ/2', 'λ/2'],   ['λ/2', 0, 0],  [0, '-λ/2', 0]],
          [['-λ/2', 'λ/2', 'λ/2'],   ['λ/2', 'λ/2', 'λ/2'],    [0, 'λ/2', 0],  [0, 0, 'λ/2']],
          [['λ/2', '-λ/2', 'λ/2'],   ['λ/2', 'λ/2', 'λ/2'],    ['λ/2', 0, 0],  [0, 0, 'λ/2']],
          [['λ/2', 'λ/2', '-λ/2'],   ['λ/2', 'λ/2', 'λ/2'],    ['λ/2', 0, 0],  [0, 'λ/2', 0]]
        ],
        verticesUnit: [
          [[-0.5, -0.5, -0.5], [ 0.5, -0.5, -0.5], [ 0.0, -0.5,  0.0], [ 0.0,  0.0, -0.5]],
          [[-0.5, -0.5, -0.5], [-0.5,  0.5, -0.5], [-0.5,  0.0,  0.0], [ 0.0,  0.0, -0.5]],
          [[-0.5, -0.5, -0.5], [-0.5, -0.5,  0.5], [-0.5,  0.0,  0.0], [ 0.0, -0.5,  0.0]],
          [[-0.5, -0.5,  0.5], [ 0.5, -0.5,  0.5], [ 0.0, -0.5,  0.0], [ 0.0,  0.0,  0.5]],
          [[-0.5, -0.5,  0.5], [-0.5,  0.5,  0.5], [-0.5,  0.0,  0.0], [ 0.0,  0.0,  0.5]],
          [[-0.5,  0.5, -0.5], [-0.5,  0.5,  0.5], [-0.5,  0.0,  0.0], [ 0.0,  0.5,  0.0]],
          [[-0.5,  0.5, -0.5], [ 0.5,  0.5, -0.5], [ 0.0,  0.5,  0.0], [ 0.0,  0.0, -0.5]],
          [[ 0.5, -0.5, -0.5], [ 0.5,  0.5, -0.5], [ 0.5,  0.0,  0.0], [ 0.0,  0.0, -0.5]],
          [[ 0.5, -0.5, -0.5], [ 0.5, -0.5,  0.5], [ 0.5,  0.0,  0.0], [ 0.0, -0.5,  0.0]],
          [[-0.5,  0.5,  0.5], [ 0.5,  0.5,  0.5], [ 0.0,  0.5,  0.0], [ 0.0,  0.0,  0.5]],
          [[ 0.5, -0.5,  0.5], [ 0.5,  0.5,  0.5], [ 0.5,  0.0,  0.0], [ 0.0,  0.0,  0.5]],
          [[ 0.5,  0.5, -0.5], [ 0.5,  0.5,  0.5], [ 0.5,  0.0,  0.0], [ 0.0,  0.5,  0.0]]
        ],
        centersSym: [
          [0, '-3λ/8', '-3λ/8'],
          ['-3λ/8', 0, '-3λ/8'],
          ['-3λ/8', '-3λ/8', 0],
          [0, '-3λ/8', '3λ/8'],
          ['-3λ/8', 0, '3λ/8'],
          ['-3λ/8', '3λ/8', 0],
          [0, '3λ/8', '-3λ/8'],
          ['3λ/8', 0, '-3λ/8'],
          ['3λ/8', '-3λ/8', 0],
          [0, '3λ/8', '3λ/8'],
          ['3λ/8', 0, '3λ/8'],
          ['3λ/8', '3λ/8', 0]
        ],
        centersUnit: [
          [ 0.0,   -0.375, -0.375],
          [-0.375,  0.0,   -0.375],
          [-0.375, -0.375,  0.0  ],
          [ 0.0,   -0.375,  0.375],
          [-0.375,  0.0,    0.375],
          [-0.375,  0.375,  0.0  ],
          [ 0.0,    0.375, -0.375],
          [ 0.375,  0.0,   -0.375],
          [ 0.375, -0.375,  0.0  ],
          [ 0.0,    0.375,  0.375],
          [ 0.375,  0.0,    0.375],
          [ 0.375,  0.375,  0.0  ]
        ]
      }
    };

    // ============================================================================
    // 2. FUNKCJE GEOMETRYCZNE CSysRH (orientacja prawoskrętna i normalne na zewnątrz)
    // ============================================================================

    /**
     * Oblicza wyznacznik det(v1 - v0, v2 - v0, v3 - v0) dla czworościanu w jednostkach λ³.
     * Informuje o oryginalnym znaku skrętności czwórki wierzchołków w main.ts.
     */
    function computeTetraDeterminant(verts) {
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
    function buildOutwardGeometry(unitVerts, triIndices, unitCenter, faceColorFn) {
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

    /**
     * Tworzy teksturę ze świecącym punktem dla środków ciężkości CENTERS oraz etykiet osi.
     */
    function createTextSprite(text, color = '#38bdf8', bgColor = 'rgba(15,23,42,0.85)') {
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 96;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = bgColor;
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      const r = 18;
      ctx.beginPath();
      ctx.moveTo(16 + r, 14);
      ctx.lineTo(240 - r, 14);
      ctx.quadraticCurveTo(240, 14, 240, 14 + r);
      ctx.lineTo(240, 82 - r);
      ctx.quadraticCurveTo(240, 82, 240 - r, 82);
      ctx.lineTo(16 + r, 82);
      ctx.quadraticCurveTo(16, 82, 16, 82 - r);
      ctx.lineTo(16, 14 + r);
      ctx.quadraticCurveTo(16, 14, 16 + r, 14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.font = 'bold 34px "JetBrains Mono", monospace';
      ctx.fillStyle = color;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, 128, 49);

      const texture = new THREE.CanvasTexture(canvas);
      const mat = new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false });
      const sprite = new THREE.Sprite(mat);
      sprite.scale.set(0.42, 0.16, 1);
      return sprite;
    }

    // ============================================================================
    // 3. INICJALIZACJA SCENY THREE.JS + ORBITCONTROLS
    // ============================================================================

    let scene, camera, renderer, controls, raycaster, pointer;
    let modelRoot;       // skalowany przez aktualne λ
    let axesGroup;       // osie CSysRH + znaczniki ±λ/2
    let highlightGroup;  // podświetlenie wybranych wierzchołków i środka ciężkości

    // Wszystkie interaktywne bryły: lista obiektów metadanych
    const allPieces = [];
    const pickableMeshes = [];

    // Stan aplikacji
    const state = {
      lambda: 2.0,
      explode: 0.0, // 0.0 .. 2.5
      opacity: 0.88,
      showHex: true,
      showOct: true,
      showTet: true,
      showRes: true,
      showAxes: true,
      showCenters: true,
      showNormals: false,
      wireframe: false,
      isolateSelected: false,
      selectedId: 'oct[0]',
      hoveredId: null,
      animatingExplode: false,
      explodeTarget: 0.0
    };

    function initScene() {
      const container = document.getElementById('canvas-container');
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;

      scene = new THREE.Scene();
      scene.background = new THREE.Color(0x070b12);

      // Prawoskrętny układ współrzędnych Three.js (CSysRH: +X w prawo, +Y w górę, +Z do obserwatora)
      camera = new THREE.PerspectiveCamera(42, w / h, 0.05, 200);
      camera.position.set(4.2, 3.3, 5.2);

      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      container.appendChild(renderer.domElement);

      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.07;
      controls.minDistance = 1.0;
      controls.maxDistance = 40.0;

      // Oświetlenie studyjne CAD wydobywające orientację ścian
      const ambient = new THREE.AmbientLight(0xdbeafe, 0.52);
      scene.add(ambient);

      const dir1 = new THREE.DirectionalLight(0xffffff, 0.85);
      dir1.position.set(6, 9, 7);
      scene.add(dir1);

      const dir2 = new THREE.DirectionalLight(0x93c5fd, 0.42);
      dir2.position.set(-7, -5, -6);
      scene.add(dir2);

      const dir3 = new THREE.DirectionalLight(0xfde68a, 0.25);
      dir3.position.set(2, -8, 5);
      scene.add(dir3);

      // Subtelna siatka robocza pod modelem
      const grid = new THREE.GridHelper(16, 32, 0x1e293b, 0x0f172a);
      grid.position.y = -2.6;
      scene.add(grid);

      modelRoot = new THREE.Group();
      scene.add(modelRoot);

      axesGroup = new THREE.Group();
      modelRoot.add(axesGroup);

      highlightGroup = new THREE.Group();
      modelRoot.add(highlightGroup);

      raycaster = new THREE.Raycaster();
      pointer = new THREE.Vector2();

      buildCSysRHAxes();
      buildAllPiecesFromMainTS();
      populateInspectorDropdown();

      applyStateToScene();
      selectPiece('oct[0]');

      // Zdarzenia okna i myszy / dotyku
      window.addEventListener('resize', onWindowResize);
      setupPointerInteractions(renderer.domElement);
      setupUIControls();
    }

    // ============================================================================
    // 4. BUDOWA OSI UKŁADU PRAWOSKRĘTNEGO CSysRH (+X, +Y, +Z ze znacznikami ±λ/2)
    // ============================================================================

    function buildCSysRHAxes() {
      const axisLen = 0.92; // w jednostkach λ (czyli wystaje poza ±0.5λ)
      const axesDef = [
        { dir: new THREE.Vector3(1, 0, 0), color: 0xf87171, hex: '#f87171', name: '+X', posHalf: [0.5, 0, 0], negHalf: [-0.5, 0, 0] },
        { dir: new THREE.Vector3(0, 1, 0), color: 0x4ade80, hex: '#4ade80', name: '+Y', posHalf: [0, 0.5, 0], negHalf: [0, -0.5, 0] },
        { dir: new THREE.Vector3(0, 0, 1), color: 0x38bdf8, hex: '#38bdf8', name: '+Z', posHalf: [0, 0, 0.5], negHalf: [0, 0, -0.5] }
      ];

      axesDef.forEach((ax) => {
        // Linia od -axisLen do +axisLen
        const lineGeom = new THREE.BufferGeometry().setFromPoints([
          ax.dir.clone().multiplyScalar(-axisLen),
          ax.dir.clone().multiplyScalar(axisLen)
        ]);
        const lineMat = new THREE.LineBasicMaterial({ color: ax.color, transparent: true, opacity: 0.65 });
        axesGroup.add(new THREE.Line(lineGeom, lineMat));

        // Grot strzałki na dodatnim końcu
        const arrow = new THREE.ArrowHelper(ax.dir, ax.dir.clone().multiplyScalar(axisLen - 0.16), 0.18, ax.color, 0.1, 0.05);
        axesGroup.add(arrow);

        // Etykieta osi (+X, +Y, +Z)
        const lbl = createTextSprite(ax.name, ax.hex);
        lbl.position.copy(ax.dir.clone().multiplyScalar(axisLen + 0.12));
        lbl.scale.set(0.28, 0.11, 1);
        axesGroup.add(lbl);

        // Znaczniki ±λ/2 na osiach (odpowiadające wierzchołkom ośmiościanu i ścianom kostki)
        const tickGeom = new THREE.SphereGeometry(0.016, 12, 12);
        const tickMat = new THREE.MeshBasicMaterial({ color: ax.color });

        const pPos = new THREE.Mesh(tickGeom, tickMat);
        pPos.position.fromArray(ax.posHalf);
        axesGroup.add(pPos);

        const pNeg = new THREE.Mesh(tickGeom, tickMat);
        pNeg.position.fromArray(ax.negHalf);
        axesGroup.add(pNeg);
      });

      // Etykiety +λ/2 oraz -λ/2 na osi X dla czytelnego odniesienia skali
      const plusHalf = createTextSprite('+λ/2', '#fca5a5');
      plusHalf.position.set(0.5, 0.09, 0);
      plusHalf.scale.set(0.25, 0.095, 1);
      axesGroup.add(plusHalf);

      const minusHalf = createTextSprite('-λ/2', '#fca5a5');
      minusHalf.position.set(-0.5, 0.09, 0);
      minusHalf.scale.set(0.25, 0.095, 1);
      axesGroup.add(minusHalf);
    }

    // ============================================================================
    // 5. BUDOWA BRYŁ hex[0], oct[0], tet[0..7], res[0..11] Z WERYFIKACJĄ NORMALNYCH
    // ============================================================================

    function buildAllPiecesFromMainTS() {
      // --- A. hex[0] (obrys i półprzezroczysta kostka bazowa) ---
      {
        const vUnit = SYMBOLIC_DATA.hex.verticesUnit[0];
        // 6 ścian kwadratowych podzielonych na 12 trójkątów (indeksy wg kolejności z main.ts):
        // 0:(-,-,-), 1:(-,-,+), 2:(-,+,-), 3:(-,+,+), 4:(+,-,-), 5:(+,-,+), 6:(+,+,-), 7:(+,+,+)
        const hexTris = [
          [0, 1, 3], [0, 3, 2], // X = -λ/2
          [4, 6, 7], [4, 7, 5], // X = +λ/2
          [0, 4, 5], [0, 5, 1], // Y = -λ/2
          [2, 3, 7], [2, 7, 6], // Y = +λ/2
          [0, 2, 6], [0, 6, 4], // Z = -λ/2
          [1, 5, 7], [1, 7, 3]  // Z = +λ/2
        ];
        const cHex = new THREE.Color(0x94a3b8);
        const geom = buildOutwardGeometry(vUnit, hexTris, [0, 0, 0], () => cHex);

        const mat = new THREE.MeshPhysicalMaterial({
          vertexColors: true,
          transparent: true,
          opacity: 0.08,
          roughness: 0.25,
          metalness: 0.05,
          depthWrite: false,
          side: THREE.FrontSide
        });

        const mesh = new THREE.Mesh(geom, mat);
        const edges = new THREE.LineSegments(
          new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)),
          new THREE.LineBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.55 })
        );

        const holder = new THREE.Group();
        holder.add(mesh);
        holder.add(edges);

        const centerDot = createCenterMarker(0xe2e8f0);
        holder.add(centerDot);

        const normalsHelper = createNormalsGroup(geom.userData.normalsMeta, 0x94a3b8);
        holder.add(normalsHelper);

        modelRoot.add(holder);

        const pieceObj = {
          id: 'hex[0]',
          group: 'hex',
          index: 0,
          holder,
          mesh,
          edges,
          centerDot,
          normalsHelper,
          unitCenter: new THREE.Vector3(0, 0, 0),
          unitVerts: vUnit,
          symVerts: SYMBOLIC_DATA.hex.verticesSym[0],
          symCenter: SYMBOLIC_DATA.hex.centersSym[0],
          detUnit: null
        };
        mesh.userData.pieceId = pieceObj.id;
        allPieces.push(pieceObj);
      }

      // --- B. oct[0] (wpisany ośmiościan foremny) ---
      {
        const vUnit = SYMBOLIC_DATA.oct.verticesUnit[0];
        // Indeksy wierzchołków w main.ts:
        // 0:[-λ/2,0,0], 1:[0,-λ/2,0], 2:[0,0,-λ/2], 3:[λ/2,0,0], 4:[0,λ/2,0], 5:[0,0,λ/2]
        const octTris = [
          [0, 1, 2], [0, 1, 5], [0, 4, 2], [0, 4, 5],
          [3, 1, 2], [3, 1, 5], [3, 4, 2], [3, 4, 5]
        ];
        const cOct = new THREE.Color(0xfbbf24);
        const geom = buildOutwardGeometry(vUnit, octTris, [0, 0, 0], () => cOct);

        const pieceObj = createSolidPiece({
          id: 'oct[0]',
          group: 'oct',
          index: 0,
          geom,
          edgeColor: 0xfef08a,
          centerColor: 0xfbbf24,
          unitCenter: [0, 0, 0],
          unitVerts: vUnit,
          symVerts: SYMBOLIC_DATA.oct.verticesSym[0],
          symCenter: SYMBOLIC_DATA.oct.centersSym[0],
          detUnit: null
        });
        allPieces.push(pieceObj);
        pickableMeshes.push(pieceObj.mesh);
      }

      // --- C. tet[0..7] (8 czworościanów foremnych) ---
      const tetraFaceCombos = [
        [0, 1, 2],
        [0, 1, 3],
        [0, 2, 3],
        [1, 2, 3]
      ];

      for (let i = 0; i < 8; i++) {
        const vUnit = SYMBOLIC_DATA.tet.verticesUnit[i];
        const cUnit = SYMBOLIC_DATA.tet.centersUnit[i];
        const det = computeTetraDeterminant(vUnit);

        const cTet = new THREE.Color(0x22d3ee);
        const geom = buildOutwardGeometry(vUnit, tetraFaceCombos, cUnit, () => cTet);

        const pieceObj = createSolidPiece({
          id: `tet[${i}]`,
          group: 'tet',
          index: i,
          geom,
          edgeColor: 0xa5f3fc,
          centerColor: 0x22d3ee,
          unitCenter: cUnit,
          unitVerts: vUnit,
          symVerts: SYMBOLIC_DATA.tet.verticesSym[i],
          symCenter: SYMBOLIC_DATA.tet.centersSym[i],
          detUnit: det
        });
        allPieces.push(pieceObj);
        pickableMeshes.push(pieceObj.mesh);
      }

      // --- D. res[0..11] (12 klinów krawędziowych z rozróżnieniem ścianek zewn. λ²/4 i wewn. √3·λ²/8) ---
      const cResOuter = new THREE.Color(0x6366f1); // zewnętrzne ścianki λ²/4 na powierzchni kostki
      const cResInner = new THREE.Color(0xc084fc); // wewnętrzne ścianki √3·λ²/8 stykające się z tet

      for (let i = 0; i < 12; i++) {
        const vUnit = SYMBOLIC_DATA.res.verticesUnit[i];
        const cUnit = SYMBOLIC_DATA.res.centersUnit[i];
        const det = computeTetraDeterminant(vUnit);

        // Ścianka zewnętrzna leży na jednej ze ścian sześcianu (normalna równoległa do osi X, Y lub Z)
        const geom = buildOutwardGeometry(vUnit, tetraFaceCombos, cUnit, (_fIdx, normal) => {
          const maxComp = Math.max(Math.abs(normal.x), Math.abs(normal.y), Math.abs(normal.z));
          const isAxisAlignedOuterFace = maxComp > 0.98;
          return isAxisAlignedOuterFace ? cResOuter : cResInner;
        });

        const pieceObj = createSolidPiece({
          id: `res[${i}]`,
          group: 'res',
          index: i,
          geom,
          edgeColor: 0xc7d2fe,
          centerColor: 0xa855f7,
          unitCenter: cUnit,
          unitVerts: vUnit,
          symVerts: SYMBOLIC_DATA.res.verticesSym[i],
          symCenter: SYMBOLIC_DATA.res.centersSym[i],
          detUnit: det
        });
        allPieces.push(pieceObj);
        pickableMeshes.push(pieceObj.mesh);
      }
    }

    /**
     * Pomocniczy konstruktor pojedynczej bryły (oct / tet / res) z krawędziami, punktem CENTER i wektorami normalnymi.
     */
    function createSolidPiece({ id, group, index, geom, edgeColor, centerColor, unitCenter, unitVerts, symVerts, symCenter, detUnit }) {
      const mat = new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.34,
        metalness: 0.12,
        transparent: true,
        opacity: state.opacity,
        side: THREE.FrontSide,
        polygonOffset: true,
        polygonOffsetFactor: 1,
        polygonOffsetUnits: 1
      });

      const mesh = new THREE.Mesh(geom, mat);
      mesh.userData.pieceId = id;

      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(geom, 1),
        new THREE.LineBasicMaterial({ color: edgeColor, transparent: true, opacity: 0.85 })
      );

      const centerDot = createCenterMarker(centerColor);
      centerDot.position.fromArray(unitCenter);

      const normalsHelper = createNormalsGroup(geom.userData.normalsMeta, 0x34d399);

      const holder = new THREE.Group();
      holder.add(mesh);
      holder.add(edges);
      holder.add(centerDot);
      holder.add(normalsHelper);

      modelRoot.add(holder);

      return {
        id,
        group,
        index,
        holder,
        mesh,
        edges,
        centerDot,
        normalsHelper,
        unitCenter: new THREE.Vector3().fromArray(unitCenter),
        unitVerts,
        symVerts,
        symCenter,
        detUnit
      };
    }

    function createCenterMarker(colorHex) {
      const g = new THREE.SphereGeometry(0.022, 14, 14);
      const m = new THREE.MeshBasicMaterial({ color: colorHex, depthTest: false });
      const s = new THREE.Mesh(g, m);
      s.renderOrder = 10;
      return s;
    }

    function createNormalsGroup(normalsMeta, colorHex) {
      const grp = new THREE.Group();
      normalsMeta.forEach(({ centroid, normal }) => {
        const arrow = new THREE.ArrowHelper(normal, centroid, 0.13, colorHex, 0.04, 0.025);
        grp.add(arrow);
      });
      return grp;
    }

    // ============================================================================
    // 6. AKTUALIZACJA STANU 3D (λ, EXPLODE, WIDOCZNOŚĆ, PODŚWIETLENIE)
    // ============================================================================

    function applyStateToScene() {
      // Skalowanie całego modelu o parametr λ (wierzchołki bazowe są w jednostkach λ, tj. ±0.5)
      modelRoot.scale.setScalar(state.lambda);

      axesGroup.visible = state.showAxes;

      allPieces.forEach((p) => {
        // Widoczność grup
        let groupVis = true;
        if (p.group === 'hex') groupVis = state.showHex;
        if (p.group === 'oct') groupVis = state.showOct;
        if (p.group === 'tet') groupVis = state.showTet;
        if (p.group === 'res') groupVis = state.showRes;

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

      updateHighlightMarkers();
      updateNumericReadouts();
    }

    /**
     * Rysuje wyraźne kule wierzchołków, środek ciężkości oraz wektor promieniowy dla wybranej bryły.
     */
    function updateHighlightMarkers() {
      while (highlightGroup.children.length > 0) {
        const child = highlightGroup.children.pop();
        if (child.geometry) child.geometry.dispose();
        if (child.material) child.material.dispose();
      }

      if (!state.selectedId || state.selectedId === 'ALL') return;
      const piece = allPieces.find((p) => p.id === state.selectedId);
      if (!piece || !piece.holder.visible) return;

      const offset = piece.unitCenter.clone().multiplyScalar(state.explode);

      // Świecące punkty na wierzchołkach wybranej bryły
      const vGeom = new THREE.SphereGeometry(0.032, 16, 16);
      const vMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, depthTest: false });

      piece.unitVerts.forEach((v) => {
        const marker = new THREE.Mesh(vGeom, vMat);
        marker.position.set(v[0] + offset.x, v[1] + offset.y, v[2] + offset.z);
        marker.renderOrder = 15;
        highlightGroup.add(marker);
      });

      // Złocisty pierścień / punkt w środku ciężkości wybranej bryły
      const cGeom = new THREE.SphereGeometry(0.04, 16, 16);
      const cMat = new THREE.MeshBasicMaterial({ color: 0xfacc15, depthTest: false });
      const cMesh = new THREE.Mesh(cGeom, cMat);
      cMesh.position.copy(piece.unitCenter).add(offset);
      cMesh.renderOrder = 16;
      highlightGroup.add(cMesh);

      // Linia od (0,0,0) do aktualnego położenia środka ciężkości
      if (piece.unitCenter.lengthSq() > 1e-6) {
        const lineG = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(0, 0, 0),
          piece.unitCenter.clone().add(offset)
        ]);
        const lineM = new THREE.LineDashedMaterial({
          color: 0xfacc15,
          dashSize: 0.05,
          gapSize: 0.03,
          depthTest: false
        });
        const line = new THREE.Line(lineG, lineM);
        line.computeLineDistances();
        line.renderOrder = 14;
        highlightGroup.add(line);
      }
    }

    // ============================================================================
    // 7. INSPEKTOR TERMINALA main.ts ORAZ WYLICZENIA SYMBOLICZNE I LICZBOWE
    // ============================================================================

    function populateInspectorDropdown() {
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

    function selectPiece(pieceId) {
      state.selectedId = pieceId;
      const sel = document.getElementById('select-piece');
      if (sel && sel.value !== pieceId && pieceId !== 'ALL') {
        sel.value = pieceId;
      }
      applyStateToScene();
      renderInspectorDetails();
    }

    function formatSymCoord(val) {
      return typeof val === 'string' ? `"${val}"` : String(val);
    }

    function renderInspectorDetails() {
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

    function updateNumericReadouts() {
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
      document.getElementById('bal-res').textContent = `λ³/2 = ${(L3 / 2).toFixed(4)}`;
      document.getElementById('bal-hex').textContent = `λ³ = ${L3.toFixed(4)}`;

      renderInspectorDetails();
    }

    // ============================================================================
    // 8. OBSŁUGA RAYCASTERA (KLIKNIĘCIE I HOVER NA SCENIE 3D) ORAZ KONTROLEK UI
    // ============================================================================

    function setupPointerInteractions(domElement) {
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

    function setupUIControls() {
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

      // Przełączniki grup
      const bindCheck = (id, prop) => {
        document.getElementById(id).addEventListener('change', (e) => {
          state[prop] = e.target.checked;
          applyStateToScene();
        });
      };

      bindCheck('chk-hex', 'showHex');
      bindCheck('chk-oct', 'showOct');
      bindCheck('chk-tet', 'showTet');
      bindCheck('chk-res', 'showRes');
      bindCheck('chk-axes', 'showAxes');
      bindCheck('chk-centers', 'showCenters');
      bindCheck('chk-normals', 'showNormals');
      bindCheck('chk-wireframe', 'showWireframe');

      document.getElementById('chk-wireframe').addEventListener('change', (e) => {
        state.wireframe = e.target.checked;
        applyStateToScene();
      });

      document.getElementById('chk-isolate').addEventListener('change', (e) => {
        state.isolateSelected = e.target.checked;
        applyStateToScene();
      });

      document.getElementById('select-piece').addEventListener('change', (e) => {
        selectPiece(e.target.value);
      });

      document.getElementById('btn-clear-selection').addEventListener('click', () => {
        state.isolateSelected = false;
        document.getElementById('chk-isolate').checked = false;
        state.showHex = true;
        state.showOct = true;
        state.showTet = true;
        state.showRes = true;
        syncCheckboxes();
        applyStateToScene();
      });

      // Szybkie presety widoku
      document.querySelectorAll('.preset-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const preset = btn.dataset.preset;
          state.isolateSelected = false;
          document.getElementById('chk-isolate').checked = false;

          if (preset === 'full') {
            state.showHex = true; state.showOct = true; state.showTet = true; state.showRes = true;
            state.explodeTarget = 0.0; state.animatingExplode = true;
          } else if (preset === 'stella') {
            state.showHex = true; state.showOct = true; state.showTet = true; state.showRes = false;
            state.explodeTarget = 0.0; state.animatingExplode = true;
            selectPiece('tet[7]');
          } else if (preset === 'oct') {
            state.showHex = true; state.showOct = true; state.showTet = false; state.showRes = false;
            state.explodeTarget = 0.0; state.animatingExplode = true;
            selectPiece('oct[0]');
          } else if (preset === 'res') {
            state.showHex = true; state.showOct = false; state.showTet = false; state.showRes = true;
            state.explodeTarget = 0.25; state.animatingExplode = true;
            selectPiece('res[0]');
          } else if (preset === 'exploded') {
            state.showHex = true; state.showOct = true; state.showTet = true; state.showRes = true;
            state.explodeTarget = 1.15; state.animatingExplode = true;
          }
          syncCheckboxes();
          applyStateToScene();
        });
      });

      // Reset kamery
      document.getElementById('btn-reset-cam').addEventListener('click', () => {
        camera.position.set(4.2, 3.3, 5.2);
        controls.target.set(0, 0, 0);
        controls.update();
      });

      // Kopiowanie zawartości terminala main.ts (z użyciem kompatybilnego z iframe execCommand)
      const btnCopy = document.getElementById('btn-copy-json');
      btnCopy.addEventListener('click', () => {
        const text = document.getElementById('insp-terminal').textContent;
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand('copy');
          btnCopy.textContent = 'Skopiowano!';
          setTimeout(() => { btnCopy.textContent = 'Kopiuj'; }, 1500);
        } catch (_err) {
          btnCopy.textContent = 'Błąd';
        }
        document.body.removeChild(ta);
      });

      // Mobilne przełączanie bocznych szuflad
      const leftPanel = document.getElementById('panel-left');
      const rightPanel = document.getElementById('panel-right');

      document.getElementById('btn-toggle-left').addEventListener('click', () => {
        leftPanel.classList.toggle('-translate-x-full');
        rightPanel.classList.add('translate-x-full');
      });

      document.getElementById('btn-toggle-right').addEventListener('click', () => {
        rightPanel.classList.toggle('translate-x-full');
        leftPanel.classList.add('-translate-x-full');
      });
    }

    function syncCheckboxes() {
      document.getElementById('chk-hex').checked = state.showHex;
      document.getElementById('chk-oct').checked = state.showOct;
      document.getElementById('chk-tet').checked = state.showTet;
      document.getElementById('chk-res').checked = state.showRes;
    }

    function onWindowResize() {
      const container = document.getElementById('canvas-container');
      if (!container || !renderer || !camera) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }

    // ============================================================================
    // 9. PĘTLA ANIMACJI (URUCHAMIANA PO ZAŁADOWANIU OKNA)
    // ============================================================================

    function animate() {
      requestAnimationFrame(animate);

      if (state.animatingExplode) {
        const diff = state.explodeTarget - state.explode;
        if (Math.abs(diff) < 0.004) {
          state.explode = state.explodeTarget;
          state.animatingExplode = false;
        } else {
          state.explode += diff * 0.1;
        }

        const pct = Math.round(state.explode * 100);
        document.getElementById('slider-explode').value = String(pct);
        document.getElementById('label-explode').textContent = `${pct}%`;
        document.getElementById('explode-btn-label').textContent = pct > 20 ? 'Złóż' : 'Rozsuń';
        applyStateToScene();
      }

      controls.update();
      renderer.render(scene, camera);
    }

    window.onload = function () {
      initScene();
      animate();
    };