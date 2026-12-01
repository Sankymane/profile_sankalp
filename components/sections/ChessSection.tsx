"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChessDecor } from "@/components/decor/SectionDecorations";
import PunchedPaperTicket from "@/components/ui/PunchedPaperTicket";
import { CHESS_CONTENT } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

const BOARD_SQUARES = Array.from({ length: 16 }, (_, idx) => {
  const row = Math.floor(idx / 4);
  const col = idx % 4;
  return {
    id: idx,
    dark: (row + col) % 2 === 1,
    coord: `${String.fromCharCode(65 + col)}${4 - row}`,
    highlight: idx === 5 || idx === 10,
  };
});

export default function ChessSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".chess-reveal", {
          y: 26,
          opacity: 0,
          duration: 0.55,
          stagger: 0.05,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id={CHESS_CONTENT.id}
      ref={sectionRef}
      className="studio-canvas-deep relative min-h-[100dvh] w-full overflow-hidden py-20 px-4 sm:px-8 flex items-center"
    >
      <ChessDecor className="absolute left-8 top-12 w-52 h-52 text-[#cfeee0] opacity-35 hidden md:block" />

      <div className="relative z-10 mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Stylized Tactical Board Matrix */}
        <div className="lg:col-span-5 chess-reveal flex flex-col items-center gap-5">
          <div className="studio-glass rounded-3xl p-6 sm:p-8 w-full max-w-md">
            <div className="flex items-center justify-between mb-4 font-mono text-xs text-[#cfeee0]">
              <span>TACTICAL GRID • 64 SQUARES</span>
              <span className="font-bold">Nf3 → e5</span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {BOARD_SQUARES.map((sq) => (
                <div
                  key={sq.id}
                  className={`aspect-square rounded-xl flex items-center justify-center font-mono text-xs transition-transform duration-300 hover:scale-105 ${
                    sq.highlight
                      ? "bg-[#cfeee0] text-[#0d0f0e] font-bold shadow-[0_0_20px_rgba(207,238,224,0.35)]"
                      : sq.dark
                      ? "bg-[#071e15] border border-[#cfeee0]/15 text-[#b7d7c8]"
                      : "bg-[#14503a]/70 border border-[#cfeee0]/25 text-white"
                  }`}
                >
                  {sq.highlight ? "♞" : sq.coord}
                </div>
              ))}
            </div>
          </div>

          <PunchedPaperTicket
            title="CHESS"
            tilt="left"
            className="w-full max-w-md"
            rows={[
              { label: "DISCIPLINE", value: "PATTERN RECOGNITION" },
              { label: "STRATEGY", value: "CALCULATED AGGRESSION" },
            ]}
          />
        </div>

        {/* Editorial Copy */}
        <div className="lg:col-span-7 space-y-6">
          <div className="chess-reveal">
            <span className="hero-tag inline-block rounded-sm px-3 py-1 text-xs mb-3">
              {CHESS_CONTENT.chapterNumber} • {CHESS_CONTENT.category}
            </span>
            <h2 className="font-[family-name:var(--font-anton)] text-5xl sm:text-7xl uppercase tracking-wide text-white leading-[0.94]">
              {CHESS_CONTENT.headline}
            </h2>
            <p
              className="mt-2 -rotate-1 text-2xl sm:text-3xl text-[#cfeee0]"
              style={{ fontFamily: "var(--font-caveat-brush), cursive" }}
            >
              {CHESS_CONTENT.tagline}
            </p>
          </div>

          <div className="chess-reveal studio-glass rounded-3xl p-6 sm:p-9 space-y-4 text-sm sm:text-base leading-relaxed text-[#f3f7f5]/90">
            {CHESS_CONTENT.paragraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
