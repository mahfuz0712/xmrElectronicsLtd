import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

const ELECTRIC_BLUE = 0x0757ff;
const DEEP_BLUE = 0x002dba;

function makeCircuitTrace(points: THREE.Vector3[], material: THREE.Material) {
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  return new THREE.Line(geometry, material);
}

function makeNode(position: THREE.Vector3, material: THREE.Material, radius = 0.035) {
  const node = new THREE.Mesh(new THREE.SphereGeometry(radius, 12, 12), material);
  node.position.copy(position);
  return node;
}

function makeLabelTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const context = canvas.getContext('2d');
  if (!context) return null;

  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = '#020817';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.strokeStyle = '#0757ff';
  context.lineWidth = 5;
  context.strokeRect(12, 12, 488, 232);
  context.shadowColor = '#0757ff';
  context.shadowBlur = 24;
  context.fillStyle = '#dce8ff';
  context.font = '800 112px Arial, sans-serif';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.fillText('XMR', 256, 125);
  context.shadowBlur = 0;
  context.fillStyle = '#397aff';
  context.font = '600 20px Arial, sans-serif';
  context.fillText('ELECTRONICS  /  ENGINEERED FOR TOMORROW', 256, 205);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export default function HeroScene() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
        stencil: false,
      });
    } catch {
      host.classList.add('hero-scene-unavailable');
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x00030c, 0.045);

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0.15, 0.25, 10.8);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.domElement.setAttribute('aria-hidden', 'true');
    host.appendChild(renderer.domElement);

    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 1.35, 0.72, 0.12);
    composer.addPass(bloom);

    scene.add(new THREE.AmbientLight(0x18356f, 1.5));
    const keyLight = new THREE.PointLight(0x0757ff, 95, 18, 2);
    keyLight.position.set(1.8, 3.5, 4.5);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0x0038c8, 85, 16, 2);
    rimLight.position.set(-4, -1.8, -2);
    scene.add(rimLight);
    const whiteLight = new THREE.DirectionalLight(0x9bbaff, 2.2);
    whiteLight.position.set(-2, 4, 7);
    scene.add(whiteLight);

    const world = new THREE.Group();
    world.rotation.set(-0.18, -0.2, -0.12);
    scene.add(world);

    // A dark, machined motherboard platform anchors the scene.
    const board = new THREE.Group();
    board.rotation.x = -0.16;
    board.position.set(0.2, -0.12, -0.5);
    world.add(board);

    const boardMaterial = new THREE.MeshStandardMaterial({
      color: 0x030a19,
      metalness: 0.92,
      roughness: 0.29,
      emissive: 0x00103f,
      emissiveIntensity: 0.45,
    });
    const boardBase = new THREE.Mesh(new THREE.BoxGeometry(6.6, 4.25, 0.24), boardMaterial);
    board.add(boardBase);

    const boardEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(6.6, 4.25, 0.24)),
      new THREE.LineBasicMaterial({ color: 0x0757ff, transparent: true, opacity: 0.8 }),
    );
    boardEdges.position.z = 0.01;
    board.add(boardEdges);

    const traceMaterial = new THREE.LineBasicMaterial({
      color: ELECTRIC_BLUE,
      transparent: true,
      opacity: 0.78,
    });
    const dimTraceMaterial = new THREE.LineBasicMaterial({
      color: DEEP_BLUE,
      transparent: true,
      opacity: 0.62,
    });
    const nodeMaterial = new THREE.MeshBasicMaterial({ color: 0x3d7dff });
    const traceGroup = new THREE.Group();
    traceGroup.position.z = 0.135;
    board.add(traceGroup);

    // Routed PCB paths, pads and terminal contacts.
    for (let i = 0; i < 34; i += 1) {
      const side = i % 2 === 0 ? -1 : 1;
      const row = Math.floor(i / 2);
      const y = -1.82 + row * 0.22;
      const startX = side * 1.05;
      const endX = side * (2.25 + (row % 4) * 0.18);
      const bendX = side * (1.52 + (row % 3) * 0.13);
      const direction = row % 2 === 0 ? 1 : -1;
      const points = [
        new THREE.Vector3(startX, y, 0),
        new THREE.Vector3(bendX, y, 0),
        new THREE.Vector3(bendX, y + direction * 0.16, 0),
        new THREE.Vector3(endX, y + direction * 0.16, 0),
      ];
      traceGroup.add(makeCircuitTrace(points, row % 3 === 0 ? traceMaterial : dimTraceMaterial));
      traceGroup.add(makeNode(points[3], nodeMaterial, 0.025));
    }

    for (let i = 0; i < 24; i += 1) {
      const x = -2.8 + (i % 12) * 0.5;
      const y = i < 12 ? 1.72 : -1.72;
      const direction = i < 12 ? 1 : -1;
      const points = [
        new THREE.Vector3(x, y, 0),
        new THREE.Vector3(x, y + direction * 0.22, 0),
        new THREE.Vector3(x + (i % 2 === 0 ? 0.16 : -0.16), y + direction * 0.36, 0),
      ];
      traceGroup.add(makeCircuitTrace(points, traceMaterial));
      traceGroup.add(makeNode(points[2], nodeMaterial, 0.022));
    }

    // Layered processor package with metallic bevel-like tiers.
    const processor = new THREE.Group();
    processor.position.set(0, 0, 0.28);
    board.add(processor);

    const metalMaterial = new THREE.MeshStandardMaterial({
      color: 0x111c34,
      metalness: 1,
      roughness: 0.2,
      emissive: 0x001b62,
      emissiveIntensity: 0.65,
    });
    const edgeMaterial = new THREE.MeshStandardMaterial({
      color: 0x061a48,
      metalness: 0.94,
      roughness: 0.22,
      emissive: 0x064bff,
      emissiveIntensity: 1.35,
    });
    const baseLayer = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.2, 0.26), metalMaterial);
    processor.add(baseLayer);

    const middleLayer = new THREE.Mesh(new THREE.BoxGeometry(1.92, 1.92, 0.2), edgeMaterial);
    middleLayer.position.z = 0.22;
    processor.add(middleLayer);

    const chipTop = new THREE.Mesh(
      new THREE.BoxGeometry(1.68, 1.68, 0.18),
      new THREE.MeshStandardMaterial({
        color: 0x030b1b,
        metalness: 0.82,
        roughness: 0.25,
        emissive: 0x001c67,
        emissiveIntensity: 0.75,
      }),
    );
    chipTop.position.z = 0.4;
    processor.add(chipTop);

    const chipOutline = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(1.7, 1.7, 0.19)),
      new THREE.LineBasicMaterial({ color: 0x397aff, transparent: true, opacity: 0.95 }),
    );
    chipOutline.position.z = 0.4;
    processor.add(chipOutline);

    const labelTexture = makeLabelTexture();
    if (labelTexture) {
      const label = new THREE.Mesh(
        new THREE.PlaneGeometry(1.32, 0.66),
        new THREE.MeshBasicMaterial({ map: labelTexture, transparent: true, toneMapped: false }),
      );
      label.position.z = 0.505;
      processor.add(label);
    }

    // Gold-blue pins around the processor package.
    const pinMaterial = new THREE.MeshStandardMaterial({
      color: 0x285dff,
      metalness: 0.9,
      roughness: 0.24,
      emissive: 0x003bff,
      emissiveIntensity: 0.8,
    });
    const pinGeometry = new THREE.BoxGeometry(0.075, 0.12, 0.07);
    for (let i = 0; i < 13; i += 1) {
      const offset = -0.82 + i * 0.137;
      for (const side of [-1, 1]) {
        const pin = new THREE.Mesh(pinGeometry, pinMaterial);
        pin.position.set(offset, side * 0.99, 0.22);
        processor.add(pin);
        const pinSide = new THREE.Mesh(pinGeometry, pinMaterial);
        pinSide.rotation.z = Math.PI / 2;
        pinSide.position.set(side * 0.99, offset, 0.22);
        processor.add(pinSide);
      }
    }

    // Floating orbital rings around the motherboard.
    const orbitGroup = new THREE.Group();
    orbitGroup.position.set(0.15, 0.12, 0.45);
    world.add(orbitGroup);
    const orbitMaterial = new THREE.MeshBasicMaterial({
      color: 0x0757ff,
      transparent: true,
      opacity: 0.72,
    });
    const orbitGlowMaterial = new THREE.MeshBasicMaterial({
      color: 0x236cff,
      transparent: true,
      opacity: 0.34,
    });
    const orbitSpecs = [
      { radius: 3.15, tube: 0.012, rotation: [0.8, 0.2, 0.25] },
      { radius: 3.65, tube: 0.008, rotation: [1.18, 0.4, -0.38] },
      { radius: 2.75, tube: 0.009, rotation: [0.3, 1.05, 0.62] },
    ];
    orbitSpecs.forEach((spec, index) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(spec.radius, spec.tube, 8, 180),
        index === 1 ? orbitGlowMaterial : orbitMaterial,
      );
      ring.rotation.set(spec.rotation[0], spec.rotation[1], spec.rotation[2]);
      orbitGroup.add(ring);
    });

    const satelliteMaterial = new THREE.MeshStandardMaterial({
      color: 0x071a45,
      metalness: 0.92,
      roughness: 0.18,
      emissive: 0x0757ff,
      emissiveIntensity: 1.4,
    });
    const satellites: THREE.Mesh[] = [];
    const satelliteGeometry = new THREE.IcosahedronGeometry(0.16, 1);
    for (let i = 0; i < 7; i += 1) {
      const satellite = new THREE.Mesh(satelliteGeometry, satelliteMaterial);
      satellite.userData = { angle: (i / 7) * Math.PI * 2, radius: 3.1 + (i % 3) * 0.36 };
      orbitGroup.add(satellite);
      satellites.push(satellite);
    }

    // A volumetric field of blue data particles.
    const particleCount = 1800;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSizes = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i += 1) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 15;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 1.5;
      particleSizes[i] = 0.45 + Math.random() * 1.6;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeometry.setAttribute('aSize', new THREE.BufferAttribute(particleSizes, 1));
    const particleMaterial = new THREE.PointsMaterial({
      color: 0x397aff,
      size: 0.025,
      transparent: true,
      opacity: 0.72,
      sizeAttenuation: true,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // Small floating hardware forms create scale and parallax depth.
    const debrisGroup = new THREE.Group();
    world.add(debrisGroup);
    const debrisMaterial = new THREE.MeshStandardMaterial({
      color: 0x07132a,
      metalness: 0.86,
      roughness: 0.3,
      emissive: 0x002b9c,
      emissiveIntensity: 0.55,
      wireframe: false,
    });
    const debris: THREE.Mesh[] = [];
    for (let i = 0; i < 18; i += 1) {
      const geometry = i % 3 === 0
        ? new THREE.OctahedronGeometry(0.12 + (i % 4) * 0.025, 0)
        : new THREE.IcosahedronGeometry(0.08 + (i % 4) * 0.025, 0);
      const object = new THREE.Mesh(geometry, debrisMaterial);
      object.position.set(
        (Math.random() - 0.5) * 9,
        (Math.random() - 0.5) * 5.5,
        (Math.random() - 0.5) * 3 - 1,
      );
      object.userData = {
        speed: 0.15 + Math.random() * 0.35,
        phase: Math.random() * Math.PI * 2,
        originY: object.position.y,
      };
      debrisGroup.add(object);
      debris.push(object);
    }

    // A faint perspective grid gives the scene a technical horizon.
    const grid = new THREE.GridHelper(18, 42, 0x0637a9, 0x061c50);
    grid.position.set(0, -2.75, -2.8);
    grid.material.transparent = true;
    grid.material.opacity = 0.2;
    scene.add(grid);

    const pointer = new THREE.Vector2(0, 0);
    const target = new THREE.Vector2(0, 0);
    const onPointerMove = (event: PointerEvent) => {
      const bounds = host.getBoundingClientRect();
      target.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.65;
      target.y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.4;
    };
    const onPointerLeave = () => target.set(0, 0);
    host.addEventListener('pointermove', onPointerMove);
    host.addEventListener('pointerleave', onPointerLeave);

    let width = 1;
    let height = 1;
    let isVisible = true;
    let isPageVisible = document.visibilityState === 'visible';
    let elapsed = 0;
    let scrollProgress = 0;
    const onScroll = () => {
      const bounds = host.parentElement?.getBoundingClientRect();
      const travel = Math.max(bounds?.height ?? 1, 1);
      scrollProgress = THREE.MathUtils.clamp(-(bounds?.top ?? 0) / travel, 0, 1);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const resize = () => {
      const bounds = host.getBoundingClientRect();
      width = Math.max(bounds.width, 1);
      height = Math.max(bounds.height, 1);
      camera.aspect = width / height;
      camera.position.z = width < 640 ? 12.5 : width < 1000 ? 11.6 : 10.8;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      composer.setSize(width, height);
      bloom.setSize(width, height);
    };

    const renderFrame = (time = 0) => {
      const delta = Math.min((time - elapsed) / 1000 || 0.016, 0.05);
      elapsed = time;
      pointer.lerp(target, 0.045);

      if (!reducedMotion) {
        world.rotation.y = -0.2 + pointer.x * 0.32 + time * 0.000055 + scrollProgress * 0.72;
        world.position.y = -scrollProgress * 0.62;
        world.rotation.x = -0.18 + pointer.y * 0.22 + Math.sin(time * 0.00022) * 0.035;
        board.rotation.z = -0.12 + Math.sin(time * 0.00025) * 0.035;
        processor.rotation.z = Math.sin(time * 0.00035) * 0.035;
        orbitGroup.rotation.y = time * 0.00012 + scrollProgress * 1.1;
        orbitGroup.rotation.x = 0.12 + pointer.y * 0.14;
        satellites.forEach((satellite) => {
          const { angle, radius } = satellite.userData as { angle: number; radius: number };
          const phase = angle + time * 0.00022;
          satellite.position.set(Math.cos(phase) * radius, Math.sin(phase * 1.3) * 0.8, Math.sin(phase) * radius * 0.38);
          satellite.rotation.x += delta * 0.45;
          satellite.rotation.y += delta * 0.7;
        });
        debris.forEach((object) => {
          const { speed, phase, originY } = object.userData as { speed: number; phase: number; originY: number };
          object.rotation.x += delta * speed;
          object.rotation.y += delta * speed * 1.3;
          object.position.y = originY + Math.sin(time * 0.00045 + phase) * 0.18;
        });
        particles.rotation.y = time * 0.000018;
        particles.rotation.x = Math.sin(time * 0.0001) * 0.04;
        keyLight.position.x = 1.8 + Math.sin(time * 0.0004) * 0.7;
      }

      camera.position.x += (pointer.x * 0.42 - camera.position.x) * 0.025;
      camera.position.y += (0.25 - pointer.y * 0.3 - camera.position.y) * 0.025;
      camera.lookAt(0, 0, 0);
      composer.render();
    };

    const observer = new ResizeObserver(resize);
    observer.observe(host);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible && isPageVisible && !reducedMotion) renderer.setAnimationLoop(renderFrame);
      else renderer.setAnimationLoop(null);
      if (isVisible && isPageVisible && reducedMotion) renderFrame();
    }, { threshold: 0.05 });
    visibilityObserver.observe(host);

    const onVisibilityChange = () => {
      isPageVisible = document.visibilityState === 'visible';
      if (!isPageVisible || !isVisible || reducedMotion) renderer.setAnimationLoop(null);
      else renderer.setAnimationLoop(renderFrame);
      if (isPageVisible && isVisible && reducedMotion) renderFrame();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    resize();
    if (reducedMotion) renderFrame();
    else renderer.setAnimationLoop(renderFrame);

    return () => {
      renderer.setAnimationLoop(null);
      observer.disconnect();
      visibilityObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('scroll', onScroll);
      host.removeEventListener('pointermove', onPointerMove);
      host.removeEventListener('pointerleave', onPointerLeave);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Line || object instanceof THREE.Points) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => {
            if ('map' in material && material.map instanceof THREE.Texture) material.map.dispose();
            material.dispose();
          });
        }
      });
      composer.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div className="hero-scene" ref={hostRef} aria-hidden="true" />;
}
