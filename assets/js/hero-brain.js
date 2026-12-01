/**
 * 3D Quantum Neural Brain / AI Core (Three.js WebGL)
 * Theme: Clean White & Teal (#34b7a7)
 * Author: Mohammad Ilhan Portfolio
 */

(function () {
  'use strict';

  const container = document.getElementById('hero-brain-canvas-container');
  if (!container || typeof THREE === 'undefined') return;

  // Scene, Camera, Renderer
  const scene = new THREE.Scene();
  const width = container.clientWidth || 500;
  const height = container.clientHeight || 500;

  const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
  camera.position.z = 280;

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  // Group for overall rotation & mouse parallax
  const brainGroup = new THREE.Group();
  scene.add(brainGroup);

  // ── 1. Inner Core: Pulsing Geodesic Wireframe Sphere ──
  const innerGeo = new THREE.IcosahedronGeometry(45, 2);
  const innerMat = new THREE.MeshBasicMaterial({
    color: 0x34b7a7,
    wireframe: true,
    transparent: true,
    opacity: 0.28
  });
  const innerMesh = new THREE.Mesh(innerGeo, innerMat);
  brainGroup.add(innerMesh);

  // Core Nucleus Points
  const corePointsMat = new THREE.PointsMaterial({
    color: 0x20c997,
    size: 2.5,
    transparent: true,
    opacity: 0.85
  });
  const corePoints = new THREE.Points(innerGeo, corePointsMat);
  brainGroup.add(corePoints);

  // ── 2. Outer Neural Shell: Synaptic Nodes & Dynamic Connections ──
  const particleCount = 130;
  const radius = 80;
  const particlePositions = new Float32Array(particleCount * 3);
  const particleVelocities = [];

  for (let i = 0; i < particleCount; i++) {
    // Distribute on sphere surface with slight depth variation
    const u = Math.random();
    const v = Math.random();
    const theta = u * 2.0 * Math.PI;
    const phi = Math.acos(2.0 * v - 1.0);
    const r = radius + (Math.random() - 0.5) * 16;

    const x = r * Math.sin(phi) * Math.cos(theta);
    const y = r * Math.sin(phi) * Math.sin(theta);
    const z = r * Math.cos(phi);

    particlePositions[i * 3] = x;
    particlePositions[i * 3 + 1] = y;
    particlePositions[i * 3 + 2] = z;

    particleVelocities.push({
      x: (Math.random() - 0.5) * 0.15,
      y: (Math.random() - 0.5) * 0.15,
      z: (Math.random() - 0.5) * 0.15
    });
  }

  const particlesGeo = new THREE.BufferGeometry();
  particlesGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

  const particlesMat = new THREE.PointsMaterial({
    color: 0x1bac91,
    size: 3.5,
    transparent: true,
    opacity: 0.95
  });
  const particlesMesh = new THREE.Points(particlesGeo, particlesMat);
  brainGroup.add(particlesMesh);

  // Synaptic Connection Lines
  const maxConnections = particleCount * 6;
  const linePositions = new Float32Array(maxConnections * 6);
  const lineColors = new Float32Array(maxConnections * 6);

  const linesGeo = new THREE.BufferGeometry();
  linesGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3).setUsage(THREE.DynamicDrawUsage));
  linesGeo.setAttribute('color', new THREE.BufferAttribute(lineColors, 3).setUsage(THREE.DynamicDrawUsage));

  const linesMat = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.55,
    blending: THREE.NormalBlending
  });
  const linesMesh = new THREE.LineSegments(linesGeo, linesMat);
  brainGroup.add(linesMesh);

  // ── 3. Orbital Data Rings ──
  function createOrbitalRing(ringRadius, particleTotal, tiltX, tiltZ, colorHex) {
    const ringGeo = new THREE.BufferGeometry();
    const pos = new Float32Array(particleTotal * 3);
    for (let i = 0; i < particleTotal; i++) {
      const angle = (i / particleTotal) * Math.PI * 2;
      pos[i * 3] = Math.cos(angle) * ringRadius;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 4;
      pos[i * 3 + 2] = Math.sin(angle) * ringRadius;
    }
    ringGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      color: colorHex,
      size: 2.2,
      transparent: true,
      opacity: 0.65
    });
    const ring = new THREE.Points(ringGeo, mat);
    ring.rotation.x = tiltX;
    ring.rotation.z = tiltZ;
    return ring;
  }

  const ring1 = createOrbitalRing(105, 90, Math.PI / 4, Math.PI / 6, 0x34b7a7);
  const ring2 = createOrbitalRing(115, 80, -Math.PI / 3, -Math.PI / 5, 0x0dcaf0);
  brainGroup.add(ring1);
  brainGroup.add(ring2);

  // ── 4. Mouse Tracking & Parallax ──
  let targetRotationX = 0;
  let targetRotationY = 0;
  let windowHalfX = window.innerWidth / 2;
  let windowHalfY = window.innerHeight / 2;

  function onMouseMove(event) {
    targetRotationY = ((event.clientX - windowHalfX) / windowHalfX) * 0.55;
    targetRotationX = ((event.clientY - windowHalfY) / windowHalfY) * 0.35;
  }
  window.addEventListener('mousemove', onMouseMove, { passive: true });

  // Resize Handler
  function onResize() {
    if (!container) return;
    const w = container.clientWidth || 500;
    const h = container.clientHeight || 500;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    windowHalfX = window.innerWidth / 2;
    windowHalfY = window.innerHeight / 2;
  }
  window.addEventListener('resize', onResize);

  // ── 5. Render Loop ──
  let clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const delta = clock.getDelta();
    const elapsedTime = clock.getElapsedTime();

    // Smooth Mouse Spring Damping
    brainGroup.rotation.y += (targetRotationY - brainGroup.rotation.y) * 0.05 + 0.003;
    brainGroup.rotation.x += (targetRotationX - brainGroup.rotation.x) * 0.05;

    // Gentle Orbital & Core Rotation
    innerMesh.rotation.y -= 0.004;
    innerMesh.rotation.x += 0.002;

    ring1.rotation.y += 0.006;
    ring2.rotation.y -= 0.005;

    // Heartbeat Pulse on Inner Core
    const pulse = 1 + Math.sin(elapsedTime * 2.2) * 0.045;
    innerMesh.scale.set(pulse, pulse, pulse);
    corePoints.scale.set(pulse, pulse, pulse);

    // Update Synaptic Line Connections dynamically
    let lineIdx = 0;
    const posArr = particlesGeo.attributes.position.array;
    const maxDist = 32;

    for (let i = 0; i < particleCount; i++) {
      // Gentle jitter/orbit of particles
      const i3 = i * 3;
      posArr[i3] += particleVelocities[i].x;
      posArr[i3 + 1] += particleVelocities[i].y;
      posArr[i3 + 2] += particleVelocities[i].z;

      // Keep particles inside bounding sphere radius
      const currentDist = Math.sqrt(posArr[i3] ** 2 + posArr[i3 + 1] ** 2 + posArr[i3 + 2] ** 2);
      if (currentDist > radius + 15 || currentDist < radius - 15) {
        particleVelocities[i].x *= -1;
        particleVelocities[i].y *= -1;
        particleVelocities[i].z *= -1;
      }

      // Connect near neighbors
      for (let j = i + 1; j < particleCount; j++) {
        const j3 = j * 3;
        const dx = posArr[i3] - posArr[j3];
        const dy = posArr[i3 + 1] - posArr[j3 + 1];
        const dz = posArr[i3 + 2] - posArr[j3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < maxDist && lineIdx < maxConnections) {
          const alpha = 1.0 - dist / maxDist;

          linePositions[lineIdx * 6] = posArr[i3];
          linePositions[lineIdx * 6 + 1] = posArr[i3 + 1];
          linePositions[lineIdx * 6 + 2] = posArr[i3 + 2];

          linePositions[lineIdx * 6 + 3] = posArr[j3];
          linePositions[lineIdx * 6 + 4] = posArr[j3 + 1];
          linePositions[lineIdx * 6 + 5] = posArr[j3 + 2];

          // Teal gradient line colors (0.2, 0.72, 0.65)
          lineColors[lineIdx * 6] = 0.20 * alpha;
          lineColors[lineIdx * 6 + 1] = 0.72 * alpha;
          lineColors[lineIdx * 6 + 2] = 0.65 * alpha;

          lineColors[lineIdx * 6 + 3] = 0.13 * alpha;
          lineColors[lineIdx * 6 + 4] = 0.79 * alpha;
          lineColors[lineIdx * 6 + 5] = 0.68 * alpha;

          lineIdx++;
        }
      }
    }

    linesGeo.setDrawRange(0, lineIdx * 2);
    linesGeo.attributes.position.needsUpdate = true;
    linesGeo.attributes.color.needsUpdate = true;
    particlesGeo.attributes.position.needsUpdate = true;

    renderer.render(scene, camera);
  }

  animate();
})();
