'use client';

import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Float, Lightformer, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

interface StorySceneProps {
  scrollProgress: React.MutableRefObject<number>;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  visible?: boolean;
}

const CODE_LINES = [
  'const mind = new CreativeEngine({',
  '  domains: ["LazyCodes", "InPixels"],',
  '  philosophy: "One mind. Many ways."',
  '});',
  '',
  'export async function create(frame: Light) {',
  '  const system = await mind.architect({',
  '    precision: 0.99,',
  '    storytelling: true,',
  '  });',
  '  return system.render(frame);',
  '}',
  '',
  '// Compiling visual narrative...',
  'mind.connect(scrollProgress);',
];

function useCodeScreenTexture() {
  const { canvas, texture } = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 640;
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.flipY = true;
    return { canvas: c, texture: tex };
  }, []);

  useEffect(() => {
    return () => texture.dispose();
  }, [texture]);

  const drawFrame = (elapsed: number) => {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#111113';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#1b1b1e';
    ctx.fillRect(0, 0, canvas.width, 44);
    ['#ff5f56', '#ffbd2e', '#27c93f'].forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(28 + i * 28, 22, 7, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.font = '24px monospace';
    const totalChars = CODE_LINES.reduce((sum, l) => sum + l.length + 1, 0);
    const typedCount = Math.floor((elapsed * 26) % (totalChars + 40));

    let remaining = typedCount;
    let cursorX = 80;
    let cursorY = 88;

    CODE_LINES.forEach((line, idx) => {
      const y = 88 + idx * 42;
      if (y > canvas.height - 20 || remaining <= 0) return;

      ctx.fillStyle = '#4b4b52';
      ctx.fillText(String(idx + 1).padStart(2, '0'), 26, y);

      const visibleChars = Math.min(line.length, remaining);
      const visibleText = line.slice(0, visibleChars);

      if (line.startsWith('//')) {
        ctx.fillStyle = '#6e6a63';
      } else if (line.includes('const') || line.includes('export') || line.includes('return')) {
        ctx.fillStyle = '#c86d3b';
      } else if (line.includes('"')) {
        ctx.fillStyle = '#a6c48a';
      } else {
        ctx.fillStyle = '#e8e4dc';
      }

      ctx.fillText(visibleText, 80, y);

      cursorX = 80 + ctx.measureText(visibleText).width + 2;
      cursorY = y - 19;

      remaining -= line.length + 1;
    });

    if (Math.floor(elapsed * 2.5) % 2 === 0) {
      ctx.fillStyle = '#c86d3b';
      ctx.fillRect(cursorX, cursorY, 12, 24);
    }

    texture.needsUpdate = true;
  };

  return { texture, drawFrame };
}

function normalizeModel(scene: THREE.Object3D, targetSize: number) {
  const cloned = scene.clone(true);
  const box = new THREE.Box3().setFromObject(cloned);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  const scale = targetSize / maxDim;

  cloned.scale.setScalar(scale);
  cloned.position.set(-center.x * scale, -center.y * scale, -center.z * scale);

  cloned.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });

  return cloned;
}

