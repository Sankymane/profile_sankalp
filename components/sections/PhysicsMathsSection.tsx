"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import OrganicMediaMask from "@/components/media/OrganicMediaMask";
import { PhysicsMathDecor } from "@/components/decor/SectionDecorations";
import PunchedPaperTicket from "@/components/ui/PunchedPaperTicket";
import { PHYSICS_MATHS_CONTENT } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

export default function PhysicsMathsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".pm-reveal", {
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
      id={PHYSICS_MATHS_CONTENT.id}
      ref={sectionRef}
      className="studio-canvas-dark relative min-h-[100dvh] w-full overflow-hidden py-20 px-4 sm:px-8 flex items-center"
    >
      <PhysicsMathDecor className="absolute right-8 top-14 w-64 h-48 text-[#cfeee0] opacity-40 hidden md:block" />

      <div className="relative z-10 mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="pm-reveal">
            <span className="hero-tag inline-block rounded-sm px-3 py-1 text-xs mb-3">
              {PHYSICS_MATHS_CONTENT.chapterNumber} • {PHYSICS_MATHS_CONTENT.category}
            </span>
            <h2 className="font-[family-name:var(--font-anton)] text-5xl sm:text-7xl uppercase tracking-wide text-white leading-[0.94]">
              {PHYSICS_MATHS_CONTENT.headline}
            </h2>
            <p
              className="mt-2 -rotate-1 text-2xl sm:text-3xl text-[#cfeee0]"
              style={{ fontFamily: "var(--font-caveat-brush), cursive" }}
            >
              {PHYSICS_MATHS_CONTENT.tagline}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <article className="pm-reveal studio-glass rounded-3xl p-6 sm:p-7">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-[family-name:var(--font-anton)] text-3xl uppercase tracking-wide text-white">
                  {PHYSICS_MATHS_CONTENT.physics.title}
                </h3>
                <span className="font-mono text-xs text-[#cfeee0]">F = dp/dt</span>
              </div>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#f3f7f5]/90">
                {PHYSICS_MATHS_CONTENT.physics.copy}
              </p>
            </article>

            <article className="pm-reveal studio-glass rounded-3xl p-6 sm:p-7">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-[family-name:var(--font-anton)] text-3xl uppercase tracking-wide text-white">
                  {PHYSICS_MATHS_CONTENT.maths.title}
                </h3>
                <span className="font-mono text-xs text-[#cfeee0]">O(n log n)</span>
              </div>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#f3f7f5]/90">
                {PHYSICS_MATHS_CONTENT.maths.copy}
              </p>
            </article>
          </div>
        </div>

        <div className="lg:col-span-5 pm-reveal flex flex-col items-center gap-5">
          <OrganicMediaMask
            variant="symbiote-2"
            crimsonGlow
            className="w-full max-w-[430px] aspect-[4/4.3]"
          >
            <img
              src={PHYSICS_MATHS_CONTENT.imageSrc}
              alt={PHYSICS_MATHS_CONTENT.imageAlt}
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071e15]/60 via-transparent to-transparent"
            />
          </OrganicMediaMask>

          <PunchedPaperTicket
            title="PHYSICS & MATHS"
            tilt="right"
            className="w-full max-w-[300px]"
            rows={[
              { label: "LENS", value: "FIRST PRINCIPLES" },
              { label: "OUTPUT", value: "ALGORITHMS & MODELS" },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
