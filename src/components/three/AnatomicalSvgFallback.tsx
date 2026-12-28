"use client";

import React from "react";
import Image from "next/image";
import { getAnatomyHotspots, type AnatomyHotspot, type HotspotId } from "./anatomyData";
import { useLanguage } from "@/components/i18n/LanguageProvider";

interface AnatomicalSvgFallbackProps {
  activeHotspots: HotspotId[];
  selectedHotspot: HotspotId | null;
  onSelectHotspot: (hotspot: AnatomyHotspot) => void;
  rotationYRad: number;
  rotationXRad?: number;
  transform: { xPercent: number; yPercent: number; scale: number };
  scrollProgress?: number;
}

interface DepthSlice {
  z: number;
  opacity: number;
  brightness: number;
  saturate: number;
  blur?: number;
  scale?: number;
}

// Stepped volumetric bone slices giving real physical thickness when orbited in 3D
const TORSO_DEPTH_SLICES: DepthSlice[] = [
  { z: -40, opacity: 0.24, brightness: 0.56, saturate: 1.35, blur: 1.2, scale: 0.992 },
  { z: -28, opacity: 0.42, brightness: 0.66, saturate: 1.32 },
  { z: -18, opacity: 0.56, brightness: 0.76, saturate: 1.25 },
  { z: -9, opacity: 0.72, brightness: 0.87, saturate: 1.18 },
  { z: 0, opacity: 0.86, brightness: 0.96, saturate: 1.14 },
  { z: 9, opacity: 0.92, brightness: 1.02, saturate: 1.1 },
];

const CLOSEUP_DEPTH_SLICES: DepthSlice[] = [
  { z: -32, opacity: 0.28, brightness: 0.62, saturate: 1.3, blur: 1.0 },
  { z: -18, opacity: 0.5, brightness: 0.78, saturate: 1.22 },
  { z: -6, opacity: 0.72, brightness: 0.92, saturate: 1.14 },
];

const HERO_HOTSPOT_POS: Record<HotspotId, { x: number; y: number; z: number }> = {
  cervical: { x: 50, y: 12.8, z: 32 },
  heart: { x: 59.5, y: 47.2, z: 54 },
  lungs: { x: 39.5, y: 38.5, z: 42 },
  belly: { x: 50, y: 80.5, z: 36 },
};

/**
 * Renders the translucent warm coral–red anatomical X-ray as a multi-layered
 * volumetric 3D stack (preserve-3d) with extruded bone thickness, dynamic
 * key-light specular sweep masked to the skeleton silhouette, ambient depth
 * shadow, and 3D-orbiting crimson hotspots — zero WebGL overhead.
 */
