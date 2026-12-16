// Napis w scenie 3D, np. +X albo +λ/2.

/**
 * Tworzy teksturę ze świecącym punktem dla środków ciężkości CENTERS oraz etykiet osi.
 */
export function createTextSprite(text, color = '#38bdf8', bgColor = 'rgba(15,23,42,0.85)') {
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

  ctx.font = 'bold 52px "JetBrains Mono", monospace';
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 128, 49, 200); // dłuższa nazwa zwęża się do ramki

  const texture = new THREE.CanvasTexture(canvas);
  const mat = new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(0.42, 0.16, 1);
  return sprite;
}
