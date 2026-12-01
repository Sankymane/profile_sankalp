"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import OrganicMediaMask from "@/components/media/OrganicMediaMask";
import { TachometerDecor } from "@/components/decor/SectionDecorations";
import PunchedPaperTicket from "@/components/ui/PunchedPaperTicket";
import { BIKES_CONTENT } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

export default function BikesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bikeRunnerRef = useRef<HTMLDivElement>(null);
  const textRevealRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const stage = stageRef.current;
        const bikeRunner = bikeRunnerRef.current;
        const textReveal = textRevealRef.current;
        if (!stage || !bikeRunner || !textReveal) return;

        gsap.set(bikeRunner, { x: 0 });
        gsap.set(textReveal, { clipPath: "inset(0 100% 0 0)" });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            end: "top 10%",
            scrub: 0.5,
          },
        });

        tl.to(
          bikeRunner,
          {
            x: () => Math.max(stage.clientWidth - bikeRunner.offsetWidth, 0),
            ease: "none",
            duration: 1,
          },
          0
        ).to(
          textReveal,
          {
            clipPath: "inset(0 0% 0 0)",
            ease: "none",
            duration: 0.92,
          },
          0
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id={BIKES_CONTENT.id}
      ref={sectionRef}
      className="studio-canvas-deep relative min-h-[100dvh] w-full overflow-hidden py-20 px-4 sm:px-8 flex flex-col justify-center"
    >
      <TachometerDecor className="absolute left-6 bottom-10 w-44 h-44 text-[#cfeee0] opacity-30 hidden md:block" />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="hero-tag inline-block rounded-sm px-3 py-1 text-xs mb-3">
              {BIKES_CONTENT.chapterNumber} • {BIKES_CONTENT.category}
            </span>
            <h2 className="font-[family-name:var(--font-anton)] text-5xl sm:text-7xl uppercase tracking-wide text-white leading-[0.94]">
              {BIKES_CONTENT.headline}
            </h2>
            <p
              className="mt-1 -rotate-1 text-2xl sm:text-3xl text-[#cfeee0]"
              style={{ fontFamily: "var(--font-caveat-brush), cursive" }}
            >
              {BIKES_CONTENT.tagline}
            </p>
          </div>

          <PunchedPaperTicket
            title="TWO WHEELS"
            tilt="left"
            className="w-full sm:w-[270px]"
            rows={[
              { label: "MODE", value: "OPEN STRETCH & DUAL-SPORT" },
              { label: "FEEL", value: "RAW THROTTLE FOCUS" },
            ]}
          />
        </div>

        <div
          ref={stageRef}
          className="relative min-h-[430px] sm:min-h-[470px] w-full flex flex-col lg:flex-row lg:items-center"
        >
          {/* Wake Text Revealed via synchronized clip-path: inset(0 X% 0 0) */}
          <div
            ref={textRevealRef}
            className="studio-glass relative z-10 w-full lg:w-[56%] rounded-3xl p-6 sm:p-9 will-change-[clip-path]"
          >
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#f3f7f5]/90">
              {BIKES_CONTENT.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          {/* Organically Masked Bike Video Gliding Left -> Right */}
          <div
            ref={bikeRunnerRef}
            className="pointer-events-none lg:pointer-events-auto relative lg:absolute lg:left-0 lg:top-1/2 lg:-translate-y-1/2 z-20 mt-6 lg:mt-0 w-full max-w-[360px] sm:max-w-[440px] lg:w-[40%] will-change-transform"
          >
            <OrganicMediaMask
              variant="liquid-blob"
              crimsonGlow
              className="w-full aspect-[16/10]"
            >
              <video
                src={BIKES_CONTENT.videoSrc}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#071e15]/55 via-transparent to-transparent"
              />
            </OrganicMediaMask>
          </div>
        </div>
      </div>
    </section>
  );
}
