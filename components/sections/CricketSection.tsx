"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import OrganicMediaMask from "@/components/media/OrganicMediaMask";
import { CricketDecor } from "@/components/decor/SectionDecorations";
import PunchedPaperTicket from "@/components/ui/PunchedPaperTicket";
import { CRICKET_CONTENT } from "@/data/content";

export default function CricketSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const textPanelRef = useRef<HTMLDivElement>(null);
  const textTriggeredRef = useRef(false);

  const [videoEnded, setVideoEnded] = useState(false);
  const [textRevealed, setTextRevealed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    if (mq.matches) {
      textTriggeredRef.current = true;
      setTextRevealed(true);
    }
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !videoEnded) {
            video.play().catch(() => {});
          } else if (!entry.isIntersecting && !video.paused && !videoEnded) {
            video.pause();
          }
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [videoEnded]);

  useGSAP(
    () => {
      if (!textRevealed || !textPanelRef.current) return;
      if (reducedMotion) {
        gsap.set(textPanelRef.current, { x: 0, opacity: 1 });
        return;
      }

      gsap.fromTo(
        textPanelRef.current,
        { x: "100%", opacity: 0 },
        {
          x: "0%",
          opacity: 1,
          duration: 1.0,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    },
    { scope: sectionRef, dependencies: [textRevealed, reducedMotion] }
  );

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || textTriggeredRef.current) return;
    if (video.currentTime >= 1.5) {
      textTriggeredRef.current = true;
      setTextRevealed(true);
    }
  };

  const handleEnded = () => {
    setVideoEnded(true);
    if (!textTriggeredRef.current) {
      textTriggeredRef.current = true;
      setTextRevealed(true);
    }
  };

  return (
    <section
      id={CRICKET_CONTENT.id}
      ref={sectionRef}
      className="studio-canvas-dark relative min-h-[100dvh] w-full overflow-hidden py-20 px-4 sm:px-8 flex items-center"
    >
      <CricketDecor className="absolute right-8 top-14 w-44 h-44 text-[#cfeee0] opacity-40 hidden md:block" />

      <div className="relative z-10 mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Organically masked video -> crossfade image on end */}
        <div className="lg:col-span-7 relative space-y-5">
          <OrganicMediaMask
            variant="symbiote-2"
            crimsonGlow
            className="w-full aspect-[16/10] sm:aspect-[16/9]"
          >
            <video
              ref={videoRef}
              src={CRICKET_CONTENT.videoSrc}
              muted
              playsInline
              preload="auto"
              onTimeUpdate={handleTimeUpdate}
              onEnded={handleEnded}
              className={`h-full w-full object-cover transition-opacity duration-1000 ${
                videoEnded ? "opacity-0" : "opacity-100"
              }`}
            />

            <img
              src={CRICKET_CONTENT.endImageSrc}
              alt={CRICKET_CONTENT.endImageAlt}
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ${
                videoEnded ? "opacity-100" : "opacity-0"
              }`}
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071e15]/75 via-transparent to-[#0b2f20]/25"
            />
          </OrganicMediaMask>

          <div className="flex flex-wrap items-center justify-between gap-4 px-2">
            <div className="flex items-center gap-3">
              <span className="hero-tag rounded-sm px-3 py-1 text-xs">
                chapter {CRICKET_CONTENT.chapterNumber}
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#cfeee0]">
                {videoEnded ? "Stills • Net Session" : "Live Playback • 1.5s Cue"}
              </span>
            </div>

            <PunchedPaperTicket
              title="CRICKET"
              tilt="right"
              className="w-full sm:w-[270px]"
              rows={[
                { label: "ROLE", value: "OPENER • WK • OFF-SPIN" },
                { label: "TEMPERAMENT", value: "COMPOSURE UNDER NOISE" },
              ]}
            />
          </div>
        </div>

        {/* Editorial Copy sliding right -> left at video.currentTime >= 1.5 */}
        <div className="lg:col-span-5 overflow-hidden">
          <div
            ref={textPanelRef}
            style={
              textRevealed
                ? undefined
                : { opacity: 0, transform: "translateX(100%)" }
            }
            className="studio-glass rounded-3xl p-6 sm:p-8 will-change-transform"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#cfeee0]">
                {CRICKET_CONTENT.chapterNumber} • {CRICKET_CONTENT.category}
              </span>
            </div>
            <h2 className="mt-2 font-[family-name:var(--font-anton)] text-4xl sm:text-6xl uppercase tracking-wide text-white leading-[0.95]">
              {CRICKET_CONTENT.headline}
            </h2>
            <p
              className="mt-2 -rotate-1 text-2xl sm:text-3xl text-[#cfeee0]"
              style={{ fontFamily: "var(--font-caveat-brush), cursive" }}
            >
              {CRICKET_CONTENT.tagline}
            </p>

            <div className="mt-5 space-y-4 text-sm sm:text-[15px] leading-relaxed text-[#f3f7f5]/90">
              {CRICKET_CONTENT.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
