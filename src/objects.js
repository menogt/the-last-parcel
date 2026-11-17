import * as THREE from 'three';
import { box, group, material, mesh, paintedPlane, paintedSurface } from './geometry.js';

export function addNila(scene) {
  const nila = group(scene, 'Nila', [-0.98, 1.24, 0.53]);
  nila.rotation.y = -0.09;
  const shell = material('#d58736', 0.38, 0.17);
  const edge = material('#aa4d22', 0.52, 0.18);
  const black = material('#202737', 0.49, 0.22);
  const visor = material('#131d29', 0.34, 0.12);
  const gray = material('#4c5262', 0.46, 0.3);
  const glow = new THREE.MeshStandardMaterial({
    color: '#fff3cb',
    emissive: '#ffce74',
    emissiveIntensity: 1.45,
    roughness: 0.38,
    toneMapped: false,
  });

  mesh(nila, 'Pedestal', new THREE.CylinderGeometry(0.39, 0.51, 0.15, 10), black, [0, 0.075, 0]);
  mesh(nila, 'Pedestal trim', new THREE.CylinderGeometry(0.39, 0.41, 0.05, 10), edge, [0, 0.145, 0]);
  mesh(nila, 'Neck', new THREE.CylinderGeometry(0.17, 0.23, 0.23, 8), gray, [0, 0.25, 0]);

  const body = group(nila, 'Nila body', [0, 0.78, 0]);
  const head = mesh(body, 'Faceted amber shell', new THREE.DodecahedronGeometry(1), shell, [0, 0, 0]);
  head.scale.set(0.69, 0.60, 0.53);
  head.rotation.set(0.26, 0, -0.06);
  box(body, 'Visor rim', [1.01, 0.46, 0.17], [0, 0.015, 0.46], edge, 0.08);
  box(body, 'Visor', [0.93, 0.38, 0.16], [0, 0.015, 0.515], visor, 0.07);

  const eyes = [-0.22, 0.22].map((x, index) => {
    const eye = box(body, index ? 'Nila right eye' : 'Nila left eye', [0.095, 0.16, 0.035], [x, 0.043, 0.605], glow, 0.015);
    eye.castShadow = false;
    return eye;
  });
  box(body, 'Lower status indicator', [0.12, 0.026, 0.018], [0, -0.10, 0.601], gray, 0.007);
  const hinge = new THREE.CylinderGeometry(0.145, 0.145, 0.075, 8);
  for (const x of [-0.61, 0.61]) {
    mesh(body, 'Side joint', hinge, black, [x, -0.02, -0.02]).rotation.z = Math.PI / 2;
  }
  mesh(body, 'Antenna stem', new THREE.CylinderGeometry(0.017, 0.021, 0.23, 6), black, [0.23, 0.56, -0.18]).rotation.z = -0.19;
  mesh(body, 'Antenna tip', new THREE.IcosahedronGeometry(0.052), glow, [0.252, 0.676, -0.18]);

  return { nila, body, eyes };
}

export function addLocker(scene) {
  const locker = group(scene, 'Smart locker', [1.64, 1.24, 0.14]);
  const steel = material('#373d53', 0.56, 0.28);
  const door = material('#60677b', 0.53, 0.31);
  const black = material('#1c2330', 0.63, 0.18);
  const trim = material('#ca8749', 0.49, 0.22);
  const paper = material('#dbab6e', 0.98);
  const label = material('#ddd3bb', 0.93);

  box(locker, 'Locker base', [1.81, 0.13, 1.35], [0, 0.065, 0], black, 0.035);
  for (const x of [-0.83, 0.83]) {
    box(locker, 'Locker side', [0.14, 1.5, 1.29], [x, 0.84, 0], steel, 0.035);
  }
  box(locker, 'Locker back', [1.57, 1.48, 0.10], [0, 0.84, -0.60], steel);
  box(locker, 'Locker top', [1.82, 0.14, 1.30], [0, 1.55, 0], steel, 0.03);
  box(locker, 'Control panel', [1.57, 0.51, 1.27], [0, 1.23, 0], steel, 0.025);
  box(locker, 'Lower fascia', [1.57, 0.26, 0.10], [0, 0.84, 0.59], steel, 0.018);

  const screen = paintedSurface(512, 176, (ctx, w, h) => {
    ctx.fillStyle = '#14242d';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#93b5ba';
    ctx.font = '23px Consolas, monospace';
    ctx.fillText('PARCEL LOCKER', 26, 44);
    ctx.fillStyle = '#ffe7af';
    ctx.font = 'bold 59px Consolas, monospace';
    ctx.fillText('READY', 26, 126);
    ctx.fillStyle = '#87d2c2';
    ctx.fillRect(439, 31, 37, 6);
  });
  box(locker, 'Screen surround', [0.96, 0.33, 0.054], [-0.24, 1.243, 0.65], black, 0.024);
  paintedPlane(locker, 'Locker status screen', [0.875, 0.30], [-0.24, 1.243, 0.679], screen, { unlit: true });
  for (let row = 0; row < 3; row++) {
    for (let column = 0; column < 3; column++) {
      box(locker, 'Keypad button', [0.071, 0.059, 0.04], [0.40 + column * 0.10, 1.33 - row * 0.088, 0.65], door, 0.009);
    }
  }

  // Slide the whole group along +Z. The envelope rides with the drawer.
  const drawer = group(locker, 'Sliding drawer', [0, 0, 0.76]);
  box(drawer, 'Drawer tray', [1.48, 0.09, 1.12], [0, 0.32, -0.09], black, 0.02);
  box(drawer, 'Drawer face', [1.56, 0.53, 0.12], [0, 0.41, 0.53], door, 0.035);
  box(drawer, 'Handle recess', [0.55, 0.105, 0.034], [0, 0.47, 0.60], black, 0.026);
  box(drawer, 'Drawer pull', [0.39, 0.036, 0.054], [0, 0.47, 0.63], trim, 0.012);

  const envelope = group(drawer, 'Padded envelope', [0.03, 0.365, 0.10]);
  envelope.rotation.y = -0.12;
  box(envelope, 'Padded kraft pouch', [0.76, 0.063, 0.41], [0, 0.032, 0], paper, 0.024);
  box(envelope, 'Sealed edge', [0.73, 0.018, 0.068], [0, 0.04, -0.186], trim, 0.008);
  const shippingLabel = paintedSurface(400, 220, (ctx, w, h) => {
    ctx.fillStyle = '#e9ddc6';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#483e37';
    ctx.font = 'bold 32px Consolas, monospace';
    ctx.fillText('FILM CLUB', 25, 59);
    ctx.font = '24px Consolas, monospace';
    ctx.fillText('AV ADAPTER', 25, 111);
    for (let x = 25; x < 228; x += 9) ctx.fillRect(x, 139, x % 2 ? 3 : 5, 47);
  });
  const plate = paintedPlane(envelope, 'Shipping label', [0.40, 0.22], [0.054, 0.066, 0.03], shippingLabel);
  plate.rotation.x = -Math.PI / 2;
  box(envelope, 'Folded seam', [0.69, 0.012, 0.014], [0, 0.06, 0.175], label, 0.004);

  return { locker, drawer, envelope };
}
