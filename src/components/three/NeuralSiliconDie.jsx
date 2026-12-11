import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { useTheme } from '../../context/ThemeContext';

function createContactShadowTexture(isDark) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.08,
    size / 2,
    size / 2,
    size * 0.5,
  );
  if (isDark) {
    grad.addColorStop(0, 'rgba(59, 130, 246, 0.28)');
    grad.addColorStop(0.45, 'rgba(0, 0, 0, 0.45)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  } else {
    grad.addColorStop(0, 'rgba(9, 9, 11, 0.22)');
    grad.addColorStop(0.45, 'rgba(37, 99, 235, 0.1)');
    grad.addColorStop(1, 'rgba(9, 9, 11, 0)');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function clamp01(v) {
  return Math.min(Math.max(v, 0), 1);
}

function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/**
 * Apple M-Series Neural Silicon Die — 4-Phase Storytelling & Portal Dive:
 *   Phase 0 (0.00–0.16): Assembled floating precision silicon package
 *   Phase 1 (0.16–0.40): Optical glass lifts, substrate drops, circuit traces ignite
 *   Phase 2 (0.40–0.64): 4 corner compute chiplets fan out + EM wave rings pulse
 *   Phase 3 (0.64–0.84): Chiplets & rings align into a luminous vertical Portal Aperture + particle vortex
 *   Phase 4 (0.84–1.00): Camera surges smoothly through the glowing portal into the portfolio
 */
export default function NeuralSiliconDie({ scrollProgress, className = '' }) {
  const containerRef = useRef(null);
  const { theme } = useTheme();
  const [fallback, setFallback] = useState(false);

  const pointerRef = useRef({
    nx: 0,
    ny: 0,
    dragging: false,
    lastX: 0,
    dragRot: 0,
  });
  const scrollValRef = useRef(0);

  useEffect(() => {
    if (!scrollProgress || typeof scrollProgress.on !== 'function') return;
    scrollValRef.current = scrollProgress.get();
    return scrollProgress.on('change', (latest) => {
      scrollValRef.current = latest;
    });
  }, [scrollProgress]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return;
    }

    const isDark = theme === 'dark';

    THREE.ColorManagement.enabled = true;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = isDark ? 1.2 : 1.1;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(Math.max(el.clientWidth, 1), Math.max(el.clientHeight, 1));
    renderer.setClearColor(0x000000, 0);

    renderer.domElement.setAttribute('role', 'img');
    renderer.domElement.setAttribute(
      'aria-label',
      'Interactive 3D Neural Silicon Die storytelling portal. Drag to inspect or scroll to travel through the architecture.',
    );

    el.innerHTML = '';
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      36,
      Math.max(el.clientWidth, 1) / Math.max(el.clientHeight, 1),
      0.08,
      60,
    );
    camera.position.set(0, 2.55, 6.25);
    camera.lookAt(0, 0.04, 0);

    // Local HDR Studio Reflections (zero external fetches)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const accentHex = isDark ? 0x3b82f6 : 0x2563eb;
    const brightBlueHex = isDark ? 0x93c5fd : 0x60a5fa;

    scene.add(new THREE.AmbientLight(0xffffff, isDark ? 0.55 : 0.85));

    const keyLight = new THREE.DirectionalLight(0xffffff, isDark ? 1.85 : 2.15);
    keyLight.position.set(5, 8, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(isDark ? 0x93c5fd : 0xe0e7ff, 0.9);
    fillLight.position.set(-5, 3, 4);
    scene.add(fillLight);

    const coreLight = new THREE.PointLight(accentHex, isDark ? 5.5 : 3.5, 8);
    coreLight.position.set(0, 0.4, 0);
    scene.add(coreLight);

    const assembly = new THREE.Group();
    scene.add(assembly);

    // ─── Layer 1: Machined Carrier Substrate + 36 Instanced Contact Pins ───
    const substrateGroup = new THREE.Group();
    substrateGroup.position.y = -0.14;
    assembly.add(substrateGroup);

    const carrierMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0x181820 : 0xd4d4d8,
      metalness: isDark ? 0.86 : 0.78,
      roughness: isDark ? 0.24 : 0.22,
    });
    substrateGroup.add(new THREE.Mesh(new RoundedBoxGeometry(2.38, 0.16, 2.38, 4, 0.055), carrierMat));

    const trayMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0x0b0b10 : 0x18181b,
      metalness: 0.65,
      roughness: 0.3,
    });
    const trayMesh = new THREE.Mesh(new RoundedBoxGeometry(2.04, 0.06, 2.04, 3, 0.03), trayMat);
    trayMesh.position.y = 0.075;
    substrateGroup.add(trayMesh);

    const pinGeo = new THREE.BoxGeometry(0.065, 0.025, 0.14);
    const pinMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0xa1a1aa : 0x52525b,
      metalness: 0.95,
      roughness: 0.2,
    });
    const pinsPerSide = 9;
    const pinInstances = new THREE.InstancedMesh(pinGeo, pinMat, pinsPerSide * 4);
    const dummy = new THREE.Object3D();
    let pIdx = 0;
    const span = 1.68;
    for (let i = 0; i < pinsPerSide; i++) {
      const offset = -span / 2 + (i / (pinsPerSide - 1)) * span;
      [
        [offset, 0.088, 1.07, 0],
        [offset, 0.088, -1.07, 0],
        [1.07, 0.088, offset, Math.PI / 2],
        [-1.07, 0.088, offset, Math.PI / 2],
      ].forEach(([x, y, z, ry]) => {
        dummy.position.set(x, y, z);
        dummy.rotation.set(0, ry, 0);
        dummy.updateMatrix();
        pinInstances.setMatrixAt(pIdx++, dummy.matrix);
      });
    }
    pinInstances.instanceMatrix.needsUpdate = true;
    substrateGroup.add(pinInstances);

    // ─── Layer 2: Central Silicon Die + Cobalt & Silver Micro-Circuit Traces ───
    const dieGroup = new THREE.Group();
    dieGroup.position.y = 0.02;
    assembly.add(dieGroup);

    const siliconMat = new THREE.MeshPhysicalMaterial({
      color: isDark ? 0x101320 : 0x141824,
      metalness: 0.85,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });
    dieGroup.add(new THREE.Mesh(new RoundedBoxGeometry(1.24, 0.1, 1.24, 4, 0.03), siliconMat));

    const traceMat = new THREE.MeshStandardMaterial({
      color: accentHex,
      emissive: accentHex,
      emissiveIntensity: isDark ? 0.8 : 0.48,
      metalness: 0.8,
      roughness: 0.2,
    });
    const silverMat = new THREE.MeshStandardMaterial({
      color: isDark ? 0x71717a : 0xa1a1aa,
      metalness: 0.92,
      roughness: 0.22,
    });

    [-0.46, -0.23, 0, 0.23, 0.46].forEach((pos, idx) => {
      const mat = idx % 2 === 0 ? traceMat : silverMat;
      const hBar = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.014, 0.022), mat);
      hBar.position.set(0, -0.028, pos);
      dieGroup.add(hBar);
      const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.014, 1.88), mat);
      vBar.position.set(pos, -0.028, 0);
      dieGroup.add(vBar);
    });

    // ─── Layer 2.5: 4 Articulated Corner Compute Chiplets (Explode radially in Chapter 2) ───
    const chipletOffsets = [
      [-0.56, 0.11, -0.56],
      [0.56, 0.11, -0.56],
      [0.56, 0.11, 0.56],
      [-0.56, 0.11, 0.56],
    ];
    const chiplets = chipletOffsets.map(([cx, cy, cz]) => {
      const g = new THREE.Group();
      const body = new THREE.Mesh(new RoundedBoxGeometry(0.36, 0.075, 0.36, 3, 0.02), siliconMat);
      g.add(body);
      const rim = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(0.37, 0.08, 0.37)),
        new THREE.LineBasicMaterial({ color: accentHex, transparent: true, opacity: 0.72 }),
      );
      g.add(rim);
      g.position.set(cx, cy, cz);
      g.userData = { cx, cy, cz };
      assembly.add(g);
      return g;
    });

    // ─── Layer 3: Glowing Neural Core + Dual Compute Rings + EM Wave Rings ───
    const coreGroup = new THREE.Group();
    coreGroup.position.y = 0.25;
    assembly.add(coreGroup);

    const corePrismMat = new THREE.MeshPhysicalMaterial({
      color: accentHex,
      emissive: accentHex,
      emissiveIntensity: isDark ? 0.72 : 0.45,
      metalness: 0.35,
      roughness: 0.1,
      clearcoat: 1.0,
      iridescence: 0.85,
      iridescenceIOR: 1.38,
    });
    const corePrism = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), corePrismMat);
    coreGroup.add(corePrism);

    const coreCage = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.46, 0)),
      new THREE.LineBasicMaterial({
        color: brightBlueHex,
        transparent: true,
        opacity: isDark ? 0.8 : 0.58,
      }),
    );
    coreGroup.add(coreCage);

    const portalRingMat = new THREE.MeshStandardMaterial({
      color: brightBlueHex,
      emissive: accentHex,
      emissiveIntensity: isDark ? 0.65 : 0.35,
      metalness: 0.88,
      roughness: 0.15,
    });
    const orbitRingA = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.015, 16, 84), portalRingMat);
    orbitRingA.rotation.x = Math.PI / 2.25;
    coreGroup.add(orbitRingA);

    const orbitRingB = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.012, 16, 84), silverMat);
    orbitRingB.rotation.x = Math.PI / 1.85;
    orbitRingB.rotation.y = Math.PI / 5;
    coreGroup.add(orbitRingB);

    // Expanding EM / Portal Aperture Ring (wakes up during Chapter 2 & becomes the Portal Gate in Chapter 3–4!)
    const emRingMat = new THREE.MeshStandardMaterial({
      color: brightBlueHex,
      emissive: accentHex,
      emissiveIntensity: 1.1,
      transparent: true,
      opacity: 0,
      roughness: 0.12,
      metalness: 0.7,
    });
    const portalAperture = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.024, 16, 96), emRingMat);
    coreGroup.add(portalAperture);

    // ─── Layer 3.5: 110-Particle Cobalt Neural Vortex Cloud ───
    const particleCount = 110;
    const baseData = [];
    const livePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2 + (i % 7) * 0.37;
      const radius = 0.65 + (i % 11) * 0.11;
      const y = ((i % 13) - 6) * 0.06;
      const zTunnel = ((i % 15) - 7) * 0.32;
      baseData.push({ angle, radius, y, zTunnel });
      livePositions[i * 3] = Math.cos(angle) * radius;
      livePositions[i * 3 + 1] = y;
      livePositions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(livePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: brightBlueHex,
      size: 0.052,
      transparent: true,
      opacity: isDark ? 0.75 : 0.58,
      sizeAttenuation: true,
    });
    const particleCloud = new THREE.Points(particleGeo, particleMat);
    coreGroup.add(particleCloud);

    // ─── Layer 4: Refractive Optical Glass Encapsulation ───
    const glassLid = new THREE.Group();
    glassLid.position.y = 0.22;
    assembly.add(glassLid);

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: isDark ? 0xdbeafe : 0xffffff,
      roughness: 0.06,
      metalness: 0.02,
      transmission: 0.9,
      ior: 1.48,
      thickness: 0.85,
      transparent: true,
      opacity: 1,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      specularIntensity: 1.0,
      envMapIntensity: isDark ? 1.4 : 1.6,
      attenuationColor: new THREE.Color(isDark ? 0x93c5fd : 0xeff6ff),
      attenuationDistance: 2.8,
    });
    glassLid.add(new THREE.Mesh(new RoundedBoxGeometry(2.14, 0.46, 2.14, 5, 0.13), glassMat));

    const glassRim = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(2.12, 0.44, 2.12), 30),
      new THREE.LineBasicMaterial({
        color: isDark ? 0x60a5fa : 0x94a3b8,
        transparent: true,
        opacity: isDark ? 0.28 : 0.34,
      }),
    );
    glassLid.add(glassRim);

    // Soft Studio Floor Contact Shadow
    const shadowTex = createContactShadowTexture(isDark);
    let shadowMesh = null;
    if (shadowTex) {
      shadowMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(3.9, 3.9),
        new THREE.MeshBasicMaterial({
          map: shadowTex,
          transparent: true,
          depthWrite: false,
          opacity: 0.88,
        }),
      );
      shadowMesh.rotation.x = -Math.PI / 2;
      shadowMesh.position.y = -0.86;
      scene.add(shadowMesh);
    }

    let isVisible = true;
    let rafId = 0;

    const resizeObserver = new ResizeObserver(() => {
      if (!el) return;
      const w = Math.max(el.clientWidth, 1);
      const h = Math.max(el.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(el);

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.01 },
    );
    intersectionObserver.observe(el);

    const clock = new THREE.Clock();
    let smoothP = 0;

    const renderFrame = () => {
      rafId = window.requestAnimationFrame(renderFrame);
      if (!isVisible || document.hidden) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      const rawP = prefersReduced ? 0 : clamp01(scrollValRef.current);
      smoothP += (rawP - smoothP) * Math.min(dt * 7.5, 1);

      // Storytelling phase curves calibrated across the 640svh track
      const explodePhase = smoothstep(0.12, 0.56, smoothP); // Glass lifts, chiplets fan out
      const emPhase = smoothstep(0.36, 0.66, smoothP); // EM waves & circuit surge
      const portalPhase = smoothstep(0.60, 0.85, smoothP); // Rings align into vertical Portal Gate
      const divePhase = smoothstep(0.84, 1.0, smoothP); // Camera surges THROUGH the portal!

      // 1. Hardware layer separation (kept cleanly inside full-bleed viewport during Chapters 1–3)
      glassLid.position.y = 0.22 + explodePhase * 0.86 + divePhase * 0.75;
      glassLid.rotation.x = -explodePhase * 0.22;
      glassLid.rotation.z = explodePhase * 0.06;
      glassMat.opacity = 1 - portalPhase * 0.45;

      substrateGroup.position.y = -0.14 - explodePhase * 0.48 - divePhase * 0.5;
      dieGroup.position.y = 0.02 - explodePhase * 0.08;
      coreGroup.position.y = 0.25 + explodePhase * 0.24 - portalPhase * 0.2;

      // 2. Corner chiplets fan outward radially within frame, then orbit into the portal
      chiplets.forEach((chip, idx) => {
        const { cx, cy, cz } = chip.userData;
        const spread = 1 + explodePhase * 0.88 + portalPhase * 0.32;
        const lift = cy + explodePhase * (0.2 + (idx % 2) * 0.1);
        chip.position.set(cx * spread, lift, cz * spread);
        chip.rotation.y = explodePhase * 0.75 * (idx % 2 === 0 ? 1 : -1);
        chip.rotation.x = portalPhase * 0.45;
      });

      // 3. Portal Aperture & Rings align upright facing the viewer as we approach the Portal!
      const ringTargetX = THREE.MathUtils.lerp(Math.PI / 2.25, 0, portalPhase);
      orbitRingA.rotation.x = ringTargetX;
      orbitRingA.rotation.z = elapsed * (0.55 + portalPhase * 1.6);
      orbitRingA.scale.setScalar(1 + emPhase * 0.22 + portalPhase * 0.4);

      orbitRingB.rotation.x = THREE.MathUtils.lerp(Math.PI / 1.85, 0.12, portalPhase);
      orbitRingB.rotation.z = -elapsed * (0.38 + portalPhase * 1.2);
      orbitRingB.scale.setScalar(1 + emPhase * 0.18 + portalPhase * 0.36);

      portalAperture.scale.setScalar(0.85 + emPhase * 0.28 + portalPhase * 0.35 + divePhase * 0.65);
      portalAperture.rotation.z = -elapsed * 0.9;
      emRingMat.opacity = clamp01(emPhase * 0.65 + portalPhase * 0.45 - divePhase * 0.5);
      emRingMat.emissiveIntensity = 0.8 + portalPhase * 1.4;

      // Neural core intensifies during portal sequence then parts slightly for the dive
      corePrism.rotation.y = -elapsed * (0.65 + portalPhase * 1.4);
      corePrism.rotation.x = Math.sin(elapsed * 0.9) * 0.25;
      corePrism.scale.setScalar(1 + emPhase * 0.12 - divePhase * 0.55);
      corePrismMat.emissiveIntensity = (isDark ? 0.72 : 0.45) + portalPhase * 1.1;
      coreLight.intensity = (isDark ? 5.5 : 3.5) + portalPhase * 5.0;

      coreCage.rotation.y = elapsed * (0.35 + portalPhase * 0.9);
      coreCage.scale.setScalar(1 + explodePhase * 0.2 + portalPhase * 0.45);

      // 4. 3D Particle Cloud morphs from orbital halo -> star-tunnel vortex during Portal Dive
      const posAttr = particleGeo.getAttribute('position');
      for (let i = 0; i < particleCount; i++) {
        const b = baseData[i];
        const swirl = b.angle + elapsed * (0.16 + portalPhase * 0.75);
        const rad = b.radius * (1 + explodePhase * 0.62 + portalPhase * 0.45);
        const haloX = Math.cos(swirl) * rad;
        const haloY = b.y * (1 + explodePhase * 1.15) + Math.sin(elapsed * 1.4 + i) * 0.03;
        const haloZ = Math.sin(swirl) * rad;

        // Tunnel coordinates (facing camera along Z)
        const tunnelX = Math.cos(swirl) * (0.95 + (i % 7) * 0.2);
        const tunnelY = Math.sin(swirl) * (0.95 + (i % 7) * 0.2);
        const tunnelZ = ((b.zTunnel + elapsed * 1.8 * portalPhase + 3) % 6) - 3;

        posAttr.array[i * 3] = THREE.MathUtils.lerp(haloX, tunnelX, portalPhase);
        posAttr.array[i * 3 + 1] = THREE.MathUtils.lerp(haloY, tunnelY, portalPhase);
        posAttr.array[i * 3 + 2] = THREE.MathUtils.lerp(haloZ, tunnelZ, portalPhase);
      }
      posAttr.needsUpdate = true;
      particleMat.opacity = (isDark ? 0.65 : 0.5) + portalPhase * 0.35;

      // 5. Assembly orientation & Portal Camera Dive (unclipped framing throughout!)
      const floatY = prefersReduced ? 0 : Math.sin(elapsed * 1.15) * 0.045 * (1 - portalPhase);
      // Slight upward offset (+0.18) on arrival so chip floats cleanly centered between top headline & bottom CTAs
      assembly.position.y = floatY + THREE.MathUtils.lerp(0.12, 0.06, explodePhase);
      assembly.scale.setScalar(THREE.MathUtils.lerp(0.92, 1.02, explodePhase));

      const idleSpin = prefersReduced ? 0.6 : 0.52 + elapsed * 0.2;
      const desiredRotY =
        THREE.MathUtils.lerp(
          idleSpin + explodePhase * 1.4 + pointerRef.current.dragRot,
          Math.round((idleSpin + explodePhase * 1.4) / (Math.PI * 2)) * Math.PI * 2,
          portalPhase * 0.85,
        ) +
        pointerRef.current.nx * 0.3;
      const desiredRotX =
        THREE.MathUtils.lerp(0.16 + explodePhase * 0.12, 0.02, portalPhase) +
        pointerRef.current.ny * 0.16;

      assembly.rotation.y += (desiredRotY - assembly.rotation.y) * Math.min(dt * 6, 1);
      assembly.rotation.x += (desiredRotX - assembly.rotation.x) * Math.min(dt * 6, 1);

      // Camera starts wide (z=6.25 on desktop), pulls back cleanly on portrait phones so exploded view never clips, then surges through Portal!
      const aspect = camera.aspect || 1;
      const portraitPullback =
        aspect < 1 ? Math.min(4.2, (1 / Math.max(aspect, 0.42) - 1) * 3.1) * (1 - divePhase) : 0;
      const camY = THREE.MathUtils.lerp(2.55, 0.28, portalPhase);
      const camZ =
        6.25 + portraitPullback - explodePhase * 0.55 - portalPhase * 0.85 - divePhase * 4.2;
      camera.position.set(0, camY, Math.max(0.55, camZ));
      camera.lookAt(0, THREE.MathUtils.lerp(0.06, 0.18, portalPhase), 0);

      // Subtle warp FOV kick during portal entry
      const nextFov = 36 + portalPhase * 5 + divePhase * 16;
      if (Math.abs(camera.fov - nextFov) > 0.05) {
        camera.fov = nextFov;
        camera.updateProjectionMatrix();
      }

      if (shadowMesh) {
        shadowMesh.material.opacity = Math.max(0, 0.85 - explodePhase * 0.85);
      }

      renderer.render(scene, camera);
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      envTarget.dispose();
      if (shadowTex) shadowTex.dispose();
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === el) {
        el.removeChild(renderer.domElement);
      }
    };
  }, [theme]);

  function handlePointerMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerRef.current.ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    if (pointerRef.current.dragging) {
      const dx = e.clientX - pointerRef.current.lastX;
      pointerRef.current.dragRot += dx * 0.011;
      pointerRef.current.lastX = e.clientX;
    }
  }

  function handlePointerDown(e) {
    pointerRef.current.dragging = true;
    pointerRef.current.lastX = e.clientX;
  }

  function handlePointerUp() {
    pointerRef.current.dragging = false;
  }

  if (fallback) {
    return (
      <div className={`grid place-items-center text-xs font-mono text-inkSubtle ${className}`}>
        <span>Neural Silicon Portal · ECE × AI/ML</span>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      className={`cursor-grab active:cursor-grabbing select-none touch-pan-y ${className}`}
    />
  );
}
