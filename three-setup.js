import * as THREE from 'three';

// Scene setup
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 5, 10);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Orbit controls for drag interaction
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.maxPolarAngle = Math.PI / 2.2;
controls.minPolarAngle = Math.PI / 3.5;

// Hexagonal grid in 3D
const hexRadius = 1.5;
const hexHeight = 0.1;
const gridSize = 5;

const geometry = new THREE.CircleGeometry(hexRadius, 6);
const material = new THREE.MeshStandardMaterial({ roughness: 0.3, metalness: 0.1 });

const cubes = [];
for (let z = 0; z < gridSize; z++) {
  for (let x = 0; x < gridSize; x++) {
    const cube = new THREE.Mesh(geometry, material);
    cube.position.set(x - gridSize / 2, z - gridSize / 2, 0);
    cube.rotation.x = Math.PI / 2;
    scene.add(cube);
    cubes.push(cube);
  }
}

// Light
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(5, 10, 7.5);
scene.add(light);
const ambient = new THREE.AmbientLight(0x404040);
scene.add(ambient);

// Render loop
function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();

// Resize handler
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
