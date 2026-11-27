'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const _targetMouse = new THREE.Vector2(0, 0);
const _currentMouse = new THREE.Vector2(0, 0);
const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

function createStageGridTexture(anisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#030407';
    ctx.fillRect(0, 0, 512, 512);

    ctx.strokeStyle = 'rgba(0, 212, 255, 0.22)';
    ctx.lineWidth = 2;
    const step = 64;
    for (let i = 0; i <= 512; i += step) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 512);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(512, i);
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(245, 197, 66, 0.16)';
    ctx.lineWidth = 1;
    ctx.strokeRect(1, 1, 510, 510);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(14, 14);
  tex.anisotropy = anisotropy;
  return tex;
}

export default function HeroThreeStage() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isSoftwareGl = (() => {
      try {
        const probeCanvas = document.createElement('canvas');
        const gl = probeCanvas.getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param) || '');
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
        preserveDrawingBuffer: true,
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2)
    );
    renderer.setSize(width, height);
    renderer.setClearColor(0x040406, 1);
    renderer.shadowMap.enabled = false;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x040406);
    scene.fog = new THREE.FogExp2(0x040406, 0.024);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTex = pmremGenerator.fromScene(roomEnv, 0.04).texture;
    scene.environment = envTex;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 120);
    camera.position.set(0, 1.8, 12.0);
    camera.lookAt(0, 0.4, 0);

    // 3-point neon stage lighting rig
    const hemiLight = new THREE.HemisphereLight(0x38bdf8, 0x09090b, 0.85);
    scene.add(hemiLight);

    const keyGoldLight = new THREE.DirectionalLight(0xf5c542, 1.7);
    keyGoldLight.position.set(5, 8, 6);
    scene.add(keyGoldLight);

    const cyanRimLight = new THREE.PointLight(0x00d4ff, 15, 28);
    cyanRimLight.position.set(-5.5, 2.5, 4);
    scene.add(cyanRimLight);

    const crimsonRimLight = new THREE.PointLight(0xff1e42, 13, 26);
    crimsonRimLight.position.set(5.5, 1.8, 3.5);
    scene.add(crimsonRimLight);

    const greenAccentLight = new THREE.PointLight(0x00ff87, 10, 24);
    greenAccentLight.position.set(0, -1.2, 5);
    scene.add(greenAccentLight);

    // Reflective Tron Floor Grid
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const gridTexture = createStageGridTexture(maxAniso);
    const floorGeo = new THREE.PlaneGeometry(60, 60, 1, 1);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: gridTexture,
      roughness: 0.22,
      metalness: 0.85,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -3.4;
    scene.add(floor);

    // Composite Kinetic Tron Stage Sculpture (8 distinct parts)
    const sculptureGroup = new THREE.Group();
    sculptureGroup.position.set(0, 0.35, -1.4);
    sculptureGroup.scale.setScalar(1.18);
    scene.add(sculptureGroup);

    const brushedTitaniumMat = new THREE.MeshStandardMaterial({
      color: 0x161922,
      roughness: 0.25,
      metalness: 0.92,
    });

    const goldMetalMat = new THREE.MeshStandardMaterial({
      color: 0xf5c542,
      roughness: 0.18,
      metalness: 0.96,
      emissive: 0x3a2804,
      emissiveIntensity: 0.35,
    });

    const neonBlueMat = new THREE.MeshStandardMaterial({
      color: 0x00d4ff,
      emissive: 0x00d4ff,
      emissiveIntensity: 2.0,
      roughness: 0.2,
      metalness: 0.4,
    });

    const neonGreenMat = new THREE.MeshStandardMaterial({
      color: 0x00ff87,
      emissive: 0x00ff87,
      emissiveIntensity: 1.8,
      roughness: 0.2,
      metalness: 0.4,
    });

    const neonRedMat = new THREE.MeshStandardMaterial({
      color: 0xff1e42,
      emissive: 0xff1e42,
      emissiveIntensity: 1.8,
      roughness: 0.2,
      metalness: 0.4,
    });

    // Part 1: Outer orbital titanium truss ring
    const outerRingGeo = new THREE.TorusGeometry(4.1, 0.06, 16, 80);
    const outerRing = new THREE.Mesh(outerRingGeo, brushedTitaniumMat);
    outerRing.rotation.x = Math.PI * 0.12;
    sculptureGroup.add(outerRing);

    // Part 2: Neon blue outer halo strip
    const blueRingGeo = new THREE.TorusGeometry(4.02, 0.025, 12, 80);
    const blueRing = new THREE.Mesh(blueRingGeo, neonBlueMat);
    blueRing.rotation.x = Math.PI * 0.12;
    sculptureGroup.add(blueRing);

    // Part 3: Gold championship gimbal ring
    const goldRingGeo = new THREE.TorusGeometry(3.2, 0.04, 16, 72);
    const goldRing = new THREE.Mesh(goldRingGeo, goldMetalMat);
    goldRing.rotation.y = Math.PI * 0.28;
    sculptureGroup.add(goldRing);

    // Part 4: Electric green inner orbital
    const greenRingGeo = new THREE.TorusGeometry(2.5, 0.022, 12, 64);
    const greenRing = new THREE.Mesh(greenRingGeo, neonGreenMat);
    greenRing.rotation.x = -Math.PI * 0.32;
    sculptureGroup.add(greenRing);

    // Part 5: Crimson inner core ring
    const redRingGeo = new THREE.TorusGeometry(1.85, 0.02, 12, 64);
    const redRing = new THREE.Mesh(redRingGeo, neonRedMat);
    redRing.rotation.y = -Math.PI * 0.24;
    sculptureGroup.add(redRing);

    // Part 6: Central octahedral titanium core
    const coreGeo = new THREE.OctahedronGeometry(0.95, 0);
    const coreMesh = new THREE.Mesh(coreGeo, brushedTitaniumMat);
    sculptureGroup.add(coreMesh);

    // Part 7: Glowing wireframe edges around core
    const coreEdgesGeo = new THREE.EdgesGeometry(coreGeo);
    const coreEdgesMat = new THREE.LineBasicMaterial({
      color: 0x00d4ff,
      transparent: true,
      opacity: 0.9,
    });
    const coreWire = new THREE.LineSegments(coreEdgesGeo, coreEdgesMat);
    coreWire.scale.setScalar(1.03);
    sculptureGroup.add(coreWire);

    // Part 8: Vertical laser stage pylons (left & right)
    const pylonGeo = new THREE.CylinderGeometry(0.022, 0.022, 9.5, 12);
    const leftPylon = new THREE.Mesh(pylonGeo, neonBlueMat);
    leftPylon.position.set(-6.4, 0.4, -2.5);
    sculptureGroup.add(leftPylon);

    const rightPylon = new THREE.Mesh(pylonGeo, neonRedMat);
    rightPylon.position.set(6.4, 0.4, -2.5);
    sculptureGroup.add(rightPylon);

    // Floating Neon Particle Field via InstancedMesh
    const particleCount = 140;
    const particleGeo = new THREE.OctahedronGeometry(0.045, 0);
    const particleMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const particles = new THREE.InstancedMesh(
      particleGeo,
      particleMat,
      particleCount
    );
    particles.frustumCulled = false;

    const palette = [0x00d4ff, 0x00ff87, 0xff1e42, 0xf5c542, 0x8b5cf6];
    const particleData: Array<{
      x: number;
      y: number;
      z: number;
      speed: number;
      phase: number;
      scale: number;
    }> = [];

    for (let i = 0; i < particleCount; i++) {
      const px = (Math.random() - 0.5) * 20;
      const py = (Math.random() - 0.5) * 10;
      const pz = (Math.random() - 0.5) * 10 - 1;
      const sc = 0.6 + Math.random() * 1.1;
      particleData.push({
        x: px,
        y: py,
        z: pz,
        speed: 0.25 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        scale: sc,
      });

      _dummy.position.set(px, py, pz);
      _dummy.scale.setScalar(sc);
      _dummy.updateMatrix();
      particles.setMatrixAt(i, _dummy.matrix);

      _color.setHex(palette[i % palette.length]);
      particles.setColorAt(i, _color);
    }
    particles.instanceMatrix.needsUpdate = true;
    if (particles.instanceColor) particles.instanceColor.needsUpdate = true;
    particles.computeBoundingSphere();
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      _targetMouse.set(nx, ny);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let frameId = 0;
    let disposed = false;
    const startTime = performance.now();
    let prevTime = startTime;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function updateScene(elapsed: number, delta: number) {
      _currentMouse.x = THREE.MathUtils.damp(
        _currentMouse.x,
        _targetMouse.x,
        3.5,
        delta
      );
      _currentMouse.y = THREE.MathUtils.damp(
        _currentMouse.y,
        _targetMouse.y,
        3.5,
        delta
      );

      camera.position.x = _currentMouse.x * 0.75;
      camera.position.y = 1.8 + _currentMouse.y * 0.45;
      camera.lookAt(0, 0.4, 0);

      outerRing.rotation.z = elapsed * 0.14;
      blueRing.rotation.z = elapsed * 0.14;
      goldRing.rotation.x = elapsed * 0.22;
      goldRing.rotation.z = -elapsed * 0.16;
      greenRing.rotation.y = elapsed * 0.34;
      redRing.rotation.x = -elapsed * 0.4;
      coreMesh.rotation.y = elapsed * 0.35;
      coreMesh.rotation.x = Math.sin(elapsed * 0.4) * 0.35;
      coreWire.rotation.copy(coreMesh.rotation);

      for (let i = 0; i < particleCount; i++) {
        const p = particleData[i];
        const yOffset = Math.sin(elapsed * p.speed + p.phase) * 0.45;
        _dummy.position.set(p.x, p.y + yOffset, p.z);
        _dummy.rotation.set(elapsed * 0.4 + p.phase, elapsed * 0.3, 0);
        _dummy.scale.setScalar(p.scale);
        _dummy.updateMatrix();
        particles.setMatrixAt(i, _dummy.matrix);
      }
      particles.instanceMatrix.needsUpdate = true;
    }

    // Immediate first frame draw so 3D stage is visible on initial paint
    updateScene(0.6, 0.016);
    renderer.render(scene, camera);

    if (!prefersReducedMotion) {
      const tick = () => {
        if (disposed) return;
        const now = performance.now();
        const delta = Math.min((now - prevTime) / 1000, 0.1);
        const elapsed = (now - startTime) / 1000;
        prevTime = now;
        updateScene(elapsed, delta);
        renderer.render(scene, camera);
        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = requestAnimationFrame(tick);
        }
      };
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      envTex.dispose();
      gridTexture.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      outerRingGeo.dispose();
      blueRingGeo.dispose();
      goldRingGeo.dispose();
      greenRingGeo.dispose();
      redRingGeo.dispose();
      coreGeo.dispose();
      coreEdgesGeo.dispose();
      coreEdgesMat.dispose();
      pylonGeo.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      brushedTitaniumMat.dispose();
      goldMetalMat.dispose();
      neonBlueMat.dispose();
      neonGreenMat.dispose();
      neonRedMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      data-testid="hero-three-stage"
      aria-hidden="true"
      className="absolute inset-0 h-full w-full pointer-events-none"
    />
  );
}
