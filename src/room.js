import * as THREE from 'three';
import { box, group, material, mesh, paintedPlane, paintedSurface } from './geometry.js';

export function addRoom(scene) {
  const plaster = material('#444355');
  const toeKick = material('#272631');
  const steel = material('#353943', 0.57, 0.24);
  const darkWood = material('#503525', 0.68);
  const wood = material('#94613a', 0.48);
  const edge = material('#a97142', 0.45);

  box(scene, 'Back wall', [16, 6.7, 0.14], [0, 3.3, -2.6], plaster);
  box(scene, 'Floor', [30, 0.14, 24], [0, -0.08, 4], material('#3c3a44'));
  box(scene, 'Baseboard', [16, 0.22, 0.1], [0, 0.11, -2.47], toeKick);
  box(scene, 'Left wall', [0.15, 6.7, 8], [-6.2, 3.3, 1.4], plaster);

  const window = group(scene, 'Atrium window', [-2.1, 3.21, -2.45]);
  const windowView = paintedSurface(1280, 720, paintAtrium);
  box(window, 'Window frame backing', [6.14, 3.45, 0.13], [0, 0, 0], steel, 0.026);
  paintedPlane(window, 'Dusk through the window', [5.98, 3.27], [0, 0, 0.073], windowView, { unlit: true });
  for (const x of [-3.0, -1.02, 1.01, 3.0]) {
    box(window, 'Window mullion', [0.082, 3.43, 0.17], [x, 0, 0.09], steel, 0.01);
  }
  for (const y of [-1.67, -0.48, 1.65]) {
    box(window, 'Window rail', [6.12, 0.088, 0.19], [0, y, 0.10], steel, 0.012);
  }
  box(window, 'Window sill', [6.22, 0.10, 0.41], [0, -1.74, 0.15], darkWood, 0.024);

  const rearPanel = material('#3d3540');
  box(scene, 'Side wall panel', [4.50, 3.43, 0.09], [3.65, 3.21, -2.47], rearPanel, 0.028);
  for (let x = 1.53; x <= 5.8; x += 0.19) {
    box(scene, 'Vertical wood slat', [0.113, 3.35, 0.046], [x, 3.21, -2.40], darkWood, 0.003);
  }

  const sign = paintedSurface(720, 240, (ctx, w, h) => {
    ctx.fillStyle = '#23303c';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#b8976b';
    ctx.lineWidth = 2;
    ctx.strokeRect(17, 17, w - 34, h - 34);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#dfc59b';
    ctx.font = 'bold 36px Consolas, monospace';
    ctx.fillText('CAMPUS SERVICES', w / 2, 79);
    ctx.fillStyle = '#f1e2c5';
    ctx.font = 'bold 68px Georgia, serif';
    ctx.fillText('Parcel Desk', w / 2, 165);
  });
  box(scene, 'Sign frame', [2.72, 0.94, 0.104], [3.20, 3.69, -2.29], steel, 0.032);
  paintedPlane(scene, 'Parcel Desk sign', [2.61, 0.87], [3.20, 3.69, -2.232], sign, { unlit: true });

  const counter = group(scene, 'Counter');
  box(counter, 'Counter cabinet', [7.7, 1.05, 1.86], [0, 0.55, 0.32], darkWood, 0.055);
  box(counter, 'Countertop', [8.04, 0.17, 2.26], [0, 1.155, 0.35], wood, 0.06);
  box(counter, 'Counter edge', [7.94, 0.038, 0.043], [0, 1.17, 1.467], edge, 0.012);
  for (const x of [-2.93, -0.98, 0.98, 2.93]) {
    box(counter, 'Cabinet inset', [1.76, 0.78, 0.042], [x, 0.56, 1.28], material('#6a4836'), 0.015);
  }
  box(counter, 'Cabinet plinth', [7.82, 0.14, 1.93], [0, 0.09, 0.34], toeKick, 0.02);

  const papers = group(scene, 'Collection slips', [-2.06, 1.249, 1.03]);
  papers.rotation.y = 0.19;
  box(papers, 'Clipboard', [0.64, 0.047, 0.46], [0, 0.014, 0], steel, 0.017);
  box(papers, 'Paper', [0.53, 0.012, 0.38], [0, 0.045, 0], material('#d9c9ad'), 0.008);
  box(papers, 'Clipboard clip', [0.26, 0.039, 0.07], [0, 0.058, -0.161], steel, 0.013);
  for (let i = 0; i < 4; i++) {
    box(papers, 'Printed rule', [0.33 - i * 0.035, 0.003, 0.008], [-0.046, 0.052, -0.089 + i * 0.049], material('#938170'));
  }
  box(papers, 'Pencil', [0.35, 0.021, 0.021], [0.06, 0.062, 0.103], material('#b57936'), 0.005).rotation.y = -0.31;

  addLamp(scene);
}

