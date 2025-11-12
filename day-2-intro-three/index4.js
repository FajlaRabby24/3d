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

// box geometry
const boxGeometry = new THREE.BoxGeometry(2, 2, 2);
const boxMetarial = new THREE.MeshStandardMaterial({ color: "#EAE4D5" });
const box = new THREE.Mesh(boxGeometry, boxMetarial);
scene.add(box);

// plane geometry
const planeGeometry = new THREE.PlaneGeometry(3, 3, 3);
const planeMetarial = new THREE.MeshStandardMaterial({ color: "#64E2B7" });
const plane = new THREE.Mesh(planeGeometry, planeMetarial);
plane.position.y = -2;
plane.position.z = -2;
plane.rotation.x = -1;
scene.add(plane);

// light
const light = new THREE.DirectionalLight(0xeae4d5, 2);
scene.add(light);

// rendrer
const canvas = document.getElementById("canvas");
const rendrer = new THREE.WebGLRenderer({ canvas });
rendrer.setSize(width, height);

// controls
const controls = new OrbitControls(camera, canvas);
controls.update();

// animate
const animate = () => {
  requestAnimationFrame(animate);

  box.rotation.x += 0.004;
  box.rotation.y += 0.004;
  box.rotation.z += 0.004;

  plane.rotation.z += -0.002;

  rendrer.render(scene, camera);
};

animate();
