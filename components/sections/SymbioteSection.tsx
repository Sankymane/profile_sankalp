"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import OrganicMediaMask from "@/components/media/OrganicMediaMask";
import { SpiderWebFilament } from "@/components/decor/SectionDecorations";
import PunchedPaperTicket from "@/components/ui/PunchedPaperTicket";
import { SYMBIOTE_CONTENT } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

export default function SymbioteSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".symbiote-reveal", {
          y: 28,
          opacity: 0,
          duration: 0.55,
          stagger: 0.06,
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
      id={SYMBIOTE_CONTENT.id}
      ref={sectionRef}
      className="studio-canvas-dark relative min-h-[100dvh] w-full overflow-hidden py-20 px-4 sm:px-8 flex items-center"
    >
      <SpiderWebFilament className="absolute top-0 right-0 w-72 h-72 rotate-90 text-[#cfeee0] opacity-40" />
      <SpiderWebFilament className="absolute bottom-0 left-0 w-64 h-64 -rotate-90 text-[#cfeee0] opacity-25" />

      <div className="relative z-10 mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="symbiote-reveal">
            <span className="hero-tag inline-block rounded-sm px-3 py-1 text-xs mb-3">
              {SYMBIOTE_CONTENT.chapterNumber} • {SYMBIOTE_CONTENT.category}
            </span>
            <h2 className="font-[family-name:var(--font-anton)] text-5xl sm:text-7xl uppercase tracking-wide text-white leading-[0.94]">
              {SYMBIOTE_CONTENT.headline}
            </h2>
            <p
              className="mt-2 -rotate-1 text-2xl sm:text-3xl text-[#cfeee0]"
              style={{ fontFamily: "var(--font-caveat-brush), cursive" }}
            >
              {SYMBIOTE_CONTENT.tagline}
            </p>
          </div>

          <div className="symbiote-reveal studio-glass rounded-3xl p-6 sm:p-8 space-y-4 text-sm sm:text-base leading-relaxed text-[#f3f7f5]/90">
            {SYMBIOTE_CONTENT.paragraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="symbiote-reveal flex flex-wrap gap-3">
            {["Deep Contrast", "Relentless Grit", "Grounded Focus"].map((tag) => (
              <span
                key={tag}
                className="hero-tag rounded-sm px-3.5 py-1.5 text-xs uppercase tracking-wider"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 symbiote-reveal flex flex-col items-center gap-5">
          <OrganicMediaMask
            variant="symbiote-1"
            crimsonGlow
            className="w-full max-w-[480px] aspect-[4/4.2]"
          >
            <img
              src={SYMBIOTE_CONTENT.imageSrc}
              alt={SYMBIOTE_CONTENT.imageAlt}
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071e15]/60 via-transparent to-transparent"
            />
          </OrganicMediaMask>

          <PunchedPaperTicket
            title="DARK SPIDER-MAN"
            tilt="right"
            className="w-full max-w-[290px]"
            rows={[
              { label: "ETHOS", value: "DUALITY & RESILIENCE" },
              { label: "MODE", value: "UNSTOPPABLE DRIVE" },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
