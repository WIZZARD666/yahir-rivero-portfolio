import * as THREE from 'three';

export interface HeroSceneController {
  setScrollProgress: (progress: number) => void;
  dispose: () => void;
}

export interface ScenePalette {
  cobalt: number;
  lemon: number;
  metal: number;
  rim: number;
}

/**
 * Editable 3D palette & motion constants.
 * Adjust these values to tune the Hero 3D core colors, speed, and particle density.
 */
export const SCENE_CONFIG = {
  palette: {
    cobalt: 0x0b63f6,
    lemon: 0xf5ff00,
    metal: 0x1a2030,
    rim: 0xdbeafe,
  } satisfies ScenePalette,
  particleCount: 200,
  idleRotationSpeed: 0.0022,
  cursorParallaxStrength: 0.38,
  lerpFactor: 0.06,
};

/**
 * Builds the Three.js architectural core scene inside the provided container
 * with automatic offscreen pausing so page scrolling stays at 60 FPS.
 */
export function buildHeroScene(container: HTMLElement): HeroSceneController {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const scene = new THREE.Scene();
  const width = container.clientWidth || window.innerWidth;
  const height = container.clientHeight || window.innerHeight;

  const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
  camera.position.set(0, 0, 6.2);

  const getMaxPixelRatio = () => (window.innerWidth < 768 ? 1.5 : 1.75);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, getMaxPixelRatio()));
  renderer.setSize(width, height);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  container.appendChild(renderer.domElement);

  // Lighting: Cobalt + Lemon studio rim setup
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
  scene.add(ambientLight);

  const cobaltLight = new THREE.PointLight(SCENE_CONFIG.palette.cobalt, 18, 22);
  cobaltLight.position.set(-4.2, 2.6, 4.0);
  scene.add(cobaltLight);

  const lemonLight = new THREE.PointLight(SCENE_CONFIG.palette.lemon, 14, 22);
  lemonLight.position.set(4.0, -2.4, 3.6);
  scene.add(lemonLight);

  const rimLight = new THREE.DirectionalLight(SCENE_CONFIG.palette.rim, 1.4);
  rimLight.position.set(0, 5, -4);
  scene.add(rimLight);

  // Main 3D Rig
  const rig = new THREE.Group();
  rig.position.set(0.15, 0.05, 0);
  scene.add(rig);

  // 1. Outer Glass Icosahedron Shell (single-pass clearcoat glass for smooth 60 FPS)
  const shellGeo = new THREE.IcosahedronGeometry(1.42, 1);
  const shellMat = new THREE.MeshPhysicalMaterial({
    color: 0x0f172a,
    metalness: 0.25,
    roughness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
    transparent: true,
    opacity: 0.76,
    flatShading: true,
  });
  const shellMesh = new THREE.Mesh(shellGeo, shellMat);
  rig.add(shellMesh);

  // 2. Wireframe Architectural Lattice
  const wireGeo = new THREE.IcosahedronGeometry(1.46, 1);
  const wireMat = new THREE.MeshBasicMaterial({
    color: SCENE_CONFIG.palette.cobalt,
    wireframe: true,
    transparent: true,
    opacity: 0.44,
  });
  const wireMesh = new THREE.Mesh(wireGeo, wireMat);
  rig.add(wireMesh);

  // 3. Inner Glowing Core
  const coreGeo = new THREE.OctahedronGeometry(0.62, 0);
  const coreMat = new THREE.MeshStandardMaterial({
    color: SCENE_CONFIG.palette.lemon,
    emissive: SCENE_CONFIG.palette.lemon,
    emissiveIntensity: 0.68,
    metalness: 0.85,
    roughness: 0.18,
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  rig.add(coreMesh);

  // 4. Precision Orbital Rings
  const ring1Geo = new THREE.TorusGeometry(2.15, 0.022, 14, 90);
  const ring1Mat = new THREE.MeshStandardMaterial({
    color: SCENE_CONFIG.palette.cobalt,
    emissive: SCENE_CONFIG.palette.cobalt,
    emissiveIntensity: 0.35,
    metalness: 0.9,
    roughness: 0.2,
  });
  const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
  ring1.rotation.set(Math.PI / 3, Math.PI / 6, 0);
  rig.add(ring1);

  const ring2Geo = new THREE.TorusGeometry(2.45, 0.014, 14, 90);
  const ring2Mat = new THREE.MeshStandardMaterial({
    color: SCENE_CONFIG.palette.lemon,
    emissive: SCENE_CONFIG.palette.lemon,
    emissiveIntensity: 0.45,
    metalness: 0.85,
    roughness: 0.25,
  });
  const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
  ring2.rotation.set(-Math.PI / 3.4, Math.PI / 4, 0);
  rig.add(ring2);

  // 5. Dual-Accent Particle Field
  const count = SCENE_CONFIG.particleCount;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const cCobalt = new THREE.Color(SCENE_CONFIG.palette.cobalt);
  const cLemon = new THREE.Color(SCENE_CONFIG.palette.lemon);
  const cSilver = new THREE.Color(0x94a3b8);

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const radius = 3.2 + Math.random() * 4.8;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i3 + 2] = radius * Math.cos(phi);

    const pick = i % 5;
    const chosen = pick === 0 ? cLemon : pick <= 2 ? cCobalt : cSilver;
    colors[i3] = chosen.r;
    colors[i3 + 1] = chosen.g;
    colors[i3 + 2] = chosen.b;
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const particleMat = new THREE.PointsMaterial({
    size: 0.036,
    vertexColors: true,
    transparent: true,
    opacity: 0.78,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  // Responsive layout adjustment
  const applyResponsiveScale = (w: number) => {
    const scale = w < 640 ? 0.68 : w < 1024 ? 0.85 : 1;
    rig.scale.setScalar(scale);
  };
  applyResponsiveScale(width);

  // Interaction & Scroll state
  let targetPointerX = 0;
  let targetPointerY = 0;
  let currentPointerX = 0;
  let currentPointerY = 0;
  let scrollProgress = 0;
  let rafId = 0;
  let isInViewport = true;
  let isDisposed = false;

  const onPointerMove = (e: PointerEvent) => {
    if (!isInViewport) return;
    const normX = (e.clientX / window.innerWidth) * 2 - 1;
    const normY = (e.clientY / window.innerHeight) * 2 - 1;
    targetPointerX = normX * SCENE_CONFIG.cursorParallaxStrength;
    targetPointerY = -normY * SCENE_CONFIG.cursorParallaxStrength;
  };

  window.addEventListener('pointermove', onPointerMove, { passive: true });

  const resizeObserver = new ResizeObserver((entries) => {
    const entry = entries[0];
    if (!entry) return;
    const { width: newW, height: newH } = entry.contentRect;
    if (newW === 0 || newH === 0) return;

    camera.aspect = newW / newH;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, getMaxPixelRatio()));
    renderer.setSize(newW, newH);
    applyResponsiveScale(newW);
  });
  resizeObserver.observe(container);

  const renderFrame = () => {
    if (!prefersReducedMotion) {
      currentPointerX += (targetPointerX - currentPointerX) * SCENE_CONFIG.lerpFactor;
      currentPointerY += (targetPointerY - currentPointerY) * SCENE_CONFIG.lerpFactor;

      shellMesh.rotation.y += SCENE_CONFIG.idleRotationSpeed;
      shellMesh.rotation.x += SCENE_CONFIG.idleRotationSpeed * 0.5;
      wireMesh.rotation.copy(shellMesh.rotation);

      coreMesh.rotation.y -= SCENE_CONFIG.idleRotationSpeed * 1.8;
      coreMesh.rotation.z += SCENE_CONFIG.idleRotationSpeed * 0.9;

      ring1.rotation.z += SCENE_CONFIG.idleRotationSpeed * 0.9;
      ring2.rotation.z -= SCENE_CONFIG.idleRotationSpeed * 0.7;

      particles.rotation.y += SCENE_CONFIG.idleRotationSpeed * 0.25;
    }

    rig.rotation.y = currentPointerX + scrollProgress * Math.PI * 0.75;
    rig.rotation.x = currentPointerY * 0.6 + scrollProgress * 0.45;
    rig.position.y = 0.05 - scrollProgress * 1.1;

    renderer.render(scene, camera);
  };

  const animate = () => {
    if (isDisposed || !isInViewport || document.hidden) {
      rafId = 0;
      return;
    }
    rafId = window.requestAnimationFrame(animate);
    renderFrame();
  };

  const startLoop = () => {
    if (!rafId && !isDisposed && isInViewport && !document.hidden) {
      animate();
    }
  };

  const stopLoop = () => {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  // Pause WebGL completely when Hero scrolls out of view
  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      isInViewport = Boolean(entry?.isIntersecting);
      if (isInViewport) {
        startLoop();
      } else {
        stopLoop();
      }
    },
    { threshold: 0.02 }
  );
  intersectionObserver.observe(container);

  const onVisibilityChange = () => {
    if (document.hidden) {
      stopLoop();
    } else {
      startLoop();
    }
  };
  document.addEventListener('visibilitychange', onVisibilityChange);

  // Initial render + start loop
  renderFrame();
  startLoop();

  return {
    setScrollProgress: (progress: number) => {
      scrollProgress = Math.max(0, Math.min(1, progress));
      if (isInViewport && !document.hidden && !rafId) {
        renderFrame();
      }
    },
    dispose: () => {
      isDisposed = true;
      stopLoop();
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();

      const geometries: THREE.BufferGeometry[] = [
        shellGeo,
        wireGeo,
        coreGeo,
        ring1Geo,
        ring2Geo,
        particleGeo,
      ];
      const materials: THREE.Material[] = [
        shellMat,
        wireMat,
        coreMat,
        ring1Mat,
        ring2Mat,
        particleMat,
      ];

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    },
  };
}