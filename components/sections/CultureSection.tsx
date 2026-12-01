"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Clapperboard, Gamepad2, Music, Sparkles } from "lucide-react";
import OrganicMediaMask from "@/components/media/OrganicMediaMask";
import { SoundwaveDecor } from "@/components/decor/SectionDecorations";
import PunchedPaperTicket from "@/components/ui/PunchedPaperTicket";
import { CULTURE_CONTENT } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

const ICONS = {
  movies: Clapperboard,
  games: Gamepad2,
  songs: Music,
  anime: Sparkles,
} as const;

export default function CultureSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".culture-reveal", {
          y: 24,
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
      id={CULTURE_CONTENT.id}
      ref={sectionRef}
      className="studio-canvas-dark relative min-h-[100dvh] w-full overflow-hidden py-20 px-4 sm:px-8 flex items-center"
    >
      <SoundwaveDecor className="absolute left-8 bottom-10 w-52 h-16 opacity-60 hidden md:block" />

      <div className="relative z-10 mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 culture-reveal flex flex-col items-center gap-5">
          <OrganicMediaMask
            variant="ink-splash"
            crimsonGlow
            className="w-full max-w-[420px] aspect-[4/4.6]"
          >
            <img
              src={CULTURE_CONTENT.imageSrc}
              alt={CULTURE_CONTENT.imageAlt}
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071e15]/65 via-transparent to-transparent"
            />
          </OrganicMediaMask>

          <PunchedPaperTicket
            title="CULTURE"
            tilt="left"
            className="w-full max-w-[300px]"
            rows={[
              { label: "TRACKS", value: "CINEMA • GAMES • ANIME" },
              { label: "FUEL", value: "LATE-NIGHT PLAYLISTS" },
            ]}
          />
        </div>

        <div className="lg:col-span-7 space-y-6">
          <div className="culture-reveal">
            <span className="hero-tag inline-block rounded-sm px-3 py-1 text-xs mb-3">
              {CULTURE_CONTENT.chapterNumber} • {CULTURE_CONTENT.category}
            </span>
            <h2 className="font-[family-name:var(--font-anton)] text-5xl sm:text-6xl uppercase tracking-wide text-white leading-[0.95]">
              {CULTURE_CONTENT.headline}
            </h2>
            <p
              className="mt-2 -rotate-1 text-2xl sm:text-3xl text-[#cfeee0]"
              style={{ fontFamily: "var(--font-caveat-brush), cursive" }}
            >
              {CULTURE_CONTENT.tagline}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CULTURE_CONTENT.items.map((item) => {
              const Icon = ICONS[item.key as keyof typeof ICONS] ?? Sparkles;
              return (
                <article key={item.key} className="culture-reveal studio-glass rounded-3xl p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#cfeee0] text-[#0d0f0e]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="font-[family-name:var(--font-anton)] text-2xl uppercase tracking-wide text-white">
                        {item.title}
                      </h3>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#cfeee0]">
                      {item.tag}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#f3f7f5]/85">{item.copy}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
