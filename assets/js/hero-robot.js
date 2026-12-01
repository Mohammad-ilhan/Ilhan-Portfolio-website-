/**
 * 3D Tactical AI Scout Robot / Autonomous Agent (Three.js WebGL)
 * Designed for Mohammad Ilhan's Portfolio (Clean Luxury Teal #34b7a7)
 * Inspired by tactical scout robotics with angular silhouette, asymmetric antennas, and glowing optics.
 * Features:
 * - Interactive Entrance Greeting ("Hii!" Wave on load / enter with cute expression & straight gaze)
 * - Real-time Head & Eye Gaze Cursor Tracking relative to robot screen coordinates
 * - Continuous viewport & scroll position gaze awareness
 * - Drag-to-rotate pedestal interaction
 * - Natural breathing & mechanical micro-animations
 * - Clean armor plating (zero text, zero logos)
 * - 100% responsive with zero external CDN dependencies
 */

(function () {
  'use strict';

  const container = document.getElementById('hero-brain-canvas-container');
  if (!container || typeof THREE === 'undefined') return;

  // Clear previous canvas if any
  container.innerHTML = '';

  // ── Scene, Camera & WebGL Renderer ──
  const scene = new THREE.Scene();
  let width = container.clientWidth || 520;
  let height = container.clientHeight || 520;

  const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 1000);
  camera.position.set(0, 4, 182);
  camera.lookAt(0, -7, 0);

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0); // 100% transparent background
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  // ── High-End Studio Lighting ──
  // Ambient Soft Fill
  const ambientLight = new THREE.AmbientLight(0xffffff, 1.15);
  scene.add(ambientLight);

  // Key Studio Light (Upper Right Front)
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
  keyLight.position.set(50, 75, 70);
  scene.add(keyLight);

  // Rim Light (Teal Highlight from Behind-Left)
  const rimLight = new THREE.DirectionalLight(0x34b7a7, 1.6);
  rimLight.position.set(-65, 55, -45);
  scene.add(rimLight);

  // Secondary Front Soft Fill
  const fillLight = new THREE.DirectionalLight(0xd9e2ec, 0.6);
  fillLight.position.set(0, -30, 60);
  scene.add(fillLight);

  // Teal Underglow (accents the plinth and lower mechanical joints)
  const underGlow = new THREE.PointLight(0x20c997, 2.2, 130);
  underGlow.position.set(0, -42, 25);
  scene.add(underGlow);

  // Visor Eye Optics Glow (Casts real-time cyan light on chest/visor)
  const eyeLight = new THREE.PointLight(0x14ffe9, 2.4, 48);
  eyeLight.position.set(0, 26, 26);
  scene.add(eyeLight);

  // ── Luxury Tech Materials Palette ──
  // 1. Titanium / Gunmetal Structural Chassis
  const chassisMetal = new THREE.MeshStandardMaterial({
    color: 0x222834,
    metalness: 0.88,
    roughness: 0.32
  });

  // 2. Dark Iron Mechanical Joints & Bearings
  const darkJointMetal = new THREE.MeshStandardMaterial({
    color: 0x141820,
    metalness: 0.92,
    roughness: 0.22
  });

  // 3. Polished Chrome Piston Rods & Cylinders
  const chromePiston = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    metalness: 0.96,
    roughness: 0.1
  });

  // 4. Clean Platinum White / Silver Armor Plates
  const platinumArmor = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    metalness: 0.45,
    roughness: 0.28
  });

  // 5. Signature Teal Armor Accent Plates (#34b7a7 - Pure Luxury Tech)
  const tealArmor = new THREE.MeshStandardMaterial({
    color: 0x229688,
    metalness: 0.58,
    roughness: 0.32,
    emissive: 0x115047,
    emissiveIntensity: 0.22
  });

  // 6. Glowing Cyan/Teal Eye Optics & Sensor Crystals
  const glowingCyan = new THREE.MeshBasicMaterial({
    color: 0x14ffe9
  });

  // 7. Recessed Visor Socket Tinted Glass
  const visorDarkMat = new THREE.MeshStandardMaterial({
    color: 0x070c10,
    metalness: 0.95,
    roughness: 0.1
  });

  // ── Robot Model Root ──
  const robotRoot = new THREE.Group();
  robotRoot.position.set(0, 0, 0);
  scene.add(robotRoot);

  // =========================================================================
  // A. Plinth Pedestal Platform (Clean Architectural Stage)
  // =========================================================================
  const plinthGroup = new THREE.Group();
  plinthGroup.position.set(0, -55, 0);
  robotRoot.add(plinthGroup);

  // Main Plinth Block (Dark Slate/Titanium)
  const plinthBaseGeo = new THREE.BoxGeometry(48, 8, 42);
  const plinthBaseMat = new THREE.MeshStandardMaterial({
    color: 0x1e2430,
    metalness: 0.85,
    roughness: 0.35
  });
  const plinthBase = new THREE.Mesh(plinthBaseGeo, plinthBaseMat);
  plinthGroup.add(plinthBase);

  // Plinth Top Stepped Plate (Brushed Platinum)
  const plinthTopGeo = new THREE.BoxGeometry(45, 1.2, 39);
  const plinthTop = new THREE.Mesh(plinthTopGeo, platinumArmor);
  plinthTop.position.set(0, 4.2, 0);
  plinthGroup.add(plinthTop);

  // Glowing Signature Teal Plinth Seam
  const plinthSeamGeo = new THREE.BoxGeometry(46, 0.4, 40);
  const plinthSeamMat = new THREE.MeshBasicMaterial({ color: 0x34b7a7 });
  const plinthSeam = new THREE.Mesh(plinthSeamGeo, plinthSeamMat);
  plinthSeam.position.set(0, 3.5, 0);
  plinthGroup.add(plinthSeam);

  // Subtle Contact Shadow Disc
  const shadowGeo = new THREE.CylinderGeometry(20, 20, 0.1, 32);
  const shadowMat = new THREE.MeshBasicMaterial({
    color: 0x050a0f,
    transparent: true,
    opacity: 0.45
  });
  const contactShadow = new THREE.Mesh(shadowGeo, shadowMat);
  contactShadow.position.set(0, 4.85, 0);
  plinthGroup.add(contactShadow);

  // =========================================================================
  // B. Pelvis Core & Lower Body Assembly
  // =========================================================================
  const pelvisGroup = new THREE.Group();
  pelvisGroup.position.set(0, -6, 0);
  robotRoot.add(pelvisGroup);

  // Central Pelvis Gearbox Core
  const pelvisCoreGeo = new THREE.BoxGeometry(15, 9, 11);
  const pelvisCore = new THREE.Mesh(pelvisCoreGeo, darkJointMetal);
  pelvisGroup.add(pelvisCore);

  // Front Groin Tactical Armor Plate (Teal)
  const groinPlateGeo = new THREE.BoxGeometry(9, 8, 12);
  const groinPlate = new THREE.Mesh(groinPlateGeo, tealArmor);
  groinPlate.position.set(0, -1, 1);
  pelvisGroup.add(groinPlate);

  // Leg Builder (Tactical Mech Stance)
  function buildLeg(isLeft) {
    const leg = new THREE.Group();
    const side = isLeft ? -1 : 1;
    leg.position.set(side * 9.5, -4.5, 0);

    // Hip Ball & Socket Joint
    const hip = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.2, 5.5, 16), darkJointMetal);
    hip.rotation.z = Math.PI / 2;
    leg.add(hip);

    // Upper Leg (Thigh Chassis)
    const thighChassis = new THREE.Mesh(new THREE.BoxGeometry(6.5, 17, 7.5), chassisMetal);
    thighChassis.position.set(0, -8.5, 0);
    leg.add(thighChassis);

    // Front Thigh Armor Plate (Teal Accent)
    const thighPlate = new THREE.Mesh(new THREE.BoxGeometry(7, 13.5, 3.5), tealArmor);
    thighPlate.position.set(0, -8, 4);
    leg.add(thighPlate);

    // Knee Rotational Joint
    const kneeJoint = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 3.8, 6.5, 16), darkJointMetal);
    kneeJoint.rotation.z = Math.PI / 2;
    kneeJoint.position.set(0, -18, 0);
    leg.add(kneeJoint);

    // Knee Cap Protector (Platinum Silver)
    const kneeCap = new THREE.Mesh(new THREE.BoxGeometry(6.2, 6, 3.5), platinumArmor);
    kneeCap.position.set(0, -18, 3.8);
    leg.add(kneeCap);

    // Lower Leg (Shin Chassis)
    const shinChassis = new THREE.Mesh(new THREE.BoxGeometry(6, 19, 7), chassisMetal);
    shinChassis.position.set(0, -28.5, 0);
    leg.add(shinChassis);

    // Front Shin Guard (Platinum Silver)
    const shinPlate = new THREE.Mesh(new THREE.BoxGeometry(6.4, 15, 2.8), platinumArmor);
    shinPlate.position.set(0, -28.5, 3.8);
    leg.add(shinPlate);

    // Rear Calf Hydraulic Cylinder
    const calfPiston = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 13, 12), chromePiston);
    calfPiston.position.set(0, -28, -3.8);
    leg.add(calfPiston);

    // Ankle Joint
    const ankle = new THREE.Mesh(new THREE.SphereGeometry(3, 14, 14), darkJointMetal);
    ankle.position.set(0, -38, 0);
    leg.add(ankle);

    // Articulated Tactical Mech Foot
    const footBase = new THREE.Mesh(new THREE.BoxGeometry(7.5, 4, 16), darkJointMetal);
    footBase.position.set(0, -40.5, 2.5);
    leg.add(footBase);

    // Split Toe Armor Plates (Teal)
    const toeL = new THREE.Mesh(new THREE.BoxGeometry(3.2, 3, 6.5), tealArmor);
    toeL.position.set(-1.8, -40.7, 8.5);
    leg.add(toeL);

    const toeR = new THREE.Mesh(new THREE.BoxGeometry(3.2, 3, 6.5), tealArmor);
    toeR.position.set(1.8, -40.7, 8.5);
    leg.add(toeR);

    return leg;
  }

  const leftLeg = buildLeg(true);
  const rightLeg = buildLeg(false);
  pelvisGroup.add(leftLeg);
  pelvisGroup.add(rightLeg);

  // =========================================================================
  // C. Spine Column & Waist Hydraulics
  // =========================================================================
  const spineGroup = new THREE.Group();
  spineGroup.position.set(0, 0, 0);
  robotRoot.add(spineGroup);

  // Articulated Spine Column
  const spineColumn = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 4.8, 14, 16), darkJointMetal);
  spineColumn.position.set(0, 6, -1);
  spineGroup.add(spineColumn);

  // Dual Waist Hydraulic Pistons
  const pistonL = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 11, 12), chromePiston);
  pistonL.position.set(-5.8, 6, 2);
  pistonL.rotation.z = -0.15;
  spineGroup.add(pistonL);

  const pistonR = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 11, 12), chromePiston);
  pistonR.position.set(5.8, 6, 2);
  pistonR.rotation.z = 0.15;
  spineGroup.add(pistonR);

  // =========================================================================
  // D. Torso & Chest Plating (Tactical Scout Style)
  // =========================================================================
  const torsoGroup = new THREE.Group();
  torsoGroup.position.set(0, 11, 0);
  spineGroup.add(torsoGroup);

  // Inner Core Chassis
  const torsoCore = new THREE.Mesh(new THREE.BoxGeometry(21, 20, 15), chassisMetal);
  torsoCore.position.set(0, 5, 0);
  torsoGroup.add(torsoCore);

  // Main Angular Chest Armor Plate (Teal - STRICTLY NO TEXT / NO LOGOS)
  const chestPlateGeo = new THREE.BoxGeometry(23, 12.5, 5.5);
  const chestPlate = new THREE.Mesh(chestPlateGeo, tealArmor);
  chestPlate.position.set(0, 8.5, 8.2);
  chestPlate.rotation.x = -0.12;
  torsoGroup.add(chestPlate);

  // Center Heat Sink / Vent Slats (Platinum Silver)
  const ventGeo = new THREE.BoxGeometry(11, 4, 2);
  const centerVent = new THREE.Mesh(ventGeo, platinumArmor);
  centerVent.position.set(0, 9, 10.8);
  centerVent.rotation.x = -0.12;
  torsoGroup.add(centerVent);

  // Lower Abdominal Tech Plate
  const abPlate = new THREE.Mesh(new THREE.BoxGeometry(16, 6, 3.5), platinumArmor);
  abPlate.position.set(0, 1, 7.8);
  torsoGroup.add(abPlate);

  // Shoulder Pauldrons / Armor Guards (Angled Wings)
  function buildShoulderArmor(isLeft) {
    const sGroup = new THREE.Group();
    const side = isLeft ? -1 : 1;
    sGroup.position.set(side * 17, 13, 0);

    const guardBase = new THREE.Mesh(new THREE.BoxGeometry(9.5, 2.8, 14), tealArmor);
    guardBase.rotation.z = side * -0.24;
    sGroup.add(guardBase);

    const guardTrim = new THREE.Mesh(new THREE.BoxGeometry(10, 1.4, 12), platinumArmor);
    guardTrim.position.set(0, 1.6, 0);
    guardTrim.rotation.z = side * -0.24;
    sGroup.add(guardTrim);

    return sGroup;
  }
  torsoGroup.add(buildShoulderArmor(true));
  torsoGroup.add(buildShoulderArmor(false));

  // Left-Shoulder Mounted Sensor / Comms Pod (Signature Scout Feature)
  const commsPod = new THREE.Mesh(new THREE.BoxGeometry(5.2, 7.5, 5.5), darkJointMetal);
  commsPod.position.set(-10.5, 17.5, -3.5);
  torsoGroup.add(commsPod);

  const commsAntenna = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 8, 8), chromePiston);
  commsAntenna.position.set(-10.5, 22.5, -3.5);
  torsoGroup.add(commsAntenna);

  // =========================================================================
  // E. Articulated Arms & Hands (Open Palm High "Hii! 👋" Wave)
  // =========================================================================
  function buildArm(isLeft) {
    const arm = new THREE.Group();
    const side = isLeft ? -1 : 1;
    arm.position.set(side * 15.5, 11, 0);

    // Shoulder Sphere Joint
    const shoulderJoint = new THREE.Mesh(new THREE.SphereGeometry(4.2, 16, 16), darkJointMetal);
    arm.add(shoulderJoint);

    // Upper Arm (Bicep Chassis)
    const bicepChassis = new THREE.Mesh(new THREE.BoxGeometry(5.5, 15, 6), chassisMetal);
    bicepChassis.position.set(side * 2.2, -7.5, 0);
    arm.add(bicepChassis);

    // Outer Bicep Armor Guard (Teal)
    const bicepPlate = new THREE.Mesh(new THREE.BoxGeometry(2.8, 11, 6.2), tealArmor);
    bicepPlate.position.set(side * 4.8, -7.5, 0);
    arm.add(bicepPlate);

    // Forearm Group (Articulated at Elbow Joint for Waving)
    const forearmGroup = new THREE.Group();
    forearmGroup.position.set(side * 2.2, -16.5, 0);
    arm.add(forearmGroup);

    // Elbow Joint (at origin of forearmGroup)
    const elbowJoint = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.2, 5.5, 16), darkJointMetal);
    elbowJoint.rotation.x = Math.PI / 2;
    forearmGroup.add(elbowJoint);

    // Forearm Chassis
    const forearmChassis = new THREE.Mesh(new THREE.BoxGeometry(5.6, 15, 5.8), chassisMetal);
    forearmChassis.position.set(0, -8.5, 0.8);
    forearmGroup.add(forearmChassis);

    // Forearm Armor Plate (Platinum)
    const forearmPlate = new THREE.Mesh(new THREE.BoxGeometry(6.0, 11.5, 2.6), platinumArmor);
    forearmPlate.position.set(0, -8.5, 3.4);
    forearmGroup.add(forearmPlate);

    // Hand Group (Articulated Wrist)
    const handGroup = new THREE.Group();
    handGroup.position.set(0, -17.5, 0.8);
    forearmGroup.add(handGroup);

    // Open Hand Palm Base (Faces forward +Z towards user)
    const handBase = new THREE.Mesh(new THREE.BoxGeometry(5.2, 5.2, 3.2), darkJointMetal);
    handGroup.add(handBase);

    // Open Waving Fingers (3 fingers pointing straight up)
    for (let f = -1; f <= 1; f++) {
      const finger = new THREE.Mesh(new THREE.BoxGeometry(1.1, 5.2, 1.4), chromePiston);
      finger.position.set(f * 1.5, -3.8, 0.2);
      handGroup.add(finger);
    }

    // Opposable Thumb (angles outward like an open waving hand 🖐️)
    const thumb = new THREE.Mesh(new THREE.BoxGeometry(1.1, 4.0, 1.3), chromePiston);
    thumb.position.set(side * -2.4, -2.4, 0.4);
    thumb.rotation.z = side * 0.55;
    handGroup.add(thumb);

    return { arm, forearmGroup, handGroup };
  }

  const leftArmData = buildArm(true);
  const rightArmData = buildArm(false);
  torsoGroup.add(leftArmData.arm);
  torsoGroup.add(rightArmData.arm);

  const leftArm = leftArmData.arm;
  const rightArm = rightArmData.arm;
  const rightForearm = rightArmData.forearmGroup;
  const rightHand = rightArmData.handGroup;

  // =========================================================================
  // F. Neck Hydraulic Actuator
  // =========================================================================
  const neckGroup = new THREE.Group();
  neckGroup.position.set(0, 16.5, 0);
  torsoGroup.add(neckGroup);

  const neckCore = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 4.2, 8, 16), darkJointMetal);
  neckCore.position.set(0, 2.5, 0);
  neckGroup.add(neckCore);

  const neckPistonL = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 7, 8), chromePiston);
  neckPistonL.position.set(-3.2, 2.5, 2.2);
  neckGroup.add(neckPistonL);

  const neckPistonR = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 7, 8), chromePiston);
  neckPistonR.position.set(3.2, 2.5, 2.2);
  neckGroup.add(neckPistonR);

  // =========================================================================
  // G. Tactical Robot Head (Tracks Cursor Gaze in Real-Time!)
  // =========================================================================
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 7.5, 0);
  neckGroup.add(headGroup);

  // Main Angular Tactical Helmet
  const helmetGeo = new THREE.BoxGeometry(14.5, 13, 14.5);
  const helmetMesh = new THREE.Mesh(helmetGeo, chassisMetal);
  helmetMesh.position.set(0, 4.8, 0);
  headGroup.add(helmetMesh);

  // Top Brow Visor Hood (Platinum)
  const browPlate = new THREE.Mesh(new THREE.BoxGeometry(15, 3.2, 10.5), platinumArmor);
  browPlate.position.set(0, 10.5, 1);
  headGroup.add(browPlate);

  // Deep Recessed Dark Visor Socket
  const visorSocket = new THREE.Mesh(new THREE.BoxGeometry(12.8, 5.2, 2.8), visorDarkMat);
  visorSocket.position.set(0, 5.8, 6.8);
  headGroup.add(visorSocket);

  // Glowing Cyan/Teal Dual Eye Optics (Exact Scout Optics)
  const eyeL = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2, 1.4), glowingCyan);
  eyeL.position.set(-3.6, 6, 8);
  headGroup.add(eyeL);

  const eyeR = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2, 1.4), glowingCyan);
  eyeR.position.set(3.6, 6, 8);
  headGroup.add(eyeR);

  // Chin Guard Armor Plate (Teal)
  const chinGuard = new THREE.Mesh(new THREE.BoxGeometry(9.5, 3.8, 5.2), tealArmor);
  chinGuard.position.set(0, 0.4, 6.2);
  headGroup.add(chinGuard);

  // Circular Ear Drums (Mechanical Cylinders on both sides)
  const earL = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.2, 2.8, 24), darkJointMetal);
  earL.rotation.z = Math.PI / 2;
  earL.position.set(-8.2, 5.2, 0);
  headGroup.add(earL);

  const earR = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.2, 2.8, 24), darkJointMetal);
  earR.rotation.z = Math.PI / 2;
  earR.position.set(8.2, 5.2, 0);
  headGroup.add(earR);

  // Asymmetric Antennas (Signature Feature from Reference Image!)
  // Left: Tilted Blade Fin with Teal Armor Casing
  const antFinGroup = new THREE.Group();
  antFinGroup.position.set(-9.2, 9, -1.8);
  antFinGroup.rotation.z = -0.42;
  antFinGroup.rotation.x = -0.32;
  headGroup.add(antFinGroup);

  const antBlade = new THREE.Mesh(new THREE.BoxGeometry(1.6, 13.5, 3.8), tealArmor);
  antBlade.position.set(0, 6.8, 0);
  antFinGroup.add(antBlade);

  // Right: Slender Tactical Rod with Glowing Sensor Beacon
  const antRodGroup = new THREE.Group();
  antRodGroup.position.set(7.2, 10.5, -2.8);
  antRodGroup.rotation.z = 0.12;
  headGroup.add(antRodGroup);

  const antRod = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 15, 12), chromePiston);
  antRod.position.set(0, 7.5, 0);
  antRodGroup.add(antRod);

  const antTip = new THREE.Mesh(new THREE.SphereGeometry(1.3, 12, 12), glowingCyan);
  antTip.position.set(0, 15.5, 0);
  antRodGroup.add(antTip);

  // =========================================================================
  // H. Entrance Greeting ("Hii!" Wave) & Gaze Tracking
  // =========================================================================
  let targetHeadRotY = 0;
  let targetHeadRotX = 0;
  let targetTorsoRotY = 0;

  // Track cursor position for continuous scroll updates
  let lastClientX = window.innerWidth * 0.42;
  let lastClientY = window.innerHeight * 0.45;

  // Orbit rotation controls
  let isDragging = false;
  let previousMouseX = 0;
  let pedestalRotY = 0;
  let pedestalRotVelocity = 0;

  // Entrance Greeting ("Hii!" Wave) state
  let greetingTime = 0;
  let isGreeting = true; // Automatically triggers when entering page!

  function triggerGreetingWave() {
    greetingTime = 0;
    isGreeting = true;
  }

  // Update target gaze based on client coordinates & scroll viewport
  function updateTargetGaze(clientX, clientY) {
    lastClientX = clientX;
    lastClientY = clientY;

    const rect = container.getBoundingClientRect();
    // Robot head is roughly at upper 35% of the container
    const robotHeadScreenX = rect.left + rect.width * 0.5;
    const robotHeadScreenY = rect.top + rect.height * 0.35;

    // Relative offset normalized against viewport width/height
    const dx = (clientX - robotHeadScreenX) / (window.innerWidth * 0.55);
    const dy = (clientY - robotHeadScreenY) / (window.innerHeight * 0.55);

    // Smooth clamped rotation angles
    targetHeadRotY = Math.max(-0.85, Math.min(0.85, dx * 0.8)); // ~46 deg look range
    targetHeadRotX = Math.max(-0.45, Math.min(0.45, dy * 0.45)); // ~26 deg tilt range
    targetTorsoRotY = Math.max(-0.25, Math.min(0.25, dx * 0.22)); // subtle natural torso follow
  }

  // Window-wide mouse movement tracking
  window.addEventListener('mousemove', function (e) {
    updateTargetGaze(e.clientX, e.clientY);

    if (isDragging) {
      const deltaX = e.clientX - previousMouseX;
      pedestalRotVelocity = deltaX * 0.008;
      pedestalRotY += pedestalRotVelocity;
      previousMouseX = e.clientX;
    }
  }, { passive: true });

  // Continuous tracking on scroll (keeps gaze locked as user navigates page)
  window.addEventListener('scroll', function () {
    updateTargetGaze(lastClientX, lastClientY);
  }, { passive: true });

  // Touch support for tablets & smartphones
  window.addEventListener('touchmove', function (e) {
    if (e.touches && e.touches.length > 0) {
      const touch = e.touches[0];
      updateTargetGaze(touch.clientX, touch.clientY);

      if (isDragging) {
        const deltaX = touch.clientX - previousMouseX;
        pedestalRotVelocity = deltaX * 0.008;
        pedestalRotY += pedestalRotVelocity;
        previousMouseX = touch.clientX;
      }
    }
  }, { passive: true });

  // Drag & Click interaction on canvas container
  let dragStartTime = 0;
  container.addEventListener('mousedown', function (e) {
    isDragging = true;
    dragStartTime = Date.now();
    previousMouseX = e.clientX;
  });

  window.addEventListener('mouseup', function () {
    // If it was a quick click on canvas (not a prolonged drag), re-trigger the friendly "Hii!" wave!
    if (isDragging && Date.now() - dragStartTime < 250) {
      triggerGreetingWave();
    }
    isDragging = false;
  });

  container.addEventListener('touchstart', function (e) {
    if (e.touches && e.touches.length > 0) {
      isDragging = true;
      dragStartTime = Date.now();
      previousMouseX = e.touches[0].clientX;
    }
  }, { passive: true });

  window.addEventListener('touchend', function () {
    if (isDragging && Date.now() - dragStartTime < 250) {
      triggerGreetingWave();
    }
    isDragging = false;
  });

  // Responsive Resize
  function handleResize() {
    if (!container) return;
    width = container.clientWidth || 520;
    height = container.clientHeight || 520;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  }
  window.addEventListener('resize', handleResize);

  // Initialize initial gaze
  updateTargetGaze(lastClientX, lastClientY);

  // =========================================================================
  // I. Animation Loop (60 FPS Smooth Render)
  // =========================================================================
  const clock = new THREE.Clock();
  let blinkTimer = 0;
  let isBlinking = false;

  function animate() {
    requestAnimationFrame(animate);

    const delta = clock.getDelta();
    const time = clock.getElapsedTime();

    // 1. Inertial damping for pedestal drag-to-rotate
    if (!isDragging) {
      pedestalRotVelocity *= 0.92;
      pedestalRotY += pedestalRotVelocity;
    }
    robotRoot.rotation.y = pedestalRotY;

    // 2. Entrance Greeting ("Hii! 👋" Wave Animation with Genuine Hand Wave & Cute Expression)
    let greetingHeadNod = 0;
    let greetingHeadTiltZ = 0;
    let eyeBoost = 0;
    let eyeSmileAngle = 0;
    let eyeSmileScale = 1;
    let antWiggle = 0;

    if (isGreeting) {
      greetingTime += delta;

      if (greetingTime < 0.2) {
        // Initial pause so the robot is seen entering the scene
      } else if (greetingTime < 0.85) {
        // Phase 1: Lift arm HIGH up beside the head into open waving stance 👋
        const p = (greetingTime - 0.2) / 0.65;
        const s = p * p * (3 - 2 * p); // smoothstep

        // Shoulder: raises upper arm out to the right and up
        rightArm.rotation.z = 1.18 * s;
        rightArm.rotation.x = -0.10 * s;
        rightArm.rotation.y = 0;

        // Elbow: folds forearm straight UP towards the sky (parallel to helmet)
        rightForearm.rotation.z = 1.95 * s;
        rightForearm.rotation.x = 0;
        rightForearm.rotation.y = 0;

        // Hand: open palm facing straight forward towards the user
        rightHand.rotation.z = 0;
        rightHand.rotation.x = 0;
        rightHand.rotation.y = 0;

        // Cute expression: inquisitive head tilt & cheerful smiling eyes
        greetingHeadTiltZ = -0.15 * s;
        greetingHeadNod = -0.05 * s;
        eyeSmileAngle = 0.20 * s;
        eyeSmileScale = 1 + 0.25 * s;
        eyeBoost = 0.8 * s;
      } else if (greetingTime < 2.65) {
        // Phase 2: Active "Hii! 👋" Waving Gesture (Pure side-to-side friendly wave, NO shooing/flicking!)
        const wTime = greetingTime - 0.85;
        const wCycle = Math.sin(wTime * 7.2); // ~2.2 friendly, joyful wave cycles

        // Upper arm stays lifted high beside the shoulder
        rightArm.rotation.z = 1.18;
        rightArm.rotation.x = -0.10;
        rightArm.rotation.y = 0;

        // Forearm pivots side-to-side at elbow (Tilt Left <-> Tilt Right)
        rightForearm.rotation.z = 1.95 + wCycle * 0.18;
        rightForearm.rotation.x = 0;
        rightForearm.rotation.y = 0;

        // Hand & Wrist tilts side-to-side in rhythm with palm facing viewer (unmistakable "Hii! 👋")
        rightHand.rotation.z = wCycle * 0.28;
        rightHand.rotation.x = 0;
        rightHand.rotation.y = 0;

        // Cute expression: tilted head, friendly rhythmic nodding, cheerful eyes
        greetingHeadTiltZ = -0.15;
        greetingHeadNod = -0.05 + Math.sin(wTime * 3.6) * 0.035;
        eyeSmileAngle = 0.20;
        eyeSmileScale = 1.25;
        eyeBoost = 1.0 + Math.sin(wTime * 5.0) * 0.4;
        antWiggle = Math.sin(wTime * 7.2) * 0.08;
      } else if (greetingTime < 3.4) {
        // Phase 3: Lower arm smoothly back down to resting position
        const p = (greetingTime - 2.65) / 0.75;
        const s = 1 - (p * p * (3 - 2 * p)); // smoothstep reverse

        rightArm.rotation.z = 1.18 * s;
        rightArm.rotation.x = -0.10 * s;
        rightArm.rotation.y = 0;

        rightForearm.rotation.z = 1.95 * s;
        rightForearm.rotation.x = 0;
        rightForearm.rotation.y = 0;

        rightHand.rotation.z = 0;
        rightHand.rotation.x = 0;
        rightHand.rotation.y = 0;

        greetingHeadTiltZ = -0.15 * s;
        greetingHeadNod = -0.05 * s;
        eyeSmileAngle = 0.20 * s;
        eyeSmileScale = 1 + 0.25 * s;
        eyeBoost = 0.5 * s;
      } else {
        // Phase 4: Greeting complete, arm at rest
        isGreeting = false;
        rightArm.rotation.set(0, 0, 0);
        rightForearm.rotation.set(0, 0, 0);
        rightHand.rotation.set(0, 0, 0);
      }
    }

    // 3. Cute Eye Expression & Playful Double-Blink
    eyeL.rotation.z = eyeSmileAngle;
    eyeR.rotation.z = -eyeSmileAngle;

    let blinkScaleY = 1;
    // Playful double-blink during greeting ramp-up (at 0.55-0.66s and 0.78-0.88s)
    if (isGreeting && ((greetingTime > 0.55 && greetingTime < 0.66) || (greetingTime > 0.78 && greetingTime < 0.88))) {
      blinkScaleY = 0.08;
    } else if (isBlinking) {
      blinkScaleY = 0.08;
    }

    eyeL.scale.set(eyeSmileScale, eyeSmileScale * blinkScaleY, 1);
    eyeR.scale.set(eyeSmileScale, eyeSmileScale * blinkScaleY, 1);

    // Antenna perk/wiggle
    antRodGroup.rotation.z = 0.12 + antWiggle;
    antTip.scale.set(1 + antWiggle * 2.2, 1 + antWiggle * 2.2, 1 + antWiggle * 2.2);

    // 4. Smooth Head & Torso Gaze Interpolation
    // WHILE GREETING: LOCK GAZE STRAIGHT FORWARD ("Samne") at user with cute expression!
    const effectiveTargetHeadY = isGreeting ? 0 : targetHeadRotY;
    const effectiveTargetHeadX = isGreeting ? 0 : targetHeadRotX;
    const effectiveTargetTorsoY = isGreeting ? 0 : targetTorsoRotY;

    headGroup.rotation.y += (effectiveTargetHeadY - headGroup.rotation.y) * 0.085;
    headGroup.rotation.x += (effectiveTargetHeadX + greetingHeadNod - headGroup.rotation.x) * 0.085;
    headGroup.rotation.z += (greetingHeadTiltZ - headGroup.rotation.z) * 0.085;
    torsoGroup.rotation.y += (effectiveTargetTorsoY - torsoGroup.rotation.y) * 0.04;

    // 5. Natural Breathing & Idle Sway
    const breathRate = isGreeting ? 2.4 : 1.8;
    const breath = Math.sin(time * breathRate);
    chestPlate.position.z = 8.2 + breath * 0.3;
    torsoGroup.position.y = 11 + breath * 0.35;

    // Natural Left Arm Sway (and Right Arm when not waving)
    leftArm.rotation.x = Math.sin(time * 1.2) * 0.035;
    if (!isGreeting) {
      rightArm.rotation.x = -Math.sin(time * 1.2) * 0.035;
    }

    // 6. Optical Lighting Pulse
    const eyePulse = 2.0 + Math.sin(time * 3.2) * 0.45 + eyeBoost;
    eyeLight.intensity = eyePulse;
    underGlow.intensity = 2.0 + Math.sin(time * 2.5) * 0.4;

    // 7. Periodic Sensor Eye Blink / Scan Cycle (when idle)
    if (!isGreeting) {
      blinkTimer += delta;
      if (blinkTimer > 3.8 && !isBlinking) {
        isBlinking = true;
        setTimeout(function () {
          isBlinking = false;
          blinkTimer = 0;
        }, 110);
      }
    }

    renderer.render(scene, camera);
  }

  animate();
})();
