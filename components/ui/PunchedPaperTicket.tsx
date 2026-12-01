"use client";

import React from "react";

export interface TicketRow {
  label: string;
  value: string;
}

interface PunchedPaperTicketProps {
  title: string;
  rows: TicketRow[];
  tilt?: "left" | "right" | "none";
  className?: string;
}

export default function PunchedPaperTicket({
  title,
  rows,
  tilt = "right",
  className = "",
}: PunchedPaperTicketProps) {
  const rotateClass =
    tilt === "left" ? "-rotate-1" : tilt === "right" ? "rotate-1" : "";

  return (
    <div
      className={`paper-ticket relative rounded-sm p-5 sm:p-6 ${rotateClass} ${className}`}
    >
      {/* 4 Dark-Emerald Punch Holes */}
      <span
        aria-hidden="true"
        className="absolute top-2.5 left-2.5 h-3 w-3 rounded-full bg-[#11402c] shadow-inner"
      />
      <span
        aria-hidden="true"
        className="absolute top-2.5 right-2.5 h-3 w-3 rounded-full bg-[#11402c] shadow-inner"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-2.5 left-2.5 h-3 w-3 rounded-full bg-[#11402c] shadow-inner"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-2.5 right-2.5 h-3 w-3 rounded-full bg-[#11402c] shadow-inner"
      />

      <div className="pt-1 pb-2.5 border-b-2 border-dashed border-[#0d0f0e]/20 text-center">
        <div className="font-[family-name:var(--font-anton)] text-2xl sm:text-3xl tracking-wide text-[#0d0f0e]">
          {title}
        </div>
      </div>

      <div className="mt-3 space-y-2 pb-1">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-baseline justify-between gap-3 border-b border-dotted border-[#0d0f0e]/25 pb-1 text-[11px]"
          >
            <span className="font-mono font-semibold text-[#0d0f0e]/55 uppercase">
              {row.label}
            </span>
            <span className="font-[family-name:var(--font-inter-tight)] font-bold text-[#0d0f0e] text-right">
              {row.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

