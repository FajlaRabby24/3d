import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const width = window.innerWidth;
const height = window.innerHeight;

// scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xabcdef);

//camera

const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
camera.position.z = 5;
scene.add(camera);

// object
const geometry = new THREE.BoxGeometry();
const metarial = new THREE.MeshStandardMaterial({ color: "#00ff83" });
const box = new THREE.Mesh(geometry, metarial);
scene.add(box);

// light
const light = new THREE.DirectionalLight(0x00ff83, 2);
scene.add(light);

// renderer
const canvas = document.getElementById("canvas");
const renderer = new THREE.WebGLRenderer({ canvas });
renderer.setSize(width, height);

// controls
const controls = new OrbitControls(camera, canvas);
controls.update();

const animate = () => {
  requestAnimationFrame(animate);

  box.rotation.x += 0.01;
  box.rotation.y += 0.01;
  box.rotation.z += 0.01;

  renderer.render(scene, camera);
};

animate();