export function AnatomicalSvgFallback({
  activeHotspots,
  selectedHotspot,
  onSelectHotspot,
  rotationYRad,
  rotationXRad = 0,
  transform,
  scrollProgress = 0,
}: AnatomicalSvgFallbackProps) {
  const { lang } = useLanguage();
  const hotspots = getAnatomyHotspots(lang);

  const degY = (rotationYRad * 180) / Math.PI;
  const clampedDegY = Math.max(-48, Math.min(48, degY));
  const degX = (rotationXRad * 180) / Math.PI;
  const clampedDegX = Math.max(-14, Math.min(14, degX));

  // Dynamic light ratio (-1..1) so specular highlight and dorsal shadow respond to rotation
  const turnNorm = clampedDegY / 48;
  const tiltNorm = clampedDegX / 14;
  const lightX = 50 - turnNorm * 42;
  const lightY = 38 + tiltNorm * 28;
  const shadowShiftX = -turnNorm * 34;
  const shadowShiftY = tiltNorm * 14 + 14;

  const closeupBlend =
    scrollProgress <= 0.12
      ? 0
      : scrollProgress <= 0.36
        ? (scrollProgress - 0.12) / 0.24
        : scrollProgress <= 0.56
          ? 1
          : scrollProgress <= 0.78
            ? 1 - (scrollProgress - 0.56) / 0.22
            : 0;

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-transparent select-none"
      style={{ perspective: "860px", perspectiveOrigin: "50% 48%" }}
    >
      {/* Layer A: Full Volumetric 3D Hero Torso Stack */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
        style={{
          opacity: 1 - closeupBlend * 0.92,
          transform: `translate3d(${transform.xPercent}%, ${transform.yPercent}%, 0) scale(${transform.scale})`,
          transformStyle: "preserve-3d",
        }}
      >
        <div
          className="relative h-[112vh] w-[min(920px,96vw)] will-change-transform"
          style={{
            transform: `rotateX(${clampedDegX}deg) rotateY(${clampedDegY}deg)`,
            transformStyle: "preserve-3d",
          }}
        >
          {/* Grounded deep 3D ambient shadow silhouette behind the ribcage */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              transform: `translate3d(${shadowShiftX}px, ${shadowShiftY}px, -62px) scale(0.97)`,
              opacity: 0.2 + Math.abs(turnNorm) * 0.14,
              filter: "blur(18px) brightness(0.4) saturate(1.4)",
            }}
          >
            <Image
              src="/images/xray_torso_hero.webp"
              alt=""
              fill
              unoptimized
              sizes="(max-width: 960px) 96vw, 920px"
              draggable={false}
              className="object-contain object-center"
            />
          </div>

          {/* Ambient warm coral atmospheric halo floating behind torso */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-75"
            style={{
              transform: `translate3d(${-turnNorm * 16}px, 0, -48px)`,
              background:
                "radial-gradient(ellipse 46% 52% at 50% 44%, rgba(220,78,86,0.18) 0%, rgba(244,162,158,0.11) 46%, rgba(253,251,249,0) 78%)",
            }}
          />

          {/* Volumetric extruded bone depth slices */}
          {TORSO_DEPTH_SLICES.map((slice) => (
            <div
              key={slice.z}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                transform: `translateZ(${slice.z}px)${slice.scale ? ` scale(${slice.scale})` : ""}`,
                opacity: slice.opacity * (0.68 + Math.abs(turnNorm) * 0.32),
                filter: `brightness(${slice.brightness}) saturate(${slice.saturate})${slice.blur ? ` blur(${slice.blur}px)` : ""}`,
              }}
            >
              <Image
                src="/images/xray_torso_hero.webp"
                alt=""
                fill
                unoptimized
                sizes="(max-width: 960px) 96vw, 920px"
                draggable={false}
                className="xray-mask-hero object-contain object-center"
              />
            </div>
          ))}

          {/* Front crisp cortical shell */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              transform: "translateZ(18px)",
              filter: `brightness(${1.05 + Math.abs(turnNorm) * 0.04}) contrast(${1.08 + Math.abs(turnNorm) * 0.06}) saturate(1.12)`,
            }}
          >
            <Image
              src="/images/xray_torso_hero.webp"
              alt={
                lang === "es"
                  ? "Radiografía anatómica translúcida 3D en tonos rojo coral mostrando columna, costillas y clavículas"
                  : "3D translucent warm coral-red anatomical X-ray showing spine, ribcage, and clavicles"
              }
              fill
              priority
              unoptimized
              sizes="(max-width: 960px) 96vw, 920px"
              draggable={false}
              className="xray-mask-hero object-contain object-center"
            />
          </div>

          {/* Dynamic specular rim/key-light sweep masked strictly to the skeleton alpha */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              transform: "translateZ(22px)",
              opacity: 0.28 + Math.abs(turnNorm) * 0.28,
              background: `radial-gradient(ellipse 38% 58% at ${lightX}% ${lightY}%, rgba(255,255,255,0.92) 0%, rgba(255,228,225,0.45) 38%, rgba(255,255,255,0) 76%)`,
              WebkitMaskImage: "url(/images/xray_torso_hero.webp)",
              maskImage: "url(/images/xray_torso_hero.webp)",
              WebkitMaskSize: "contain",
              maskSize: "contain",
              WebkitMaskPosition: "center",
              maskPosition: "center",
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
              mixBlendMode: "soft-light",
            }}
          />

          {/* Subtle warm white bottom fade tucked cleanly beneath front plane */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[24%]"
            style={{
              transform: "translateZ(26px)",
              background:
                "linear-gradient(to top, #fdfbf9 0%, rgba(253,251,249,0.82) 42%, rgba(253,251,249,0) 100%)",
            }}
          />

          {/* 3D-orbiting interactive glowing hotspots (counter-rotated so pins stay sharp) */}
          {closeupBlend <= 0.6 &&
            hotspots.map((hotspot) => {
              const coords = HERO_HOTSPOT_POS[hotspot.id];
              const isFocused =
                selectedHotspot === hotspot.id || activeHotspots.includes(hotspot.id);
              const showOnHero = hotspot.id !== "lungs" || isFocused;
              if (!showOnHero && scrollProgress < 0.15) return null;

              return (
                <button
                  key={hotspot.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectHotspot(hotspot);
                  }}
                  aria-label={`${hotspot.fullLabel}: ${hotspot.value} ${hotspot.unit}`}
                  className="pointer-events-auto group absolute cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b42c3c] rounded-full"
                  style={{
                    left: `${coords.x}%`,
                    top: `${coords.y}%`,
                    transform: `translate(-50%, -50%) translateZ(${coords.z}px) rotateY(${-clampedDegY}deg) rotateX(${-clampedDegX}deg)`,
                    transformStyle: "preserve-3d",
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

      {/* Layer B: Volumetric Macro Ribcage Close-Up X-ray Stack */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
        style={{
          opacity: closeupBlend,
          transform: `translate3d(${6 + (transform.xPercent - 8) * 0.25}%, ${
            (transform.yPercent - 12) * 0.2
          }%, 0) scale(${1.04 + closeupBlend * 0.14})`,
          transformStyle: "preserve-3d",
        }}
      >
        <div
          className="relative h-[108vh] w-[112vw] min-w-[1100px] will-change-transform"
          style={{
            transform: `rotateX(${clampedDegX * 0.65}deg) rotateY(${clampedDegY * 0.62}deg)`,
            transformStyle: "preserve-3d",
          }}
        >
          {CLOSEUP_DEPTH_SLICES.map((slice) => (
            <div
              key={slice.z}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                transform: `translateZ(${slice.z}px)`,
                opacity: slice.opacity * (0.65 + Math.abs(turnNorm) * 0.35),
                filter: `brightness(${slice.brightness}) saturate(${slice.saturate})${slice.blur ? ` blur(${slice.blur}px)` : ""}`,
              }}
            >
              <Image
                src="/images/xray_ribcage_closeup.webp"
                alt=""
                fill
                unoptimized
                sizes="112vw"
                draggable={false}
                className="xray-mask-closeup object-cover object-center"
              />
            </div>
          ))}

          <div
            className="pointer-events-none absolute inset-0"
            style={{
              transform: "translateZ(12px)",
            }}
          >
            <Image
              src="/images/xray_ribcage_closeup.webp"
              alt={
                lang === "es"
                  ? "Vista macro 3D de caja torácica y esternón en radiografía translúcida rojo coral"
                  : "3D macro view of ribcage and sternum in translucent coral-red X-ray"
              }
              fill
              unoptimized
              sizes="112vw"
              draggable={false}
              className="xray-mask-closeup xray-tint-closeup object-cover object-center opacity-[0.9]"
            />
          </div>
        </div>
      </div>

      {/* Layer B Overlay: Warm paper left haze so Spanish typography reads razor sharp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[56%]"
        style={{
          opacity: closeupBlend,
          background:
            "linear-gradient(to right, rgba(253,251,249,0.96) 0%, rgba(253,251,249,0.72) 58%, rgba(253,251,249,0) 100%)",
        }}
      />
    </div>
  );
}
