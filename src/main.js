import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/Addons.js';
import { planetData } from './planetsData';

const sunImage = new THREE.TextureLoader().load('/textures/sunmap.jpg');

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 6;

const scene = new THREE.Scene();

const sunMaterial = new THREE.MeshStandardMaterial({
  map: sunImage,
  emissive: 0xffaa00,
  emissiveMap: sunImage,
  emissiveIntensity: 2.5,
  metalness: 0.2,
  roughness: 0.6,
});
const sunGeumetry = new THREE.SphereGeometry(0.8, 64, 64);
const sun = new THREE.Mesh(sunGeumetry, sunMaterial);
scene.add(sun);

function worldToScreen(position, camera, canvas) {
  const vector = position.clone().project(camera);
  return {
    x: (vector.x * 0.5 + 0.5) * canvas.clientWidth,
    y: (-vector.y * 0.5 + 0.5) * canvas.clientHeight
  };
}

function createPlanet(planet){
  const texture = new THREE.TextureLoader().load(planet.texture);

  const material = new THREE.MeshStandardMaterial({
    map: texture,
    metalness: 0.2,
    roughness: 0.8,
  });
  const geometry = new THREE.SphereGeometry(planet.size, 32, 32);
  const mesh = new THREE.Mesh(geometry, material);

  const group = new THREE.Object3D();
  group.add(mesh);
  scene.add(group);

  const orbitRing = new THREE.RingGeometry(planet.orbitRadius - 0.02, planet.orbitRadius + 0.02, 512);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x888888, side: THREE.DoubleSide });
  const ring = new THREE.Mesh(orbitRing, ringMat);
  ring.rotation.x = Math.PI / 2;
  scene.add(ring);

  return {
    mesh,
    group,
    orbitRadius: planet.orbitRadius,
    orbitSpeed: planet.orbitSpeed,
    rotationSpeed: planet.rotationSpeed,
    angle: 0
  }
}

const planets = planetData.map(planet => createPlanet(planet))

const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
scene.add(ambientLight);


const canvas = document.querySelector('.display');
const renderer = new THREE.WebGLRenderer({canvas});
renderer.setSize(window.innerWidth, window.innerHeight);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

let selectedPlanetIndex = null;
const planetList = document.querySelector('.planet-list');
const popup = document.getElementById('planet-popup');

planetData.forEach((planet, index) =>{
  const item = document.createElement('div');
  item.className = 'planet-item';
  item.dataset.index = index;

  const img = document.createElement('img');
  img.src = planet.texture;

  const label = document.createElement('span');
  label.textContent = planet.name;

  item.appendChild(img);
  item.appendChild(label);
  planetList.appendChild(item);
});

planetList.addEventListener('click', (e)=>{
  const item = e.target.closest('.planet-item');
  if(!item) return;

  selectedPlanetIndex = Number(item.dataset.index);
  const p = planetData[selectedPlanetIndex];
  popup.style.display = 'block';


  popup.innerHTML = `
    <strong>${p.name}</strong><br><br>
    ${p.info.map(line => `<div>${line}</div>`).join('')}
  `
})

canvas.addEventListener('click', ()=>{
  selectedPlanetIndex = null;
  popup.style.display = 'none';
})

function animate(){
   requestAnimationFrame(animate);
   sun.rotation.y += 0.005;

   planets.forEach(planet =>{
    planet.angle += planet.orbitSpeed;

    planet.mesh.position.set(
      Math.cos(planet.angle) * planet.orbitRadius,
      0,
      Math.sin(planet.angle) * planet.orbitRadius
    );
    planet.mesh.rotation.y += planet.rotationSpeed
   })

   if(selectedPlanetIndex !== null){
    const p = planets[selectedPlanetIndex];
    const pos = p.mesh.getWorldPosition(new THREE.Vector3());
    const screen = worldToScreen(pos, camera, renderer.domElement);

    popup.style.left = screen.x + 'px';
    popup.style.top = screen.y + 'px';
   }

   controls.update();
   renderer.render(scene, camera);
};

animate();

window.addEventListener('resize', ()=>{
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
})