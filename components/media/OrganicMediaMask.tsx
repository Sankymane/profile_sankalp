"use client";

import React from "react";
import { ORGANIC_MASK_PATHS, type OrganicMaskVariant } from "./SvgMaskDefs";

interface OrganicMediaMaskProps {
  variant?: OrganicMaskVariant;
  className?: string;
  innerClassName?: string;
  style?: React.CSSProperties;
  showContourStroke?: boolean;
  crimsonGlow?: boolean;
  children: React.ReactNode;
}

/**
 * Enforces zero sharp corners across all downstream images and videos using SVG
 * objectBoundingBox organic clipPaths paired with unified studio-emerald glow.
 */
export default function OrganicMediaMask({
  variant = "symbiote-1",
  className = "",
  innerClassName = "",
  style,
  showContourStroke = true,
  crimsonGlow = false,
  children,
}: OrganicMediaMaskProps) {
  const clipUrl = `url(#mask-${variant})`;
  const contourPath = ORGANIC_MASK_PATHS[variant];

  return (
    <div
      style={style}
      className={`group relative isolate ${
        crimsonGlow
          ? "drop-shadow-[0_0_28px_rgba(207,238,224,0.22)]"
          : "drop-shadow-[0_18px_40px_rgba(4,22,15,0.55)]"
      } ${className}`}
    >
      <div
        className={`relative h-full w-full overflow-hidden transition-transform duration-700 ease-out will-change-transform group-hover:scale-[1.018] ${innerClassName}`}
        style={{ clipPath: clipUrl, WebkitClipPath: clipUrl }}
      >
        {children}
      </div>

      {showContourStroke && (
        <svg
          aria-hidden="true"
          viewBox="0 0 1 1"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible transition-transform duration-700 ease-out group-hover:scale-[1.022]"
        >
          <path
            d={contourPath}
            fill="none"
            stroke="url(#symbiote-stroke-grad)"
            strokeWidth="0.006"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      )}
    </div>
  );
}
