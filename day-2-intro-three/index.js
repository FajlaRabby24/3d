import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

// scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xabcdef);

// camera
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.z = 5;
scene.add(camera);

//object
const geometry = new THREE.CylinderGeometry();
const material = new THREE.MeshStandardMaterial({ color: "#00ff83" });
const box = new THREE.Mesh(geometry, material);
scene.add(box);

// light
const light = new THREE.DirectionalLight(0x00ff83, 2);
scene.add(light);

// renderer
const canvas = document.getElementById("canvas");
const renderer = new THREE.WebGLRenderer({ canvas });
renderer.setSize(window.innerWidth, window.innerHeight);

// controls
const controls = new OrbitControls(camera, canvas);
controls.update();

// Animate function
function animate() {
  requestAnimationFrame(animate);

  // Spin the box
  box.rotation.x += 0.01;
  box.rotation.y += 0.01;

  renderer.render(scene, camera);
}

// Start the animation
animate();
