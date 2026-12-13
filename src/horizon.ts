import * as T from 'three';

// Circular matte beyond the last three-dimensional district. Angular coordinates
// keep the painting fixed at infinity. Its edge overlaps are drawn on both sides.
export function horizon() {
  const image = document.createElement('canvas');
  const width = (image.width = 8192),
    height = (image.height = 512);
  const g = image.getContext('2d')!;
  let seed = 76293;
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const sky = g.createLinearGradient(0, 0, 0, height);
  for (const [offset, c] of [
    [0, '#1b223b'],
    [0.31, '#536484'],
    [0.49, '#998f9c'],
    [0.62, '#485476'],
    [1, '#101327'],
  ] as const)
    sky.addColorStop(offset, c);
  g.fillStyle = sky;
  g.fillRect(0, 0, width, height);
  function pier(x: number, y: number, r: number, h: number, c: string) {
    g.fillStyle = c;
    g.fillRect(x - r, y, r * 2, height - y);
    g.beginPath();
    g.moveTo(x - r * 1.17, y + 2);
    g.lineTo(x, y - h);
    g.lineTo(x + r * 1.17, y + 2);
    g.fill();
    g.fillRect(x - r * 1.3, y, r * 2.6, 2);
    for (let i = 0; i < r * 3; i++) {
      const dx = x + (random() - 0.5) * r * 1.7,
        dy = y + random() * 112;
      g.fillStyle = random() > 0.37 ? '#fcc689' : '#c6defc';
      g.fillRect(dx, dy, 1.2, random() * 2 + 0.48);
    }
  }
  for (let layer = 0; layer < 3; layer++) {
    const c = ['#616782', '#414969', '#293557'][layer];
    for (let i = 0; i < 170 + layer * 127; i++) {
      const x = random() * width,
        r = 1.6 + random() * 5;
      pier(x, 210 + layer * 42 + random() * 38, r, r * (2 + random() * 9), c);
    }
    const step = width / (32 + layer * 16);
    for (let i = 0; i < width / step; i++) {
      const x = i * step + step * 0.5,
        y = 117 + random() * 78 + layer * 54;
      const r = step * (0.044 + random() * 0.087);
      if (i % 4 === 0) {
        g.fillStyle = c;
        g.fillRect(x - r * 0.48, 0, r * 0.96, y + 40);
      }
      g.strokeStyle = c;
      g.lineWidth = 2 + layer;
      g.beginPath();
      g.moveTo(x, 333);
      g.quadraticCurveTo(x, y + 21, x + step / 2, y + 5);
      g.quadraticCurveTo(x + step, y + 21, x + step, 330);
      g.stroke();
      for (const d of [-1, 1]) {
        pier(x + d * r * 1.45, y + 9, r * 0.46, r * 4.3, c);
        pier(x + d * r * 2.2, y + 38, r * 0.27, r * 2.1, c);
      }
      pier(x, y, r, Math.min(153, r * (4 + random() * 5)), c);
      g.strokeStyle = '#e2b78a';
      g.lineWidth = 1;
      g.beginPath();
      g.arc(x, y + 14, r * 0.53, 0, Math.PI * 2);
      g.stroke();
    }
  }
  // Wrap the first few degrees with a soft transition.
  for (let i = 0; i < 96; i++) {
    g.globalAlpha = i / 96;
    g.drawImage(image, i, 0, 1, height, width - 96 + i, 0, 1, height);
  }
  const value = new T.CanvasTexture(image);
  value.wrapS = T.RepeatWrapping;
  return { value };
}