function addLamp(scene) {
  const lamp = group(scene, 'Desk lamp', [-3.04, 1.24, -0.22]);
  const paint = material('#78553b', 0.37, 0.34);
  const inner = new THREE.MeshBasicMaterial({ color: '#ffdba0', toneMapped: false });
  mesh(lamp, 'Lamp base', new THREE.CylinderGeometry(0.27, 0.31, 0.075, 12), paint, [0, 0.038, 0]);
  mesh(lamp, 'Lamp stem', new THREE.CylinderGeometry(0.035, 0.047, 1.13, 8), paint, [0.013, 0.60, 0]).rotation.z = -0.07;
  mesh(lamp, 'Lamp arm', new THREE.CylinderGeometry(0.033, 0.041, 0.51, 8), paint, [0.285, 1.19, 0]).rotation.z = Math.PI / 2.6;

  const shade = group(lamp, 'Lamp shade', [0.55, 1.17, 0]);
  shade.rotation.z = 0.49;
  mesh(shade, 'Lamp housing', new THREE.CylinderGeometry(0.16, 0.34, 0.24, 12, 1, true), paint, [0, 0, 0]);
  mesh(shade, 'Lamp lip', new THREE.CylinderGeometry(0.344, 0.344, 0.023, 12), paint, [0, -0.12, 0]);
  const diffuser = mesh(shade, 'Light diffuser', new THREE.CylinderGeometry(0.304, 0.304, 0.02, 12), inner, [0, -0.139, 0]);
  diffuser.castShadow = false;
}

function paintAtrium(ctx, w, h) {
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#1c2e50');
  sky.addColorStop(0.55, '#536d99');
  sky.addColorStop(0.84, '#a48199');
  sky.addColorStop(1, '#333d61');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Repeatable strokes and window lights keep the still set consistent.
  let seed = 84;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  for (let layer = 0; layer < 2; layer++) {
    for (let x = -30; x < w;) {
      const width = 90 + random() * 178;
      const top = 295 + layer * 76 + random() * 169;
      ctx.fillStyle = layer ? '#243752' : '#445576';
      ctx.fillRect(x, top, width, h - top);
      ctx.fillStyle = layer ? '#314763' : '#566687';
      ctx.fillRect(x, top, width, 7);
      for (let py = top + 26; py < h - 32; py += 33) {
        for (let px = x + 20; px < x + width - 18; px += 27) {
          if (random() < 0.44) {
            ctx.fillStyle = random() < 0.32 ? '#cc9e7b' : '#7493ab';
            ctx.globalAlpha = 0.35 + random() * 0.44;
            ctx.fillRect(px, py, 8, 10);
          }
        }
      }
      ctx.globalAlpha = 1;
      x += width + 24 + random() * 59;
    }
  }

  const reflection = ctx.createLinearGradient(0, 0, w, h);
  reflection.addColorStop(0.35, '#bcd0ee00');
  reflection.addColorStop(0.65, '#bcd0ee15');
  reflection.addColorStop(0.88, '#bcd0ee00');
  ctx.fillStyle = reflection;
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 132; i++) {
    const x = random() * w;
    const y = random() * h;
    const length = 6 + random() * 27;
    ctx.strokeStyle = i % 5 ? '#a5c9ee' : '#e1edff';
    ctx.globalAlpha = 0.08 + random() * 0.24;
    ctx.lineWidth = 0.6 + random() * 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - length * 0.17, y + length);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}
