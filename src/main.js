import * as THREE from 'three';
import { aspect, cameraViews, setCameraPose } from './cameras.js';
import { addLighting } from './lighting.js';
import { addLocker, addNila } from './objects.js';
import { addRoom } from './room.js';
import './style.css';

const viewport = document.querySelector('#viewport');
const renderStatus = document.querySelector('#render-status');
const cameraStatus = document.querySelector('#camera-status');
const buttons = [...document.querySelectorAll('[data-camera]')];

function start() {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  renderer.domElement.setAttribute('role', 'img');
  viewport.append(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#252b3b');
  addRoom(scene);
  addNila(scene);
  addLocker(scene);
  addLighting(scene);
  const camera = new THREE.PerspectiveCamera(34, aspect, 0.05, 55);

  function render() {
    renderer.render(scene, camera);
  }

  function selectCamera(id, announce = true) {
    const view = cameraViews[id];
    setCameraPose(camera, view);
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.camera === id));
    }
    renderer.domElement.setAttribute('aria-label', `${view.label} of the campus parcel desk`);
    render();
    if (announce) cameraStatus.textContent = `${view.label} selected`;
  }

  function resize() {
    const width = viewport.clientWidth;
    if (!width) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, width / aspect, false);
    render();
  }

  selectCamera('wide', false);
  resize();
  new ResizeObserver(resize).observe(viewport);
  renderStatus.remove();

  for (const button of buttons) {
    button.addEventListener('click', () => selectCamera(button.dataset.camera));
  }
  window.addEventListener('keydown', (event) => {
    const index = ['1', '2', '3'].indexOf(event.key);
    if (index >= 0 && !event.altKey && !event.ctrlKey && !event.metaKey) {
      selectCamera(buttons[index].dataset.camera);
    }
  });
}

try {
  start();
} catch (error) {
  viewport.querySelector('canvas')?.remove();
  renderStatus.textContent = 'The 3D scene could not load. Try a browser with WebGL 2 enabled.';
  for (const button of buttons) button.disabled = true;
  console.error(error);
}
