export const aspect = 16 / 9;

export const cameraViews = {
  wide: {
    label: 'Wide shot',
    position: [3.1, 2.94, 8.8],
    target: [0, 2.01, -0.34],
    fov: 35,
  },
  nila: {
    label: 'Nila close-up',
    position: [-2.28, 2.55, 3.82],
    target: [-1.02, 1.97, 0.64],
    fov: 31,
  },
  locker: {
    label: 'Locker close-up',
    position: [2.82, 4.19, 4.20],
    target: [1.67, 1.95, 0.87],
    fov: 31,
  },
};

export function setCameraPose(camera, view) {
  camera.position.set(...view.position);
  camera.lookAt(...view.target);
  camera.fov = view.fov;
  camera.updateProjectionMatrix();
}
