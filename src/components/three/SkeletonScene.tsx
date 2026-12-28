"use client";

import React, {
  Component,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
  type ReactNode,
} from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, useGLTF } from "@react-three/drei";
import {
  getAnatomyHotspots,
  SECTION_KEYFRAMES,
  lerpKeyframes,
  type AnatomyHotspot,
  type HotspotId,
} from "./anatomyData";
import { createCoralXrayMaterial } from "./coralXrayShader";
import { AnatomicalSvgFallback } from "./AnatomicalSvgFallback";
import { useLanguage, type Language } from "@/components/i18n/LanguageProvider";

const MODEL_PATH = "/models/skeleton.glb";

const _targetCamPos = new THREE.Vector3();
const _targetLookAt = new THREE.Vector3();
const _currentLookAt = new THREE.Vector3(-0.62, 0.08, 0.0);

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class SceneErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.warn("[SkeletonScene] WebGL scene fallback activated:", error.message);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface DragState {
  isDragging: boolean;
  startX: number;
  startY: number;
  targetOffsetY: number;
  currentOffsetY: number;
  velocityY: number;
  targetOffsetX: number;
  currentOffsetX: number;
  velocityX: number;
  lastX: number;
  lastY: number;
  lastScrollProgress: number;
}

interface LoadedSkeletonProps {
  scrollProgressRef: MutableRefObject<number>;
  dragStateRef: MutableRefObject<DragState>;
  activeHotspots: HotspotId[];
  selectedHotspot: HotspotId | null;
  onSelectHotspot: (hotspot: AnatomyHotspot) => void;
  isMobile: boolean;
  lang: Language;
}

