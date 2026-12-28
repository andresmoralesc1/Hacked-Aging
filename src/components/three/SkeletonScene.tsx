"use client";

import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
} from "react";
import {
  SECTION_KEYFRAMES,
  lerpKeyframes,
  type AnatomyHotspot,
  type HotspotId,
} from "./anatomyData";
import {
  AnatomicalSvgFallback,
  type FallbackLayerRefs,
} from "./AnatomicalSvgFallback";
import { useLanguage } from "@/components/i18n/LanguageProvider";

function lerp(start: number, end: number, alpha: number): number {
  return start + (end - start) * alpha;
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function computeCloseupBlend(scrollProgress: number): number {
  if (scrollProgress <= 0.12) return 0;
  if (scrollProgress <= 0.36) return (scrollProgress - 0.12) / 0.24;
  if (scrollProgress <= 0.56) return 1;
  if (scrollProgress <= 0.78) return 1 - (scrollProgress - 0.56) / 0.22;
  return 0;
}

interface DragState {
  isDragging: boolean;
  targetOffsetY: number;
  currentOffsetY: number;
  velocityY: number;
  lastX: number;
  lastScrollProgress: number;
}

export interface SkeletonSceneProps {
  scrollProgressRef: MutableRefObject<number>;
  wakeRef?: MutableRefObject<(() => void) | null>;
  activeSection: number;
  selectedHotspot: HotspotId | null;
  onSelectHotspot: (hotspot: AnatomyHotspot) => void;
  paused?: boolean;
}

/**
 * Lightweight, zero-WebGL anatomical scene wrapper.
 * Eliminates unused Three.js/R3F/Drei bundle weight while driving smooth
 * scroll crossfades and subtle horizontal drag rotation directly via DOM
 * refs inside an auto-sleeping requestAnimationFrame loop.
 */
export function SkeletonScene({
  scrollProgressRef,
  wakeRef,
  activeSection,
  selectedHotspot,
  onSelectHotspot,
  paused = false,
}: SkeletonSceneProps) {
  const { lang } = useLanguage();
  const [isMobile, setIsMobile] = useState(false);
  const [isDraggingUI, setIsDraggingUI] = useState(false);

  const layerRefs = useRef<FallbackLayerRefs>({
    torsoLayer: null,
    torsoRotate: null,
    overlayLayer: null,
    overlayRotate: null,
    hotspotContainer: null,
    closeupLayer: null,
    closeupRotate: null,
    closeupHaze: null,
  });

  const dragStateRef = useRef<DragState>({
    isDragging: false,
    targetOffsetY: 0,
    currentOffsetY: 0,
    velocityY: 0,
    lastX: 0,
    lastScrollProgress: 0,
  });

  const localWakeRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => {
      setIsMobile(mq.matches);
      localWakeRef.current?.();
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (paused) {
      localWakeRef.current = null;
      if (wakeRef) wakeRef.current = null;
      return;
    }

    let rafId = 0;
    let running = false;
    let lastTime = performance.now();

    const initialSvg = isMobile
      ? SECTION_KEYFRAMES[0].svgMobile
      : SECTION_KEYFRAMES[0].svgDesktop;
    let smoothX = initialSvg.xPercent;
    let smoothY = initialSvg.yPercent;
    let smoothScale = initialSvg.scale;
    let smoothRotY = SECTION_KEYFRAMES[0].idealRotationY;
    let lastProgress = -1;

    const applyFrame = (
      x: number,
      y: number,
      scale: number,
      rotYRad: number,
      progress: number
    ) => {
      const refs = layerRefs.current;
      const degY = clamp((rotYRad * 180) / Math.PI, -22, 22);
      const closeupBlend = computeCloseupBlend(progress);
      const heroOpacity = String(1 - closeupBlend * 0.92);
      const heroTransform = `translate3d(${x.toFixed(3)}%, ${y.toFixed(3)}%, 0) scale(${scale.toFixed(4)})`;
      const heroRotate = `rotateY(${degY.toFixed(2)}deg)`;

      if (refs.torsoLayer) {
        refs.torsoLayer.style.opacity = heroOpacity;
        refs.torsoLayer.style.transform = heroTransform;
      }
      if (refs.torsoRotate) {
        refs.torsoRotate.style.transform = heroRotate;
      }
      if (refs.overlayLayer) {
        refs.overlayLayer.style.opacity = heroOpacity;
        refs.overlayLayer.style.transform = heroTransform;
      }
      if (refs.overlayRotate) {
        refs.overlayRotate.style.transform = heroRotate;
      }
      if (refs.hotspotContainer) {
        const showHotspots = closeupBlend <= 0.6;
        refs.hotspotContainer.style.visibility = showHotspots ? "visible" : "hidden";
        refs.hotspotContainer.style.opacity = showHotspots ? "1" : "0";
      }
      if (refs.closeupLayer) {
        refs.closeupLayer.style.opacity = closeupBlend.toFixed(3);
        refs.closeupLayer.style.transform = `translate3d(${(
          6 +
          (x - 8) * 0.25
        ).toFixed(3)}%, ${((y - 12) * 0.2).toFixed(3)}%, 0) scale(${(
          1.04 +
          closeupBlend * 0.14
        ).toFixed(4)})`;
      }
      if (refs.closeupRotate) {
        refs.closeupRotate.style.transform = `rotateY(${(degY * 0.45).toFixed(2)}deg)`;
      }
      if (refs.closeupHaze) {
        refs.closeupHaze.style.opacity = closeupBlend.toFixed(3);
      }
    };

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const progress = scrollProgressRef.current;
      const pose = lerpKeyframes(progress);
      const targetSvg = isMobile ? pose.svgMobile : pose.svgDesktop;

      const drag = dragStateRef.current;
      const scrollDelta = Math.abs(progress - drag.lastScrollProgress);
      if (scrollDelta > 0.0008 && !drag.isDragging) {
        drag.targetOffsetY = lerp(drag.targetOffsetY, 0, 1 - Math.exp(-6 * dt));
        drag.velocityY = 0;
      } else if (!drag.isDragging) {
        drag.targetOffsetY += drag.velocityY;
        drag.velocityY *= Math.pow(0.9, dt * 60);
        if (Math.abs(drag.velocityY) < 0.00005) drag.velocityY = 0;
      }
      drag.targetOffsetY = clamp(drag.targetOffsetY, -0.42, 0.42);
      drag.lastScrollProgress = progress;

      drag.currentOffsetY = lerp(
        drag.currentOffsetY,
        drag.targetOffsetY,
        1 - Math.exp(-8 * dt)
      );

      const lerpFactor = 1 - Math.exp(-7 * dt);
      smoothX = lerp(smoothX, targetSvg.xPercent, lerpFactor);
      smoothY = lerp(smoothY, targetSvg.yPercent, lerpFactor);
      smoothScale = lerp(smoothScale, targetSvg.scale, lerpFactor);
      const targetRotY = pose.idealRotationY + drag.currentOffsetY;
      smoothRotY = lerp(smoothRotY, targetRotY, 1 - Math.exp(-9 * dt));

      applyFrame(smoothX, smoothY, smoothScale, smoothRotY, progress);

      const settled =
        !drag.isDragging &&
        Math.abs(drag.velocityY) < 0.00005 &&
        Math.abs(drag.targetOffsetY - drag.currentOffsetY) < 0.0005 &&
        Math.abs(targetSvg.xPercent - smoothX) < 0.01 &&
        Math.abs(targetSvg.yPercent - smoothY) < 0.01 &&
        Math.abs(targetSvg.scale - smoothScale) < 0.0008 &&
        Math.abs(targetRotY - smoothRotY) < 0.0008 &&
        Math.abs(progress - lastProgress) < 0.0005;

      lastProgress = progress;

      if (settled || document.hidden) {
        running = false;
        rafId = 0;
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const wake = () => {
      if (document.hidden || running) return;
      running = true;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    localWakeRef.current = wake;
    if (wakeRef) wakeRef.current = wake;

    // Initial sync immediately without waiting for user input
    const initProgress = scrollProgressRef.current;
    const initPose = lerpKeyframes(initProgress);
    const initSvg = isMobile ? initPose.svgMobile : initPose.svgDesktop;
    smoothX = initSvg.xPercent;
    smoothY = initSvg.yPercent;
    smoothScale = initSvg.scale;
    smoothRotY = initPose.idealRotationY;
    lastProgress = initProgress;
    applyFrame(smoothX, smoothY, smoothScale, smoothRotY, initProgress);

    const handleVisibility = () => {
      if (!document.hidden) wake();
    };
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      running = false;
      localWakeRef.current = null;
      if (wakeRef) wakeRef.current = null;
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [paused, isMobile, scrollProgressRef, wakeRef]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button, a")) return;
    dragStateRef.current.isDragging = true;
    dragStateRef.current.lastX = e.clientX;
    dragStateRef.current.velocityY = 0;
    setIsDraggingUI(true);
    localWakeRef.current?.();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Safe fallback
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.isDragging) return;
    const dx = e.clientX - dragStateRef.current.lastX;
    dragStateRef.current.lastX = e.clientX;
    const sensitivity = 0.0042;
    dragStateRef.current.targetOffsetY += dx * sensitivity;
    dragStateRef.current.velocityY = dx * sensitivity * 0.35;
    localWakeRef.current?.();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.isDragging) return;
    dragStateRef.current.isDragging = false;
    setIsDraggingUI(false);
    localWakeRef.current?.();
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Safe fallback
    }
  };

  const activeHotspots = useMemo(
    () => SECTION_KEYFRAMES[activeSection]?.activeHotspots ?? [],
    [activeSection]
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
      <AnatomicalSvgFallback
        activeHotspots={activeHotspots}
        selectedHotspot={selectedHotspot}
        onSelectHotspot={onSelectHotspot}
        initialTransform={SECTION_KEYFRAMES[0].svgDesktop}
        initialRotationYRad={SECTION_KEYFRAMES[0].idealRotationY}
        layerRefs={layerRefs}
      />
    </div>
  );
}
