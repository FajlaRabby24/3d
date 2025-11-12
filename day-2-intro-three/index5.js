import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const width = window.innerWidth;
const height = window.innerHeight;

// scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xa8f1ff);

// camera
const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
camera.position.z = 5;
scene.add(camera);

// box
const boxGeometry = new THREE.CylinderGeometry();
const boxMetarial = new THREE.MeshStandardMaterial({ color: "#EAE4D5" });
const box = new THREE.Mesh(boxGeometry, boxMetarial);
scene.add(box);

// plane
const planeGeometry = new THREE.PlaneGeometry(3, 3, 3);
const planeMetarial = new THREE.MeshStandardMaterial({ color: "#EAE4D5" });
const plane = new THREE.Mesh(planeGeometry, planeMetarial);
plane.position.y = -2;
plane.position.z = -2;
plane.rotation.x = -1;
scene.add(plane);

// light
const light = new THREE.DirectionalLight(0xeae4d5, 2);
scene.add(light);

// renderer
const canvas = document.getElementById("canvas");
const renderer = new THREE.WebGLRenderer({ canvas });
renderer.setSize(width, height);

// controls
const controls = new OrbitControls(camera, canvas);
controls.update();

// animation
const animate = () => {
  requestAnimationFrame(animate);

  box.rotation.x += 0.007;
  box.rotation.y += 0.007;
  box.rotation.z += 0.007;

  plane.rotation.z += -0.002;

  renderer.render(scene, camera);
};

animate();
