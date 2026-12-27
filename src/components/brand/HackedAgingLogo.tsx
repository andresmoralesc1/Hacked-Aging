import React from "react";

interface HackedAgingLogoProps {
  className?: string;
  size?: number;
  title?: string;
}

/**
 * Razor-sharp infinite-resolution geometric vector mark for Hacked Aging.
 * Centrosymmetric crimson "H" sliced by a rising diagonal cut symbolizing
 * longevity and reversing biological age.
 */
export function HackedAgingLogo({
  className = "h-10 w-10",
  size,
  title = "Hacked Aging",
}: HackedAgingLogoProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
      className={className}
      shapeRendering="geometricPrecision"
    >
      {/* Top-left pillar segment */}
      <path d="M16 10 H36 V40 L16 50 Z" fill="#B42C3C" />
      {/* Continuous main mark: bottom-left foot + rising diagonal bridge + top-right pillar */}
      <path
        d="M16 90 V56 L64 32 V10 H84 V44 L36 68 V90 Z"
        fill="#B42C3C"
      />
      {/* Bottom-right pillar segment */}
      <path d="M64 60 L84 50 V90 H64 Z" fill="#B42C3C" />
    </svg>
  );
}
