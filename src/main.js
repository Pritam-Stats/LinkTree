import './style.css';
import * as THREE from 'three';
import { gsap } from 'gsap';

// ============================================
// 1. Three.js Background Setup
// ============================================
const container = document.getElementById('canvas-container');

const scene = new THREE.Scene();
scene.background = new THREE.Color('#000000');
scene.fog = new THREE.FogExp2('#000000', 0.008);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 25;

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
container.appendChild(renderer.domElement);

// Create starry particle system
const particlesCount = 3000;
const posArray = new Float32Array(particlesCount * 3);
const colorArray = new Float32Array(particlesCount * 3);

for (let i = 0; i < particlesCount * 3; i+=3) {
  // Spread across wider area
  posArray[i] = (Math.random() - 0.5) * 120; // x
  posArray[i+1] = (Math.random() - 0.5) * 120; // y
  posArray[i+2] = (Math.random() - 0.5) * 120; // z

  // Mix of white and light blue for modern look
  const mix = Math.random();
  colorArray[i] = mix > 0.8 ? 0.0 : 1.0; // r: occasional blue stars
  colorArray[i+1] = mix > 0.8 ? 0.94 : 1.0; // g
  colorArray[i+2] = 1.0; // b
}

const particlesGeometry = new THREE.BufferGeometry();
particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));

// Base stars
const particlesMaterial = new THREE.PointsMaterial({
  size: 0.15,
  vertexColors: true,
  transparent: true,
  opacity: 0.8,
  blending: THREE.AdditiveBlending
});

const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particlesMesh);

// Glowing aura for stars (slightly larger, lower opacity, blue tint)
const glowMaterial = new THREE.PointsMaterial({
  size: 0.6,
  color: 0x00f0ff,
  transparent: true,
  opacity: 0.15,
  blending: THREE.AdditiveBlending
});

const glowMesh = new THREE.Points(particlesGeometry, glowMaterial);
scene.add(glowMesh);

// Mouse Interaction
let mouseX = 0;
let mouseY = 0;
let targetX = 0;
let targetY = 0;

const windowHalfX = window.innerWidth / 2;
const windowHalfY = window.innerHeight / 2;

document.addEventListener('mousemove', (event) => {
  mouseX = (event.clientX - windowHalfX);
  mouseY = (event.clientY - windowHalfY);
});

// Resize handler
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Animation Loop
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const elapsedTime = clock.getElapsedTime();

  // Gentle rotation for the cosmos
  particlesMesh.rotation.y = elapsedTime * 0.02;
  particlesMesh.rotation.x = elapsedTime * 0.01;
  glowMesh.rotation.y = elapsedTime * 0.02;
  glowMesh.rotation.x = elapsedTime * 0.01;

  // Parallax camera movement on mouse move
  targetX = mouseX * 0.001;
  targetY = mouseY * 0.001;
  camera.position.x += (targetX * 5 - camera.position.x) * 0.05;
  camera.position.y += (-targetY * 5 - camera.position.y) * 0.05;
  camera.lookAt(scene.position);

  renderer.render(scene, camera);
}
animate();

// ============================================
// 2. GSAP Animations
// ============================================
window.addEventListener('load', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    gsap.set('.eyebrow, .name-title, .tagline, .link-card', { opacity: 1, y: 0 });
    return;
  }

  const tl = gsap.timeline();

  tl.to('.eyebrow', {
    y: 0,
    opacity: 1,
    duration: 0.6,
    ease: 'power2.out'
  });

  tl.to('.name-title', {
    y: 0,
    opacity: 1,
    duration: 1.5,
    ease: 'elastic.out(1, 0.7)'
  }, '-=0.25');

  tl.to('.tagline', {
    y: 0,
    opacity: 1,
    duration: 0.7,
    ease: 'power2.out'
  }, '-=1.0');

  tl.to('.link-card', {
    y: 0,
    opacity: 1,
    duration: 0.55,
    stagger: 0.07,
    ease: 'power2.out'
  }, '-=0.45');
});
