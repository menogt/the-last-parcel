import * as THREE from 'three';

export function addLighting(scene) {
  const ambient = new THREE.HemisphereLight('#a6bbeb', '#66505b', 1.26);
  scene.add(ambient);

  const key = new THREE.DirectionalLight('#ffd1a0', 2.1);
  key.position.set(-3.5, 6.5, 4);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, {
    left: -6, right: 6, top: 5, bottom: -5, near: 0.5, far: 17,
  });
  key.shadow.bias = -0.0002;
  key.shadow.normalBias = 0.026;
  key.shadow.radius = 7;
  scene.add(key);

  const windowFill = new THREE.DirectionalLight('#87aeff', 2.25);
  windowFill.position.set(-1.7, 3.9, -3.7);
  scene.add(windowFill);

  const frontFill = new THREE.DirectionalLight('#d1dbff', 0.87);
  frontFill.position.set(3.4, 3.1, 5.5);
  scene.add(frontFill);

  const lamp = new THREE.SpotLight('#ffb86d', 30, 4.3, Math.PI / 4, 0.75, 2);
  lamp.position.set(-2.45, 2.21, -0.21);
  lamp.target.position.set(-1.89, 1.20, 0.28);
  scene.add(lamp, lamp.target);
}
