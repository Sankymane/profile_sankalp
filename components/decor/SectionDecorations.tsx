"use client";

import React from "react";

export function SpiderWebFilament({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 320"
      className={`pointer-events-none select-none ${className}`}
      fill="none"
    >
      <g stroke="currentColor" strokeOpacity="0.2" strokeWidth="1">
        <line x1="0" y1="0" x2="320" y2="320" />
        <line x1="0" y1="0" x2="320" y2="140" />
        <line x1="0" y1="0" x2="140" y2="320" />
        <line x1="0" y1="0" x2="320" y2="40" />
        <line x1="0" y1="0" x2="40" y2="320" />
        <path d="M55,8 Q45,42 8,55" />
        <path d="M115,15 Q92,82 15,115" />
        <path d="M180,22 Q138,125 22,180" />
        <path d="M250,30 Q188,175 30,250" />
      </g>
    </svg>
  );
}

export function CricketDecor({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 220"
      className={`pointer-events-none select-none ${className}`}
      fill="none"
    >
      <circle cx="88" cy="110" r="46" stroke="#cfeee0" strokeOpacity="0.38" strokeWidth="1.5" />
      <path
        d="M52,82 C78,96 98,124 124,138"
        stroke="#ffffff"
        strokeOpacity="0.45"
        strokeWidth="1.4"
        strokeDasharray="4 4"
      />
      <path
        d="M57,76 C83,90 103,118 129,132"
        stroke="#cfeee0"
        strokeOpacity="0.32"
        strokeWidth="1.2"
        strokeDasharray="4 4"
      />
      <g stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" strokeLinecap="round">
        <line x1="158" y1="54" x2="158" y2="164" />
        <line x1="176" y1="54" x2="176" y2="164" />
        <line x1="194" y1="54" x2="194" y2="164" />
        <line x1="154" y1="52" x2="175" y2="52" stroke="#cfeee0" strokeOpacity="0.55" />
        <line x1="177" y1="52" x2="198" y2="52" stroke="#cfeee0" strokeOpacity="0.55" />
      </g>
    </svg>
  );
}

export function TachometerDecor({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 240"
      className={`pointer-events-none select-none ${className}`}
      fill="none"
    >
      <circle
        cx="120"
        cy="120"
        r="92"
        stroke="currentColor"
        strokeOpacity="0.18"
        strokeWidth="1.5"
        strokeDasharray="6 8"
      />
      <path
        d="M46,166 A88,88 0 1,1 194,166"
        stroke="#cfeee0"
        strokeOpacity="0.45"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <line x1="120" y1="120" x2="176" y2="74" stroke="#cfeee0" strokeOpacity="0.72" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="120" cy="120" r="8" fill="#cfeee0" fillOpacity="0.55" />
      <circle cx="120" cy="120" r="34" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1.2" strokeDasharray="3 5" />
    </svg>
  );
}

export function ChessDecor({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 240"
      className={`pointer-events-none select-none ${className}`}
      fill="none"
    >
      <g stroke="currentColor" strokeOpacity="0.16" strokeWidth="1">
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2, 3].map((col) => (
            <rect
              key={`${row}-${col}`}
              x={36 + col * 42}
              y={36 + row * 42}
              width="42"
              height="42"
              fill={(row + col) % 2 === 0 ? "rgba(207,238,224,0.05)" : "transparent"}
            />
          ))
        )}
      </g>
      <path
        d="M95,182 L152,182 L146,162 C140,142 148,118 140,94 C135,80 124,72 115,66 L118,54 L104,64 C90,74 82,92 84,108 L104,114 C96,124 94,142 98,162 Z"
        stroke="#cfeee0"
        strokeOpacity="0.52"
        strokeWidth="1.8"
        fill="rgba(207,238,224,0.08)"
      />
    </svg>
  );
}

export function PhysicsMathDecor({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 280 220"
      className={`pointer-events-none select-none ${className}`}
      fill="none"
    >
      <ellipse
        cx="140"
        cy="110"
        rx="92"
        ry="34"
        transform="rotate(-24 140 110)"
        stroke="currentColor"
        strokeOpacity="0.2"
        strokeWidth="1.2"
      />
      <ellipse
        cx="140"
        cy="110"
        rx="92"
        ry="34"
        transform="rotate(24 140 110)"
        stroke="#cfeee0"
        strokeOpacity="0.38"
        strokeWidth="1.2"
      />
      <circle cx="140" cy="110" r="6" fill="#cfeee0" fillOpacity="0.7" />
      <line x1="36" y1="184" x2="112" y2="184" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.4" />
      <line x1="36" y1="184" x2="36" y2="114" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.4" />
      <line x1="36" y1="184" x2="98" y2="128" stroke="#cfeee0" strokeOpacity="0.6" strokeWidth="1.8" />
    </svg>
  );
}

export function FinanceDecor({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 280 200"
      className={`pointer-events-none select-none ${className}`}
      fill="none"
    >
      <g strokeWidth="1.6" strokeLinecap="round">
        <line x1="42" y1="54" x2="42" y2="138" stroke="currentColor" strokeOpacity="0.25" />
        <rect x="35" y="76" width="14" height="38" rx="3" fill="rgba(207,238,224,0.14)" stroke="currentColor" strokeOpacity="0.3" />

        <line x1="78" y1="44" x2="78" y2="128" stroke="#cfeee0" strokeOpacity="0.5" />
        <rect x="71" y="64" width="14" height="44" rx="3" fill="rgba(207,238,224,0.22)" stroke="#cfeee0" strokeOpacity="0.6" />

        <line x1="114" y1="30" x2="114" y2="112" stroke="currentColor" strokeOpacity="0.26" />
        <rect x="107" y="48" width="14" height="42" rx="3" fill="rgba(207,238,224,0.16)" stroke="currentColor" strokeOpacity="0.36" />
      </g>
      <path
        d="M28,158 C78,150 116,120 156,74 C178,48 208,34 246,24"
        stroke="#cfeee0"
        strokeOpacity="0.58"
        strokeWidth="2"
      />
      <rect
        x="166"
        y="96"
        width="88"
        height="56"
        rx="10"
        stroke="currentColor"
        strokeOpacity="0.24"
        strokeWidth="1.4"
        fill="rgba(207,238,224,0.04)"
      />
      <rect x="178" y="114" width="18" height="14" rx="3" stroke="#cfeee0" strokeOpacity="0.6" strokeWidth="1.2" />
      <circle cx="230" cy="136" r="10" stroke="currentColor" strokeOpacity="0.26" strokeWidth="1.2" />
      <circle cx="240" cy="136" r="10" stroke="#cfeee0" strokeOpacity="0.48" strokeWidth="1.2" />
    </svg>
  );
}

export function SoundwaveDecor({ className = "" }: { className?: string }) {
  const heights = [18, 38, 24, 52, 30, 64, 42, 26, 48, 22, 36, 16];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 80"
      className={`pointer-events-none select-none ${className}`}
      fill="none"
    >
      {heights.map((h, i) => (
        <rect
          key={i}
          x={12 + i * 16}
          y={(80 - h) / 2}
          width="6"
          height={h}
          rx="3"
          fill={i % 3 === 0 ? "#cfeee0" : "#1a5a40"}
          fillOpacity={i % 3 === 0 ? "0.6" : "0.55"}
        />
      ))}
    </svg>
  );
}
