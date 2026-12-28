"use client";

import React from "react";
import Image from "next/image";
import { getAnatomyHotspots, type AnatomyHotspot, type HotspotId } from "./anatomyData";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export interface FallbackLayerRefs {
  torsoLayer: HTMLDivElement | null;
  torsoRotate: HTMLDivElement | null;
  overlayLayer: HTMLDivElement | null;
  overlayRotate: HTMLDivElement | null;
  hotspotContainer: HTMLDivElement | null;
  closeupLayer: HTMLDivElement | null;
  closeupRotate: HTMLDivElement | null;
  closeupHaze: HTMLDivElement | null;
}

interface AnatomicalSvgFallbackProps {
  activeHotspots: HotspotId[];
  selectedHotspot: HotspotId | null;
  onSelectHotspot: (hotspot: AnatomyHotspot) => void;
  initialTransform: { xPercent: number; yPercent: number; scale: number };
  initialRotationYRad: number;
  layerRefs: React.MutableRefObject<FallbackLayerRefs>;
}

const HERO_HOTSPOT_POS: Record<HotspotId, { x: number; y: number }> = {
  cervical: { x: 50, y: 12.8 },
  heart: { x: 59.5, y: 47.2 },
  lungs: { x: 39.5, y: 38.5 },
  belly: { x: 50, y: 80.5 },
};

/**
 * Renders the translucent warm coral–red anatomical X-ray using clean
 * transparent WebP assets on the #fdfbf9 canvas. Transform and opacity
 * updates are mutated directly via layerRefs from the parent rAF loop so
 * scrolling and dragging trigger zero React re-renders.
 */
