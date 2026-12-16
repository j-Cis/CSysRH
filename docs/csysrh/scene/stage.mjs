// Scena 3D: kamera, światła, siatka, obracanie myszą.

export let scene, camera, renderer, controls, raycaster, pointer;
export let modelRoot;       // skalowany przez aktualne λ, przesuwany i obracany
export let axesGroup;       // osie CSysRH + znaczniki ±λ/2, stoją w miejscu
export let highlightGroup;  // podświetlenie wybranych wierzchołków i środka ciężkości

export function createStage() {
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
  scene.add(axesGroup);

  highlightGroup = new THREE.Group();
  modelRoot.add(highlightGroup);

  raycaster = new THREE.Raycaster();
  pointer = new THREE.Vector2();
}

export function onWindowResize() {
  const container = document.getElementById('canvas-container');
  if (!container || !renderer || !camera) return;
  const w = container.clientWidth;
  const h = container.clientHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
}