function RealHardwareMorph({ scrollProgress, pointer }: StorySceneProps) {
  const rootRef = useRef<THREE.Group>(null);
  const cameraRef = useRef<THREE.Group>(null);
  const laptopRef = useRef<THREE.Group>(null);
  const lastDrawRef = useRef(0);

  const cameraGltf = useGLTF('/models/camera.glb');
  const laptopGltf = useGLTF('/models/laptop.glb');
  const { texture: screenTexture, drawFrame } = useCodeScreenTexture();

  const cameraScene = useMemo(() => normalizeModel(cameraGltf.scene, 1.45), [cameraGltf.scene]);
  const laptopScene = useMemo(() => {
    const scene = normalizeModel(laptopGltf.scene, 1.35);
    scene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        const mat = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
        const stdMat = mat as THREE.MeshStandardMaterial | undefined;
        const box = new THREE.Box3().setFromObject(mesh);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const isUpperScreen = center.y > 0.05 && size.x > 0.6 && size.y > 0.35 && size.z < 0.25;
        const hasWallpaper = Boolean(stdMat?.map || stdMat?.emissiveMap) && size.y > 0.3;

        if (isUpperScreen || hasWallpaper) {
          mesh.material = new THREE.MeshBasicMaterial({
            map: screenTexture,
            toneMapped: false,
          });
        }
      }
    });
    return scene;
  }, [laptopGltf.scene, screenTexture]);

  useFrame((state, delta) => {
    if (!rootRef.current || !cameraRef.current || !laptopRef.current) return;

    if (laptopRef.current.visible && state.clock.elapsedTime - lastDrawRef.current > 0.05) {
      drawFrame(state.clock.elapsedTime);
      lastDrawRef.current = state.clock.elapsedTime;
    }

    const p = THREE.MathUtils.clamp(scrollProgress.current, 0, 1);

    // Stage position across the 3 beats
    // Beat 03 (p >= 0.65) centers the root so both objects flank left/right above the cards
    const beat3 = THREE.MathUtils.smoothstep(p, 0.65, 0.9);

    const targetX =
      p < 0.5
        ? THREE.MathUtils.lerp(1.65, -1.4, p * 2)
        : THREE.MathUtils.lerp(-1.4, 0, (p - 0.5) * 2);

    const targetY =
      p < 0.5
        ? THREE.MathUtils.lerp(0.1, -0.05, p * 2)
        : THREE.MathUtils.lerp(-0.05, 0.2, (p - 0.5) * 2);

    const targetZ =
      p < 0.5
        ? THREE.MathUtils.lerp(0, 0.25, p * 2)
        : THREE.MathUtils.lerp(0.25, 0, (p - 0.5) * 2);

    rootRef.current.position.x = THREE.MathUtils.damp(rootRef.current.position.x, targetX, 4, delta);
    rootRef.current.position.y = THREE.MathUtils.damp(rootRef.current.position.y, targetY, 4, delta);
    rootRef.current.position.z = THREE.MathUtils.damp(rootRef.current.position.z, targetZ, 4, delta);

    const rotX = pointer.current.y * 0.14 + THREE.MathUtils.lerp(0.12, 0.18, p);
    const rotY = pointer.current.x * 0.22 + THREE.MathUtils.lerp(-0.35, 0, beat3);

    rootRef.current.rotation.x = THREE.MathUtils.damp(rootRef.current.rotation.x, rotX, 4, delta);
    rootRef.current.rotation.y = THREE.MathUtils.damp(rootRef.current.rotation.y, rotY, 4, delta);

    // Phase 1 (0.02 -> 0.16): Camera rotates 180° to show its rear LCD screen
    const spinToRear = THREE.MathUtils.smoothstep(p, 0.02, 0.16);
    // Phase 2 (0.16 -> 0.32): Clean handoff at morph = 0.5 so they never overlap
    const morph = THREE.MathUtils.smoothstep(p, 0.16, 0.32);

    // Camera: visible in Beat 01, hides at Beat 02, pops back on the right above "In Pixels" in Beat 03
    const camBeat1Scale = morph < 0.5 ? THREE.MathUtils.lerp(1, 0.001, morph * 2) : 0.001;
    const camTargetScale = THREE.MathUtils.lerp(camBeat1Scale, 0.85, beat3);
    cameraRef.current.scale.setScalar(
      THREE.MathUtils.damp(cameraRef.current.scale.x, camTargetScale, 7, delta)
    );
    cameraRef.current.position.x = THREE.MathUtils.damp(
      cameraRef.current.position.x,
      THREE.MathUtils.lerp(0, 1.45, beat3),
      6,
      delta
    );
    cameraRef.current.position.y = THREE.MathUtils.damp(
      cameraRef.current.position.y,
      THREE.MathUtils.lerp(0, 0.62, beat3),
      6,
      delta
    );
    cameraRef.current.rotation.y = THREE.MathUtils.damp(
      cameraRef.current.rotation.y,
      THREE.MathUtils.lerp(spinToRear * Math.PI, -0.35, beat3),
      6,
      delta
    );
    cameraRef.current.visible = cameraRef.current.scale.x > 0.02;

    // Laptop: scales in at Beat 02, then moves left above "Lazy Codes" in Beat 03
    const lapBeat2Scale = morph >= 0.5 ? THREE.MathUtils.lerp(0.001, 1, (morph - 0.5) * 2) : 0.001;
    const lapTargetScale = THREE.MathUtils.lerp(lapBeat2Scale, 0.88, beat3);
    laptopRef.current.scale.setScalar(
      THREE.MathUtils.damp(laptopRef.current.scale.x, lapTargetScale, 7, delta)
    );
    laptopRef.current.position.x = THREE.MathUtils.damp(
      laptopRef.current.position.x,
      THREE.MathUtils.lerp(0, -1.45, beat3),
      6,
      delta
    );
    laptopRef.current.position.y = THREE.MathUtils.damp(
      laptopRef.current.position.y,
      THREE.MathUtils.lerp(0, 0.62, beat3),
      6,
      delta
    );
    laptopRef.current.visible = laptopRef.current.scale.x > 0.02;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.16}>
      <group ref={rootRef} position={[1.65, 0.1, 0]}>
        <group ref={cameraRef}>
          <primitive object={cameraScene} />
        </group>
        <group ref={laptopRef} scale={0.001} visible={false}>
          <primitive object={laptopScene} />
        </group>
      </group>
    </Float>
  );
}

useGLTF.preload('/models/camera.glb');
useGLTF.preload('/models/laptop.glb');

export function StoryCanvas({ scrollProgress, pointer, visible = true }: StorySceneProps) {
  return (
    <div
      className={`story-canvas-layer${visible ? ' is-visible' : ''}`}
      aria-hidden="true"
    >
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0.35, 5.4], fov: 36 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
      >
        <ambientLight intensity={0.45} />
        <directionalLight
          castShadow
          position={[4, 6, 4]}
          intensity={2.1}
          color="#fff5e6"
          shadow-mapSize={[1024, 1024]}
        />
        <directionalLight position={[-4, -2, 3]} intensity={0.85} color="#c86d3b" />
        <Environment resolution={256}>
          <group rotation={[-Math.PI / 3, 0, 1]}>
            <Lightformer form="rect" intensity={2.5} position={[0, 5, -9]} scale={[10, 10, 1]} color="#fffaf0" />
            <Lightformer form="circle" intensity={1.8} position={[5, 2, 2]} scale={3} color="#ffd9b3" />
            <Lightformer form="rect" intensity={1.2} position={[-5, 1, -1]} scale={[8, 4, 1]} color="#d6e2ef" />
          </group>
        </Environment>
        <Suspense fallback={null}>
          <RealHardwareMorph scrollProgress={scrollProgress} pointer={pointer} />
        </Suspense>
        <ContactShadows
          position={[0, -1.35, 0]}
          opacity={0.42}
          scale={10}
          blur={2.4}
          far={4}
          color="#141413"
        />
      </Canvas>
    </div>
  );
}
