import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const width = window.innerWidth;
const height = window.innerHeight;

// scene
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xabcdef);

// camera
const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
camera.position.z = 5;
scene.add(camera);

// box object
const geometry = new THREE.DodecahedronGeometry();
const metarial = new THREE.MeshStandardMaterial({
  color: "#00ff83",
});
const box = new THREE.Mesh(geometry, metarial);
scene.add(box);

// base object
const planeGeometry = new THREE.PlaneGeometry(2, 2, 7);
const planeMetarial = new THREE.MeshStandardMaterial({ color: "#FFDCDC" });
const plane = new THREE.Mesh(planeGeometry, planeMetarial);
plane.position.y = -1;
plane.position.z = -1;
plane.rotation.x = -1;
scene.add(plane);

// light
const light = new THREE.DirectionalLight(0xf8d3f, 2);
scene.add(light);

// renderer
const canvas = document.getElementById("canvas");
const renderer = new THREE.WebGLRenderer({ canvas });
renderer.setSize(width, height);

// controls
const controls = new OrbitControls(camera, canvas);
controls.update();

// animate
const animate = () => {
  requestAnimationFrame(animate);

  box.rotation.x += 0.006;
  box.rotation.y += 0.006;
  box.rotation.z += 0.006;

  plane.rotation.z += -0.004;

  renderer.render(scene, camera);
};

animate();