function SkeletonGLBModel({
  scrollProgressRef,
  dragStateRef,
  activeHotspots,
  selectedHotspot,
  onSelectHotspot,
  isMobile,
  lang,
}: LoadedSkeletonProps) {
  const hotspots = getAnatomyHotspots(lang);
  const { camera } = useThree();
  const modelGroupRef = useRef<THREE.Group>(null);
  const gltf = useGLTF(MODEL_PATH, true);

  const xrayMaterial = useMemo(
    () =>
      createCoralXrayMaterial({
        fadeStart: -1.12,
        fadeEnd: -0.4,
        opacity: 0.94,
      }),
    []
  );
  const xrayMaterialRef = useRef<THREE.ShaderMaterial>(xrayMaterial);

  useEffect(() => {
    xrayMaterialRef.current = xrayMaterial;
  }, [xrayMaterial]);

  const normalizedScene = useMemo(() => {
    const clone = gltf.scene.clone(true);
    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const maxAxis = Math.max(size.y, size.x, size.z) || 1;
    const scale = 2.2 / maxAxis;

    clone.scale.setScalar(scale);
    clone.position.set(
      -center.x * scale,
      -center.y * scale,
      -center.z * scale
    );

    clone.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.material = xrayMaterial;
        child.castShadow = false;
        child.receiveShadow = false;
      }
    });

    return clone;
  }, [gltf.scene, xrayMaterial]);

  useEffect(() => {
    return () => {
      xrayMaterial.dispose();
    };
  }, [xrayMaterial]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    xrayMaterialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();

    const progress = scrollProgressRef.current;
    const pose = lerpKeyframes(progress);

    const camArr = isMobile ? pose.camMobile : pose.camDesktop;
    const lookArr = isMobile ? pose.lookAtMobile : pose.lookAtDesktop;
    _targetCamPos.set(camArr[0], camArr[1], camArr[2]);
    _targetLookAt.set(lookArr[0], lookArr[1], lookArr[2]);

    const camLerp = 1 - Math.exp(-7 * dt);
    camera.position.lerp(_targetCamPos, camLerp);
    _currentLookAt.lerp(_targetLookAt, camLerp);
    camera.lookAt(_currentLookAt);

    const drag = dragStateRef.current;
    const scrollDelta = Math.abs(progress - drag.lastScrollProgress);
    if (scrollDelta > 0.0008 && !drag.isDragging) {
      drag.targetOffsetY = THREE.MathUtils.lerp(
        drag.targetOffsetY,
        0,
        1 - Math.exp(-6 * dt)
      );
      drag.velocityY = 0;
    } else if (!drag.isDragging) {
      drag.targetOffsetY += drag.velocityY;
      drag.velocityY *= Math.pow(0.92, dt * 60);
    }
    drag.lastScrollProgress = progress;

    drag.currentOffsetY = THREE.MathUtils.lerp(
      drag.currentOffsetY,
      drag.targetOffsetY,
      1 - Math.exp(-9 * dt)
    );

    if (modelGroupRef.current) {
      const targetRotY = pose.idealRotationY + drag.currentOffsetY;
      modelGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        modelGroupRef.current.rotation.y,
        targetRotY,
        1 - Math.exp(-10 * dt)
      );
    }
  });

  return (
    <group ref={modelGroupRef} position={[0, 0, 0]}>
      <primitive object={normalizedScene} />

      {hotspots.map((hotspot) => {
        const isFocused =
          selectedHotspot === hotspot.id || activeHotspots.includes(hotspot.id);
        return (
          <Html
            key={hotspot.id}
            position={hotspot.position3D}
            center
            distanceFactor={3.4}
            zIndexRange={[20, 0]}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectHotspot(hotspot);
              }}
              aria-label={`${hotspot.fullLabel}: ${hotspot.value} ${hotspot.unit}`}
              className="group relative flex items-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1a1a1a] rounded-full"
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute left-1/2 top-1/2 h-5 w-5 rounded-full bg-gradient-to-r from-[#d1495b] to-[#9f1239] ${
                  isFocused ? "hotspot-pulse-ring-active" : "hotspot-pulse-ring"
                }`}
              />
              <span
                className={`relative flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-white bg-gradient-to-r from-[#b42c3c] to-[#881337] shadow-[0_0_16px_rgba(180,44,60,0.75)] transition-transform duration-200 ${
                  isFocused ? "scale-125" : "group-hover:scale-125"
                }`}
              >
                <span className="h-1 w-1 rounded-full bg-white" />
              </span>

              <span
                className={`pointer-events-none absolute left-6 top-1/2 -translate-y-1/2 flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#1c1917] border border-stone-200 shadow-md transition-all duration-200 ${
                  isFocused
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0"
                }`}
              >
                <span>{hotspot.fullLabel}</span>
                <span className="text-[#9f1239] font-semibold tabular-nums">
                  {hotspot.value}
                </span>
              </span>
            </button>
          </Html>
        );
      })}
    </group>
  );
}

export interface SkeletonSceneProps {
  scrollProgressRef: MutableRefObject<number>;
  activeSection: number;
  selectedHotspot: HotspotId | null;
  onSelectHotspot: (hotspot: AnatomyHotspot) => void;
}

export function SkeletonScene({
  scrollProgressRef,
  activeSection,
  selectedHotspot,
  onSelectHotspot,
}: SkeletonSceneProps) {
  const { lang } = useLanguage();
  const [modelStatus, setModelStatus] = useState<"checking" | "available" | "missing">("checking");
  const [isMobile, setIsMobile] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const [isDraggingUI, setIsDraggingUI] = useState(false);

  const [fallbackPose, setFallbackPose] = useState(() => ({
    xPercent: SECTION_KEYFRAMES[0].svgDesktop.xPercent,
    yPercent: SECTION_KEYFRAMES[0].svgDesktop.yPercent,
    scale: SECTION_KEYFRAMES[0].svgDesktop.scale,
    rotationY: SECTION_KEYFRAMES[0].idealRotationY,
    rotationX: 0,
    scrollProgress: 0,
  }));

  const lastEmittedRef = useRef({
    xPercent: SECTION_KEYFRAMES[0].svgDesktop.xPercent,
    yPercent: SECTION_KEYFRAMES[0].svgDesktop.yPercent,
    scale: SECTION_KEYFRAMES[0].svgDesktop.scale,
    rotationY: SECTION_KEYFRAMES[0].idealRotationY,
    rotationX: 0,
    scrollProgress: 0,
  });

  const dragStateRef = useRef<DragState>({
    isDragging: false,
    startX: 0,
    startY: 0,
    targetOffsetY: 0,
    currentOffsetY: 0,
    velocityY: 0,
    targetOffsetX: 0,
    currentOffsetX: 0,
    velocityX: 0,
    lastX: 0,
    lastY: 0,
    lastScrollProgress: 0,
  });

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    // Flip to true once public/models/skeleton.glb is added to the project.
    const HAS_LOCAL_GLB = false;
    if (!HAS_LOCAL_GLB) {
      const id = window.requestAnimationFrame(() => setModelStatus("missing"));
      return () => window.cancelAnimationFrame(id);
    }

    let cancelled = false;
    const probeModel = async () => {
      try {
        const res = await fetch(MODEL_PATH, { method: "HEAD" });
        const contentType = res.headers.get("content-type") ?? "";
        const isValidGlb =
          res.ok &&
          !contentType.includes("text/html") &&
          !contentType.includes("text/plain");
        if (!cancelled) {
          setModelStatus(isValidGlb ? "available" : "missing");
        }
      } catch {
        if (!cancelled) {
          setModelStatus("missing");
        }
      }
    };
    void probeModel();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (modelStatus === "available" && !contextLost) return;

    let rafId = 0;
    let lastTime = performance.now();
    let smoothX = isMobile
      ? SECTION_KEYFRAMES[0].svgMobile.xPercent
      : SECTION_KEYFRAMES[0].svgDesktop.xPercent;
    let smoothY = isMobile
      ? SECTION_KEYFRAMES[0].svgMobile.yPercent
      : SECTION_KEYFRAMES[0].svgDesktop.yPercent;
    let smoothScale = isMobile
      ? SECTION_KEYFRAMES[0].svgMobile.scale
      : SECTION_KEYFRAMES[0].svgDesktop.scale;
    let smoothRotY = SECTION_KEYFRAMES[0].idealRotationY;
    let smoothRotX = 0;

    const animateFallback = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const progress = scrollProgressRef.current;
      const pose = lerpKeyframes(progress);
      const targetSvg = isMobile ? pose.svgMobile : pose.svgDesktop;

      const drag = dragStateRef.current;
      const scrollDelta = Math.abs(progress - drag.lastScrollProgress);
      if (scrollDelta > 0.0008 && !drag.isDragging) {
        drag.targetOffsetY = THREE.MathUtils.lerp(
          drag.targetOffsetY,
          0,
          1 - Math.exp(-6 * dt)
        );
        drag.velocityY = 0;
        drag.targetOffsetX = THREE.MathUtils.lerp(
          drag.targetOffsetX,
          0,
          1 - Math.exp(-6 * dt)
        );
        drag.velocityX = 0;
      } else if (!drag.isDragging) {
        drag.targetOffsetY += drag.velocityY;
        drag.velocityY *= Math.pow(0.92, dt * 60);
        // Gently spring vertical tilt back toward neutral after release
        drag.targetOffsetX = THREE.MathUtils.lerp(
          drag.targetOffsetX + drag.velocityX,
          0,
          1 - Math.exp(-3.5 * dt)
        );
        drag.velocityX *= Math.pow(0.86, dt * 60);
      }
      drag.targetOffsetY = Math.max(-0.88, Math.min(0.88, drag.targetOffsetY));
      drag.targetOffsetX = Math.max(-0.26, Math.min(0.26, drag.targetOffsetX));
      drag.lastScrollProgress = progress;

      drag.currentOffsetY = THREE.MathUtils.lerp(
        drag.currentOffsetY,
        drag.targetOffsetY,
        1 - Math.exp(-10 * dt)
      );
      drag.currentOffsetX = THREE.MathUtils.lerp(
        drag.currentOffsetX,
        drag.targetOffsetX,
        1 - Math.exp(-10 * dt)
      );

      const lerpFactor = 1 - Math.exp(-7 * dt);
      smoothX = THREE.MathUtils.lerp(smoothX, targetSvg.xPercent, lerpFactor);
      smoothY = THREE.MathUtils.lerp(smoothY, targetSvg.yPercent, lerpFactor);
      smoothScale = THREE.MathUtils.lerp(smoothScale, targetSvg.scale, lerpFactor);
      smoothRotY = THREE.MathUtils.lerp(
        smoothRotY,
        pose.idealRotationY + drag.currentOffsetY,
        1 - Math.exp(-11 * dt)
      );
      smoothRotX = THREE.MathUtils.lerp(
        smoothRotX,
        drag.currentOffsetX,
        1 - Math.exp(-11 * dt)
      );

      const last = lastEmittedRef.current;
      if (
        Math.abs(smoothX - last.xPercent) > 0.002 ||
        Math.abs(smoothY - last.yPercent) > 0.002 ||
        Math.abs(smoothScale - last.scale) > 0.0005 ||
        Math.abs(smoothRotY - last.rotationY) > 0.0005 ||
        Math.abs(smoothRotX - last.rotationX) > 0.0005 ||
        Math.abs(progress - last.scrollProgress) > 0.0005
      ) {
        const nextPose = {
          xPercent: smoothX,
          yPercent: smoothY,
          scale: smoothScale,
          rotationY: smoothRotY,
          rotationX: smoothRotX,
          scrollProgress: progress,
        };
        lastEmittedRef.current = nextPose;
        setFallbackPose(nextPose);
      }

      rafId = window.requestAnimationFrame(animateFallback);
    };

    rafId = window.requestAnimationFrame(animateFallback);
    return () => window.cancelAnimationFrame(rafId);
  }, [modelStatus, contextLost, isMobile, scrollProgressRef]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button, a")) return;
    dragStateRef.current.isDragging = true;
    dragStateRef.current.startX = e.clientX;
    dragStateRef.current.startY = e.clientY;
    dragStateRef.current.lastX = e.clientX;
    dragStateRef.current.lastY = e.clientY;
    dragStateRef.current.velocityY = 0;
    dragStateRef.current.velocityX = 0;
    setIsDraggingUI(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Safe fallback
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.isDragging) return;
    const dx = e.clientX - dragStateRef.current.lastX;
    const dy = e.clientY - dragStateRef.current.lastY;
    dragStateRef.current.lastX = e.clientX;
    dragStateRef.current.lastY = e.clientY;
    const sensitivity = modelStatus === "available" ? 0.009 : 0.0074;
    dragStateRef.current.targetOffsetY += dx * sensitivity;
    dragStateRef.current.velocityY = dx * sensitivity * 0.45;
    // Vertical drag tilts the ribcage smoothly on the X axis for tactile 3D depth
    const nextPitch = dragStateRef.current.targetOffsetX - dy * 0.0032;
    dragStateRef.current.targetOffsetX = Math.max(-0.26, Math.min(0.26, nextPitch));
    dragStateRef.current.velocityX = -dy * 0.0012;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.isDragging) return;
    dragStateRef.current.isDragging = false;
    setIsDraggingUI(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Safe fallback
    }
  };

  const activeHotspots = SECTION_KEYFRAMES[activeSection]?.activeHotspots ?? [];

  const svgFallback = (
    <AnatomicalSvgFallback
      activeHotspots={activeHotspots}
      selectedHotspot={selectedHotspot}
      onSelectHotspot={onSelectHotspot}
      rotationYRad={fallbackPose.rotationY}
      rotationXRad={fallbackPose.rotationX}
      scrollProgress={fallbackPose.scrollProgress}
      transform={{
        xPercent: fallbackPose.xPercent,
        yPercent: fallbackPose.yPercent,
        scale: fallbackPose.scale,
      }}
    />
  );

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`h-full w-full touch-pan-y ${
        isDraggingUI ? "cursor-grabbing" : "cursor-grab"
      }`}
      aria-label={
        lang === "es"
          ? "Atlas anatómico interactivo de Hacked Aging. Arrastra horizontalmente para girar."
          : "Interactive anatomical atlas by Hacked Aging. Drag horizontally to rotate."
      }
    >
      {modelStatus === "available" && !contextLost ? (
        <SceneErrorBoundary fallback={svgFallback}>
          <Suspense fallback={svgFallback}>
            <Canvas
              dpr={[1, 2]}
              gl={{
                antialias: true,
                alpha: true,
                powerPreference: "high-performance",
              }}
              camera={{
                fov: 38,
                near: 0.1,
                far: 50,
                position: isMobile
                  ? SECTION_KEYFRAMES[0].camMobile
                  : SECTION_KEYFRAMES[0].camDesktop,
              }}
              onCreated={({ gl }) => {
                gl.setClearColor(0xffffff, 0);
                gl.domElement.addEventListener("webglcontextlost", (event) => {
                  event.preventDefault();
                  setContextLost(true);
                });
                gl.domElement.addEventListener("webglcontextrestored", () => {
                  setContextLost(false);
                });
              }}
              className="h-full w-full"
            >
              <ambientLight intensity={0.7} />
              <directionalLight position={[2.5, 3, 4]} intensity={0.85} color="#fff7f5" />
              <SkeletonGLBModel
                scrollProgressRef={scrollProgressRef}
                dragStateRef={dragStateRef}
                activeHotspots={activeHotspots}
                selectedHotspot={selectedHotspot}
                onSelectHotspot={onSelectHotspot}
                isMobile={isMobile}
                lang={lang}
              />
            </Canvas>
          </Suspense>
        </SceneErrorBoundary>
      ) : (
        svgFallback
      )}
    </div>
  );
}
