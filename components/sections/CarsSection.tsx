"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import OrganicMediaMask from "@/components/media/OrganicMediaMask";
import { TachometerDecor } from "@/components/decor/SectionDecorations";
import PunchedPaperTicket from "@/components/ui/PunchedPaperTicket";
import { CARS_CONTENT } from "@/data/content";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function CarsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const copyWrapRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const container = copyWrapRef.current;
        if (!container) return;

        let split: SplitText | null = null;
        let tween: gsap.core.Tween | null = null;

        const initSplit = () => {
          const targets = container.querySelectorAll<HTMLElement>(".cars-split-line");
          if (!targets.length) return;

          split = new SplitText(targets, {
            type: "lines",
            linesClass: "overflow-hidden",
          });

          tween = gsap.from(split.lines, {
            y: 40,
            opacity: 0,
            duration: 0.55,
            stagger: 0.045,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          });
        };

        if (document.fonts?.ready) {
          document.fonts.ready.then(initSplit);
        } else {
          initSplit();
        }

        return () => {
          tween?.kill();
          split?.revert();
        };
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id={CARS_CONTENT.id}
      ref={sectionRef}
      className="studio-canvas-dark relative min-h-[100dvh] w-full overflow-hidden py-20 px-4 sm:px-8 flex items-center"
    >
      <TachometerDecor className="absolute right-10 bottom-10 w-52 h-52 text-[#cfeee0] opacity-30 hidden md:block" />

      <div className="relative z-10 mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className="lg:col-span-7 relative space-y-5">
          <OrganicMediaMask
            variant="web-shard"
            crimsonGlow
            className="w-full aspect-[16/10] sm:aspect-[16/9]"
          >
            <video
              src={CARS_CONTENT.videoSrc}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#071e15]/80 via-[#0b2f20]/25 to-transparent"
            />
          </OrganicMediaMask>

          <div className="flex flex-wrap items-center justify-between gap-4 px-2">
            <span className="hero-tag rounded-sm px-3 py-1 text-xs">
              {CARS_CONTENT.chapterNumber} • {CARS_CONTENT.category}
            </span>
            <PunchedPaperTicket
              title="CARS"
              tilt="right"
              className="w-full sm:w-[270px]"
              rows={[
                { label: "SPEC", value: "DCT • CHASSIS BALANCE" },
                { label: "RITUAL", value: "LATE-NIGHT CITY CRUISES" },
              ]}
            />
          </div>
        </div>

        <div ref={copyWrapRef} className="lg:col-span-5 studio-glass rounded-3xl p-6 sm:p-9">
          <h2 className="cars-split-line font-[family-name:var(--font-anton)] text-4xl sm:text-6xl uppercase tracking-wide text-white leading-[0.95]">
            {CARS_CONTENT.headline}
          </h2>
          <p
            className="cars-split-line mt-2 -rotate-1 text-2xl sm:text-3xl text-[#cfeee0]"
            style={{ fontFamily: "var(--font-caveat-brush), cursive" }}
          >
            {CARS_CONTENT.tagline}
          </p>

          <div className="mt-5 space-y-4 text-sm sm:text-[15px] leading-relaxed text-[#f3f7f5]/90">
            {CARS_CONTENT.paragraphs.map((para, i) => (
              <p key={i} className="cars-split-line">
                {para}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