export const AnatomicalSvgFallback = React.memo(function AnatomicalSvgFallback({
  activeHotspots,
  selectedHotspot,
  onSelectHotspot,
  initialTransform,
  initialRotationYRad,
  layerRefs,
}: AnatomicalSvgFallbackProps) {
  const { lang } = useLanguage();
  const hotspots = getAnatomyHotspots(lang);
  const initialDegY = Math.max(-22, Math.min(22, (initialRotationYRad * 180) / Math.PI));

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-transparent select-none"
      style={{ perspective: "1600px" }}
    >
      {/* Layer A: Full Hero Torso X-ray Image (transparent WebP, no box) */}
      <div
        ref={(el) => {
          layerRefs.current.torsoLayer = el;
        }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
        style={{
          opacity: 1,
          transform: `translate3d(${initialTransform.xPercent}%, ${initialTransform.yPercent}%, 0) scale(${initialTransform.scale})`,
        }}
      >
        <div
          ref={(el) => {
            layerRefs.current.torsoRotate = el;
          }}
          className="relative h-[112vh] w-[min(920px,96vw)] will-change-transform"
          style={{
            transform: `rotateY(${initialDegY}deg)`,
          }}
        >
          {/* Ambient warm coral atmospheric halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{
              background:
                "radial-gradient(ellipse 42% 48% at 50% 42%, rgba(220,78,86,0.16) 0%, rgba(244,162,158,0.12) 44%, rgba(253,251,249,0) 78%)",
            }}
          />

          <Image
            src="/images/xray_torso_hero.webp"
            alt={
              lang === "es"
                ? "Radiografía anatómica translúcida en tonos rojo coral cálido mostrando columna, costillas y clavículas"
                : "Translucent warm coral-red anatomical X-ray showing spine, ribcage, and clavicles"
            }
            fill
            priority
            unoptimized
            fetchPriority="high"
            sizes="(max-width: 960px) 96vw, 920px"
            draggable={false}
            className="xray-mask-hero xray-tint-hero object-contain object-center opacity-[0.94]"
          />
        </div>
      </div>

      {/* Layer A Overlay: Warm white bottom fade & glowing crimson hotspots */}
      <div
        ref={(el) => {
          layerRefs.current.overlayLayer = el;
        }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
        style={{
          opacity: 1,
          transform: `translate3d(${initialTransform.xPercent}%, ${initialTransform.yPercent}%, 0) scale(${initialTransform.scale})`,
        }}
      >
        <div
          ref={(el) => {
            layerRefs.current.overlayRotate = el;
          }}
          className="relative h-[112vh] w-[min(920px,96vw)] will-change-transform"
          style={{
            transform: `rotateY(${initialDegY}deg)`,
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%]"
            style={{
              background:
                "linear-gradient(to top, #fdfbf9 0%, rgba(253,251,249,0.85) 45%, rgba(253,251,249,0) 100%)",
            }}
          />

          <div
            ref={(el) => {
              layerRefs.current.hotspotContainer = el;
            }}
            className="absolute inset-0"
          >
            {hotspots.map((hotspot) => {
              const coords = HERO_HOTSPOT_POS[hotspot.id];
              const isFocused =
                selectedHotspot === hotspot.id || activeHotspots.includes(hotspot.id);
              const isSecondaryHidden = hotspot.id === "lungs" && !isFocused;

              return (
                <button
                  key={hotspot.id}
                  type="button"
                  data-hotspot-id={hotspot.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectHotspot(hotspot);
                  }}
                  aria-label={`${hotspot.fullLabel}: ${hotspot.value} ${hotspot.unit}`}
                  className={`pointer-events-auto group absolute cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b42c3c] rounded-full ${
                    isSecondaryHidden ? "hidden" : ""
                  }`}
                  style={{
                    left: `${coords.x}%`,
                    top: `${coords.y}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-1/2 top-1/2 h-5 w-5 rounded-full bg-gradient-to-r from-[#d1495b] to-[#9f1239] ${
                      isFocused ? "hotspot-pulse-ring-active" : "hotspot-pulse-ring"
                    }`}
                  />
                  <span
                    className={`relative block h-3 w-3 rounded-full border-2 border-white bg-gradient-to-r from-[#b42c3c] to-[#881337] shadow-[0_0_14px_rgba(180,44,60,0.72),0_0_24px_rgba(209,73,91,0.45)] transition-transform duration-200 ${
                      isFocused ? "scale-125" : "group-hover:scale-150"
                    }`}
                  />
                  <span
                    className={`pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 flex items-center gap-2 whitespace-nowrap rounded-full bg-white px-3 py-1 text-[11px] font-medium text-[#1c1917] border border-stone-200 shadow-md transition-all duration-200 ${
                      selectedHotspot === hotspot.id
                        ? "opacity-100 translate-x-0"
                        : "opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0"
                    }`}
                  >
                    <span>{hotspot.fullLabel}</span>
                    <span className="text-[#9f1239] tabular-nums font-semibold">
                      {hotspot.value}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Layer B: Macro Ribcage Close-Up X-ray Render (low fetch priority to protect hero LCP) */}
      <div
        ref={(el) => {
          layerRefs.current.closeupLayer = el;
        }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
        style={{
          opacity: 0,
          transform: "translate3d(9.5%, -1.2%, 0) scale(1.04)",
        }}
      >
        <div
          ref={(el) => {
            layerRefs.current.closeupRotate = el;
          }}
          className="relative h-[108vh] w-[112vw] min-w-[1100px] will-change-transform"
          style={{
            transform: `rotateY(${initialDegY * 0.45}deg)`,
          }}
        >
          <Image
            src="/images/xray_ribcage_closeup.webp"
            alt={
              lang === "es"
                ? "Vista macro de caja torácica y esternón en radiografía translúcida rojo coral"
                : "Macro view of ribcage and sternum in translucent coral-red X-ray"
            }
            fill
            unoptimized
            loading="lazy"
            fetchPriority="low"
            sizes="112vw"
            draggable={false}
            className="xray-mask-closeup xray-tint-closeup object-cover object-center opacity-[0.88]"
          />
        </div>
      </div>

      {/* Layer B Overlay: Warm paper left haze so typography reads razor sharp */}
      <div
        ref={(el) => {
          layerRefs.current.closeupHaze = el;
        }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[56%]"
        style={{
          opacity: 0,
          background:
            "linear-gradient(to right, rgba(253,251,249,0.96) 0%, rgba(253,251,249,0.72) 58%, rgba(253,251,249,0) 100%)",
        }}
      />
    </div>
  );
});
