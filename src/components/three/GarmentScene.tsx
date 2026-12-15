"use client";

import { Component, Suspense, useEffect, useLayoutEffect, useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, useGLTF, useProgress } from "@react-three/drei";
import type { ViewerController } from "./controller";
import { enhanceMaterials } from "./fabric";

const TARGET_HEIGHT = 1.6;
const FOV = 30;
const BASE_DISTANCE = (TARGET_HEIGHT / 2 / Math.tan(THREE.MathUtils.degToRad(FOV / 2))) * 1.22;

function Model({ url, onReady }: { url: string; onReady?: () => void }) {
  const { scene } = useGLTF(url);
  const prepared = useMemo(() => {
    const clone = scene.clone(true);
    enhanceMaterials(clone);
    const box = new THREE.Box3().setFromObject(clone);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const scale = TARGET_HEIGHT / Math.max(size.y, 0.0001);
    clone.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
    clone.scale.setScalar(scale);
    const wrap = new THREE.Group();
    wrap.add(clone);
    return wrap;
  }, [scene]);

  useEffect(() => {
    onReady?.();
  }, [prepared, onReady]);

  return <primitive object={prepared} />;
}

function Rig({
  ctrlRef,
  children,
  float,
  parallax,
  autoRotateSpeed,
  reducedMotion,
}: {
  ctrlRef: React.RefObject<ViewerController>;
  children: React.ReactNode;
  float: boolean;
  parallax: boolean;
  autoRotateSpeed: number;
  reducedMotion: boolean;
}) {
  const outer = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const { camera, invalidate } = useThree();

  useLayoutEffect(() => {
    const c = ctrlRef.current;
    c.invalidate = invalidate;
    invalidate();
    return () => {
      c.invalidate = undefined;
    };
  }, [ctrlRef, invalidate]);

  useFrame((state, delta) => {
    const ctrl = ctrlRef.current;
    const dt = Math.min(delta, 1 / 20);
    if (!ctrl.dragging) {
      if (Math.abs(ctrl.velocity) > 0.0002) {
        ctrl.targetYaw += ctrl.velocity;
        ctrl.velocity *= Math.pow(0.04, dt);
      }
      const idle = performance.now() - ctrl.idleSince > 3500;
      if (ctrl.autoRotate && idle && !reducedMotion) ctrl.targetYaw += autoRotateSpeed * dt;
    }
    ctrl.yaw = THREE.MathUtils.damp(ctrl.yaw, ctrl.targetYaw, 6, dt);
    ctrl.pitch = THREE.MathUtils.damp(ctrl.pitch, ctrl.targetPitch, 6, dt);
    ctrl.zoom = THREE.MathUtils.damp(ctrl.zoom, ctrl.targetZoom, 5, dt);

    const px = parallax && !reducedMotion ? ctrl.parallaxX : 0;
    const py = parallax && !reducedMotion ? ctrl.parallaxY : 0;
    if (outer.current) {
      outer.current.rotation.y = THREE.MathUtils.damp(outer.current.rotation.y, px * 0.35, 3, dt);
      outer.current.rotation.x = THREE.MathUtils.damp(outer.current.rotation.x, py * 0.12, 3, dt);
    }
    if (inner.current) {
      inner.current.rotation.y = ctrl.yaw;
      inner.current.rotation.x = ctrl.pitch;
      if (float && !reducedMotion) {
        const t = state.clock.elapsedTime;
        inner.current.position.y = Math.sin(t * 0.9) * 0.035;
        inner.current.rotation.z = Math.sin(t * 0.6) * 0.025;
      }
    }

    const dist = BASE_DISTANCE / ctrl.zoom;
    const zoomT = THREE.MathUtils.clamp((ctrl.zoom - 1) / 1.4, 0, 1);
    camera.position.set(0, THREE.MathUtils.lerp(0.05, 0.32, zoomT), dist);
    camera.lookAt(0, THREE.MathUtils.lerp(0, 0.3, zoomT), 0);

    const settling =
      ctrl.dragging ||
      Math.abs(ctrl.yaw - ctrl.targetYaw) > 0.0005 ||
      Math.abs(ctrl.pitch - ctrl.targetPitch) > 0.0005 ||
      Math.abs(ctrl.zoom - ctrl.targetZoom) > 0.0005 ||
      Math.abs(ctrl.velocity) > 0.0002;
    if (settling) invalidate();
  });

  return (
    <group ref={outer}>
      <group ref={inner}>{children}</group>
    </group>
  );
}

export interface GarmentSceneProps {
  url: string;
  ctrlRef: React.RefObject<ViewerController>;
  active: boolean;
  autoRotate?: boolean;
  float?: boolean;
  parallax?: boolean;
  autoRotateSpeed?: number;
  reducedMotion?: boolean;
  shadowOpacity?: number;
  onReady?: () => void;
  onProgress?: (progress: number) => void;
  onError?: () => void;
}

class ModelBoundary extends Component<{ onError?: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError?.();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function ProgressReporter({ onProgress }: { onProgress?: (p: number) => void }) {
  const { progress } = useProgress();
  useEffect(() => {
    onProgress?.(progress);
  }, [progress, onProgress]);
  return null;
}

export default function GarmentScene({
  url,
  ctrlRef,
  active,
  autoRotate = true,
  float = false,
  parallax = false,
  autoRotateSpeed = 0.25,
  reducedMotion = false,
  shadowOpacity = 0.45,
  onReady,
  onProgress,
  onError,
}: GarmentSceneProps) {
  const continuous = active && (float || autoRotate) && !reducedMotion;
  return (
    <>
    <ProgressReporter onProgress={onProgress} />
    <Canvas
      shadows
      dpr={[1, 1.75]}
      frameloop={active ? (continuous ? "always" : "demand") : "never"}
      camera={{ fov: FOV, position: [0, 0.05, BASE_DISTANCE], near: 0.1, far: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance", toneMapping: THREE.ACESFilmicToneMapping }}
      style={{ touchAction: "pan-y" }}
      aria-hidden
    >
      <ambientLight intensity={0.35} />
      <directionalLight
        position={[2.5, 4, 3]}
        intensity={2.2}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-3, 2, -2.5]} intensity={1.1} color="#cdd6ff" />
      <spotLight position={[0, 5, 1]} angle={0.45} penumbra={1} intensity={18} color="#ffffff" />
      <Environment resolution={256} frames={1}>
        <Lightformer intensity={2.2} position={[0, 5, -2]} scale={[10, 2, 1]} rotation-x={Math.PI / 2} />
        <Lightformer intensity={1.4} position={[-5, 1, -1]} scale={[3, 6, 1]} rotation-y={Math.PI / 2} />
        <Lightformer intensity={1.2} position={[5, 1, 1]} scale={[3, 6, 1]} rotation-y={-Math.PI / 2} />
        <Lightformer intensity={0.6} position={[0, 0, 6]} scale={[10, 4, 1]} />
      </Environment>
      <ModelBoundary onError={onError}>
      <Suspense fallback={null}>
        <Rig ctrlRef={ctrlRef} float={float} parallax={parallax} autoRotateSpeed={autoRotateSpeed} reducedMotion={reducedMotion}>
          <Model url={url} onReady={onReady} />
        </Rig>
      </Suspense>
      </ModelBoundary>
      <ContactShadows position={[0, -TARGET_HEIGHT / 2 - 0.12, 0]} opacity={shadowOpacity} scale={4} blur={2.6} far={2} resolution={512} />
    </Canvas>
    </>
  );
}

