import * as THREE from 'three';

// Initialize scene, camera, renderer
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(5, 5, 7);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
document.body.appendChild(renderer.domElement);

// OrbitControls for drag interaction
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.maxPolarAngle = Math.PI / 2.2;
controls.minPolarAngle = Math.PI / 3.5;
controls.target.set(0, 0, 0);

// Hexagonal grid geometry
const hexRadius = 1.2;
const gridSize = 5;
const hexGeometry = new THREE.CircleGeometry(hexRadius, 6);
const hexMaterial = new THREE.MeshStandardMaterial({
  color: 0xdeb887,
  roughness: 0.4,
  metalness: 0.1
});

// Create hexagons in a grid
const hexMeshes = [];
for (let z = 0; z < gridSize; z++) {
  for (let x = 0; x < gridSize; x++) {
    const offsetX = (z % 2 === 1) ? hexRadius * 0.75 : 0;
    const hex = new THREE.Mesh(hexGeometry, hexMaterial);
    hex.position.set(x * hexRadius * 1.5 + offsetX, 0, z * hexRadius * 1.5);
    hex.rotation.x = Math.PI / 2;
    hex.userData = { x: x, z: z };
    scene.add(hex);
    hexMeshes.push(hex);
  }
}

// Add lights
const mainLight = new THREE.DirectionalLight(0xffffff, 1);
mainLight.position.set(5, 10, 7.5);
scene.add(mainLight);
const fillLight = new THREE.DirectionalLight(0xffffff, 0.3);
fillLight.position.set(-5, -5, -5);
scene.add(fillLight);
const ambientLight = new THREE.AmbientLight(0x404040, 0.5);
scene.add(ambientLight);

// Highlight selected hex
const selectedMaterial = new THREE.MeshBasicMaterial({
  color: 0xffd700,
  transparent: true,
  opacity: 0.4
});

// Render loop
const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const delta = clock.getDelta();
  controls.update(delta);
  renderer.render(scene, camera);
}
animate();

// Handle resize
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Click highlight
renderer.domElement.addEventListener('click', (event) => {
  const rect = renderer.domElement.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width * 2 - 1;
  const y = -(event.clientY - rect.top) / rect.height * 2 + 1;
  
  // Raycast to find clicked hex
  const raycaster = new THREE.Raycaster();
  raycaster.setFromCamera(new THREE.Vector2(x, y), camera);
  const intersects = raycaster.intersectObjects(hexMeshes);
  
  if (intersects.length > 0) {
    const hex = intersects[0].object;
    // Highlight selected hex
    hex.material = selectedMaterial;
    
    // Remove previous highlight
    const existingHighlight = scene.userData?.lastHighlight;
    if (existingHighlight && existingHighlight !== hex) {
      existingHighlight.material = hexMaterial;
    }
    scene.userData = { ...scene.userData, lastHighlight: hex };
  }
});

// Instruction text
const instructions = document.createElement('div');
instructions.style.position = 'absolute';
instructions.style.top = '20px';
instructions.style.left = '20px';
instructions.style.background = 'rgba(0,0,0,0.5)';
instructions.style.color = '#fffaf0';
instructions.style.padding = '10px';
instructions.style.borderRadius = '5px';
instructions.style.zIndex = '100';
instructions.innerHTML = '🖱️ Drag to rotate | 📤 Scroll to zoom | ✅ Click hexagon to select';
document.body.appendChild(instructions);

// Update instructions on resize
window.addEventListener('resize', () => {
  instructions.style.fontSize = `${Math.min(window.innerWidth, window.innerHeight) / 30}px`;
});
