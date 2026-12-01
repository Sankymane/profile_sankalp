"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import {
  ArrowDown,
  ArrowUpRight,
  Compass,
  FolderGit2,
  MonitorPlay,
  Sparkles,
} from "lucide-react";
import { HERO_CASES, HERO_IDENTITY } from "@/data/heroCases";
import { CHAPTER_NAV } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_CACHED_FRAMES = 56;
const VIDEO_END_PROGRESS = 0.76; // Video finishes scrubbing at 76% of the pinned hero scroll

export default function VideoDiveHero() {
  const lenis = useLenis();

  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const desktopBadgeRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const framesRef = useRef<(ImageBitmap | null)[]>([]);
  const framesReadyRef = useRef(false);
  const lastDrawnIdxRef = useRef(-1);
  const targetProgressRef = useRef(0);
  const idleSwayAnimRef = useRef<Animation | null>(null);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeTab, setActiveTab] = useState<"projects" | "explore">("projects");
  const [caseIndex, setCaseIndex] = useState(0);
  const [showLiveIframe, setShowLiveIframe] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const currentCase = HERO_CASES[caseIndex];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Draw a specific normalized progress [0..1] onto the full-bleed canvas
  const drawFrameAtProgress = useCallback((p: number) => {
    const clamped = Math.max(0, Math.min(1, p));
    targetProgressRef.current = clamped;

    const canvas = canvasRef.current;
    const video = videoRef.current;

    if (framesReadyRef.current && canvas && framesRef.current.length > 0) {
      const idx = Math.min(
        framesRef.current.length - 1,
        Math.max(0, Math.round(clamped * (framesRef.current.length - 1)))
      );
      if (idx === lastDrawnIdxRef.current) return;
      const bmp = framesRef.current[idx];
      if (bmp) {
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(bmp, 0, 0, canvas.width, canvas.height);
          lastDrawnIdxRef.current = idx;
          return;
        }
      }
    }

    // Fallback before frame cache finishes (or if ImageBitmap unavailable): direct video seek
    if (video && Number.isFinite(video.duration) && video.duration > 0) {
      const targetTime = Math.min(clamped * video.duration, Math.max(video.duration - 0.02, 0));
      if (Math.abs(video.currentTime - targetTime) > 0.015) {
        video.currentTime = targetTime;
      }
    }
  }, []);

  // Paint poster frame immediately on mount, then pre-decode all frames for 60fps forward/backward scrub
  useEffect(() => {
    let cancelled = false;

    const posterImg = new Image();
    posterImg.src = "/media/hero-dive-poster.jpg";
    posterImg.onload = () => {
      if (cancelled || framesReadyRef.current || !canvasRef.current) return;
      const ctx = canvasRef.current.getContext("2d");
      if (ctx && targetProgressRef.current <= 0.02) {
        ctx.drawImage(posterImg, 0, 0, canvasRef.current.width, canvasRef.current.height);
      }
    };

    const decoder = document.createElement("video");
    decoder.src = "/media/hero-dive.mp4";
    decoder.muted = true;
    decoder.playsInline = true;
    decoder.preload = "auto";
    decoder.crossOrigin = "anonymous";

    const offscreen = document.createElement("canvas");
    offscreen.width = 1600;
    offscreen.height = 900;
    const offCtx = offscreen.getContext("2d");

    const extractFrames = async () => {
      await new Promise<void>((resolve) => {
        if (decoder.readyState >= 1) resolve();
        else decoder.onloadedmetadata = () => resolve();
      });
      if (cancelled || !Number.isFinite(decoder.duration) || !offCtx) return;

      const duration = decoder.duration;
      const bitmaps: (ImageBitmap | null)[] = new Array(TOTAL_CACHED_FRAMES).fill(null);

      for (let i = 0; i < TOTAL_CACHED_FRAMES; i++) {
        if (cancelled) return;
        const t = Math.min((i / (TOTAL_CACHED_FRAMES - 1)) * duration, Math.max(duration - 0.02, 0));
        await new Promise<void>((resolve) => {
          const onSeeked = () => {
            decoder.removeEventListener("seeked", onSeeked);
            resolve();
          };
          decoder.addEventListener("seeked", onSeeked);
          decoder.currentTime = t;
        });
        if (cancelled) return;
        offCtx.drawImage(decoder, 0, 0, offscreen.width, offscreen.height);
        if (typeof createImageBitmap === "function") {
          bitmaps[i] = await createImageBitmap(offscreen);
        }
        // Immediately paint frame 0 once ready
        if (i === 0 && canvasRef.current && bitmaps[0]) {
          const ctx = canvasRef.current.getContext("2d");
          if (ctx) {
            ctx.drawImage(bitmaps[0], 0, 0, canvasRef.current.width, canvasRef.current.height);
          }
        }
      }

      if (!cancelled) {
        framesRef.current = bitmaps;
        framesReadyRef.current = true;
        lastDrawnIdxRef.current = -1;
        drawFrameAtProgress(targetProgressRef.current);
      }
    };

    extractFrames().catch(() => {
      // Video element fallback remains active
    });

    return () => {
      cancelled = true;
      framesRef.current.forEach((bmp) => bmp?.close());
      framesRef.current = [];
      decoder.src = "";
    };
  }, [drawFrameAtProgress]);

  // Idle pendulum sway on lanyard badge
  useEffect(() => {
    if (reducedMotion || !desktopBadgeRef.current) return;
    idleSwayAnimRef.current = desktopBadgeRef.current.animate(
      [{ transform: "rotate(-1.1deg)" }, { transform: "rotate(1.1deg)" }],
      {
        duration: 3200,
        iterations: Infinity,
        direction: "alternate",
        easing: "ease-in-out",
      }
    );
    return () => idleSwayAnimRef.current?.cancel();
  }, [reducedMotion]);

  const handleBadgeHover = useCallback(() => {
    if (reducedMotion || !desktopBadgeRef.current || scrollProgress > 0.15) return;
    desktopBadgeRef.current.animate(
      [
        { transform: "rotate(0deg)" },
        { transform: "rotate(-6deg)" },
        { transform: "rotate(4deg)" },
        { transform: "rotate(-2deg)" },
        { transform: "rotate(0deg)" },
      ],
      {
        duration: 1400,
        composite: "add",
        easing: "cubic-bezier(0.25, 1, 0.5, 1)",
      }
    );
  }, [reducedMotion, scrollProgress]);

  // GSAP ScrollTrigger: Pin hero & scrub video forward on scroll down, backward on scroll up
  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const st = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=2000",
        pin: true,
        scrub: 0.25,
        onUpdate: (self) => {
          const p = self.progress;
          const videoP = Math.min(p / VIDEO_END_PROGRESS, 1);
          drawFrameAtProgress(videoP);
          setScrollProgress(p);
        },
      });

      scrollTriggerRef.current = st;

      return () => {
        st.kill();
        scrollTriggerRef.current = null;
      };
    },
    { scope: sectionRef, dependencies: [drawFrameAtProgress] }
  );

  // Smooth jump helpers
  const scrollToY = useCallback(
    (y: number) => {
      if (lenis) {
        lenis.scrollTo(y, { duration: 1.25 });
      } else {
        window.scrollTo({ top: y, behavior: reducedMotion ? "auto" : "smooth" });
      }
    },
    [lenis, reducedMotion]
  );

  const jumpToHeroStart = useCallback(() => {
    setShowLiveIframe(false);
    scrollToY(0);
  }, [scrollToY]);

  const jumpToLaptopEnd = useCallback(() => {
    const st = scrollTriggerRef.current;
    if (st) {
      const targetY = st.start + (st.end - st.start) * 0.88;
      scrollToY(targetY);
    } else {
      scrollToY(1760);
    }
  }, [scrollToY]);

  const jumpToChapter = useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (lenis) {
        lenis.scrollTo(el, { duration: 1.15 });
      } else {
        el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      }
    },
    [lenis, reducedMotion]
  );

  // Opacity curves driven by scroll progress
  const introTextOpacity = Math.max(0, 1 - scrollProgress / 0.22);
  const laptopUiProgress = Math.max(0, Math.min(1, (scrollProgress - 0.7) / 0.1));
  const isLaptopActive = laptopUiProgress > 0.2;

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative h-[100dvh] w-full overflow-hidden bg-[#0b2f20] select-none"
    >
      {/* ===================== 16:9 ASPECT-LOCKED VIDEO + LAPTOP SCREEN STAGE ===================== */}
      <div
        style={{
          width: "max(100vw, 177.78vh)",
          height: "max(100vh, 56.25vw)",
        }}
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        {/* Static-start fallback video (paused at t=0 until pre-decoded frames take over) */}
        <video
          ref={videoRef}
          src="/media/hero-dive.mp4"
          poster="/media/hero-dive-poster.jpg"
          muted
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* High-speed 60fps scrubbed frame canvas */}
        <canvas
          ref={canvasRef}
          width={1600}
          height={900}
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Subtle top gradient scrim so SANKALP & nav tags stay crisp */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#071e15]/55 via-[#071e15]/20 to-transparent"
          style={{ opacity: introTextOpacity }}
        />

        {/* ===================== DESKTOP END-OF-VIDEO MACBOOK SCREEN DISPLAY ===================== */}
        {/* Coordinates matched exactly to final frames (vid-90 / vid-100): left 16.5%, top 9.2%, width 67.2%, height 75% */}
        <div
          aria-hidden={!isLaptopActive}
          style={{
            left: "16.5%",
            top: "9.2%",
            width: "67.2%",
            height: "75.0%",
            opacity: laptopUiProgress,
            transform: `scale(${0.96 + 0.04 * laptopUiProgress})`,
            background: "linear-gradient(135deg, #0b2f20 0%, #0e3927 55%, #071e15 100%)",
          }}
          className={`hidden md:flex absolute z-[9] rounded-[10px] overflow-hidden border border-[#14503a]/30 text-[#f3f7f5] shadow-inner transition-opacity duration-150 flex-col justify-between p-5 lg:p-7 ${
            isLaptopActive ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          {/* Laptop OS Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#cfeee0]/20 pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#cfeee0]" />
              <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#cfeee0]">
                SANKALP.OS • INSIDE THE WORK
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setActiveTab("projects");
                  setShowLiveIframe(false);
                }}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                  activeTab === "projects"
                    ? "bg-[#cfeee0] text-[#0d0f0e]"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                <FolderGit2 className="h-3.5 w-3.5" />
                <span>Projects</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab("explore");
                  setShowLiveIframe(false);
                }}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                  activeTab === "explore"
                    ? "bg-[#cfeee0] text-[#0d0f0e]"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                <Compass className="h-3.5 w-3.5" />
                <span>Explore My World</span>
              </button>
            </div>
          </div>

          {/* Laptop OS Main Content */}
          {activeTab === "projects" ? (
            <div className="relative flex-1 my-3 flex flex-col justify-between overflow-hidden rounded-xl border border-[#cfeee0]/15 bg-[#071e15]/60 p-4 sm:p-6">
              {showLiveIframe ? (
                <iframe
                  src={currentCase.liveUrl}
                  title={`${currentCase.title} live preview`}
                  className="absolute inset-0 h-full w-full border-0 bg-white z-10"
                  loading="lazy"
                />
              ) : (
                <>
                  {/* Project selector pills */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {HERO_CASES.map((item, idx) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setCaseIndex(idx)}
                          className={`rounded-sm px-2.5 py-1 font-mono text-[10px] sm:text-xs font-bold transition-colors ${
                            idx === caseIndex
                              ? "bg-white text-[#0d0f0e]"
                              : "bg-white/10 text-[#cfeee0] hover:bg-white/20"
                          }`}
                        >
                          {item.title}
                        </button>
                      ))}
                    </div>
                    <span className="font-mono text-xs text-[#cfeee0]">
                      0{caseIndex + 1} / 0{HERO_CASES.length}
                    </span>
                  </div>

                  {/* Active project details */}
                  <div className="my-auto py-3">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#cfeee0]">
                      <Sparkles className="h-3 w-3" />
                      {currentCase.accentLabel}
                    </span>
                    <h2 className="mt-1 font-[family-name:var(--font-anton)] text-3xl sm:text-5xl tracking-wide text-white">
                      {currentCase.title}
                    </h2>
                    <p className="mt-2 max-w-2xl text-xs sm:text-base text-[#f3f7f5]/90 leading-relaxed">
                      {currentCase.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {currentCase.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-[#cfeee0]/15 border border-[#cfeee0]/25 px-2.5 py-0.5 font-mono text-[10px] text-[#cfeee0]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* Bottom action row */}
              <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setShowLiveIframe((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-[11px] font-mono text-white hover:bg-white/25"
                >
                  <MonitorPlay className="h-3.5 w-3.5" />
                  {showLiveIframe ? "Back to Summary" : "Live Frame"}
                </button>

                <a
                  href={currentCase.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-tag inline-flex items-center gap-1.5 rounded-sm px-3.5 py-1.5 text-xs font-bold"
                >
                  <span>Visit Live</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ) : (
            <div className="flex-1 my-3 overflow-y-auto rounded-xl border border-[#cfeee0]/15 bg-[#071e15]/60 p-4 sm:p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="font-[family-name:var(--font-anton)] text-xl sm:text-2xl uppercase tracking-wide text-white">
                  Jump to Any Chapter
                </span>
                <span className="font-mono text-[10px] text-[#cfeee0]">11 IMMERSIVE WORLDS</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {CHAPTER_NAV.filter((c) => c.id !== "hero").map((ch, idx) => (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => jumpToChapter(ch.id)}
                    className="group text-left rounded-xl border border-[#cfeee0]/20 bg-[#0b2f20]/80 p-2.5 sm:p-3 transition-all hover:border-[#cfeee0] hover:bg-[#14503a]"
                  >
                    <div className="font-mono text-[10px] text-[#cfeee0]">
                      {String(idx + 1).padStart(2, "0")} • {ch.group}
                    </div>
                    <div className="mt-0.5 font-[family-name:var(--font-inter-tight)] text-xs sm:text-sm font-bold text-white group-hover:text-[#cfeee0]">
                      {ch.label} →
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Laptop OS Footer */}
          <div className="flex items-center justify-between gap-2 text-[10px] sm:text-xs font-mono text-[#cfeee0]">
            <span>KEEP SCROLLING FOR CRICKET, BIKES &amp; MORE</span>
            <button
              type="button"
              onClick={() => jumpToChapter("cricket")}
              className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-white hover:bg-white/20"
            >
              <span>Enter Story</span>
              <ArrowDown className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>

      {/* ===================== MOBILE END-OF-VIDEO LAPTOP SCREEN DISPLAY (< 768px) ===================== */}
      <div
        aria-hidden={!isLaptopActive}
        style={{ opacity: laptopUiProgress }}
        className={`md:hidden absolute inset-x-3 top-20 bottom-6 z-[9] rounded-2xl border border-[#cfeee0]/30 bg-[#0b2f20]/95 backdrop-blur-md p-4 text-[#f3f7f5] flex flex-col justify-between shadow-2xl ${
          isLaptopActive ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between gap-2 border-b border-[#cfeee0]/20 pb-2.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#cfeee0]">
            SANKALP.OS
          </span>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setActiveTab("projects")}
              className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                activeTab === "projects" ? "bg-[#cfeee0] text-[#0d0f0e]" : "bg-white/10 text-white"
              }`}
            >
              Projects
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("explore")}
              className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                activeTab === "explore" ? "bg-[#cfeee0] text-[#0d0f0e]" : "bg-white/10 text-white"
              }`}
            >
              Chapters
            </button>
          </div>
        </div>

        {activeTab === "projects" ? (
          <div className="my-2 flex-1 flex flex-col justify-between rounded-xl border border-[#cfeee0]/15 bg-[#071e15]/70 p-3.5">
            <div className="flex flex-wrap gap-1">
              {HERO_CASES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCaseIndex(idx)}
                  className={`rounded-sm px-2 py-0.5 font-mono text-[10px] font-bold ${
                    idx === caseIndex ? "bg-white text-[#0d0f0e]" : "bg-white/10 text-[#cfeee0]"
                  }`}
                >
                  {item.title}
                </button>
              ))}
            </div>
            <div className="my-auto py-2">
              <h3 className="font-[family-name:var(--font-anton)] text-2xl text-white">
                {currentCase.title}
              </h3>
              <p className="mt-1 text-xs text-[#f3f7f5]/90 leading-relaxed">
                {currentCase.description}
              </p>
            </div>
            <a
              href={currentCase.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-tag inline-flex items-center justify-center gap-1 rounded-sm px-3 py-1.5 text-xs font-bold"
            >
              <span>Visit Live</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        ) : (
          <div className="my-2 flex-1 overflow-y-auto grid grid-cols-2 gap-2">
            {CHAPTER_NAV.filter((c) => c.id !== "hero").map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => jumpToChapter(ch.id)}
                className="text-left rounded-xl border border-[#cfeee0]/20 bg-[#071e15]/80 p-2.5 text-xs font-bold text-white"
              >
                {ch.shortLabel} →
              </button>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => jumpToChapter("cricket")}
          className="w-full rounded-full bg-white/10 py-2 font-mono text-[11px] text-[#cfeee0]"
        >
          Enter Story (Cricket &amp; More) ↓
        </button>
      </div>

      {/* ===================== HERO OVERLAY TEXTS ("what makes me" + "SANKALP" + Lanyard) ===================== */}
      <div
        style={{
          opacity: introTextOpacity,
          transform: `translateY(${-scrollProgress * 60}px)`,
        }}
        className={`pointer-events-none absolute inset-0 z-[5] overflow-hidden will-change-transform ${
          introTextOpacity <= 0.02 ? "invisible" : "visible"
        }`}
      >
        {/* Giant SANKALP Wordmark (top edge, subtle fade at baseline) */}
        <svg
          viewBox="0 0 1440 240"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute top-2 md:top-1 left-0 w-full h-[18vw] md:h-[220px] pointer-events-none opacity-85"
        >
          <defs>
            <linearGradient id="vid-sankalp-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="65%" stopColor="#f1f5f3" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#cfeee0" stopOpacity="0.16" />
            </linearGradient>
          </defs>
          <text
            x="720"
            y="200"
            textAnchor="middle"
            fill="url(#vid-sankalp-grad)"
            style={{
              fontFamily: "var(--font-inter-tight), sans-serif",
              fontWeight: 900,
              fontSize: "238px",
              letterSpacing: "-6px",
            }}
          >
            {HERO_IDENTITY.wordmark}
          </text>
        </svg>

        {/* Handwritten "what makes me" Script (left emerald corner) */}
        <div
          className="absolute -rotate-[8deg] text-white"
          style={{
            left: "clamp(20px, 4vw, 56px)",
            top: "clamp(108px, 21vh, 198px)",
            fontFamily: "var(--font-caveat-brush), cursive",
            fontSize: "clamp(34px, 5.5vw, 76px)",
            lineHeight: 0.95,
            textShadow: "0 10px 28px rgba(0, 0, 0, 0.55)",
          }}
        >
          {HERO_IDENTITY.script}
        </div>

        {/* Hanging Lanyard ID Badge (desktop right corner, clear of about me / connect tags) */}
        <div
          ref={desktopBadgeRef}
          onMouseEnter={handleBadgeHover}
          style={{ right: "212px", left: "auto", top: "-14px" }}
          className="hidden lg:block pointer-events-auto absolute origin-top cursor-pointer scale-[0.86]"
        >
          <div className="mx-auto w-[26px] h-[118px] bg-gradient-to-b from-[#e9eeeb] to-[#ffffff] shadow-md relative">
            <div className="absolute inset-x-0 top-0 bottom-0 opacity-20 bg-[repeating-linear-gradient(45deg,#0b2f20_0px,#0b2f20_2px,transparent_2px,transparent_6px)]" />
          </div>
          <div className="mx-auto -mt-1 w-[24px] h-[20px] rounded-md bg-gradient-to-b from-[#d4d8e1] via-[#ffffff] to-[#9aa1ad] border border-black/20 shadow flex items-center justify-center">
            <span className="h-2 w-2 rounded-full bg-[#11402c]" />
          </div>

          <div className="-mt-1 w-[212px] rounded-2xl bg-white/25 p-1.5 backdrop-blur-md border border-white/55 shadow-[0_22px_45px_rgba(0,0,0,0.45)]">
            <div className="rounded-xl bg-[#f7faf8] p-3 text-[#0d0f0e]">
              <div className="flex items-center justify-between border-b border-black/10 pb-1.5">
                <span className="font-[family-name:var(--font-inter-tight)] text-xs font-extrabold tracking-wider">
                  {HERO_IDENTITY.lanyard.headerLeft}
                  <span className="ml-1 font-semibold text-[#11402c]">
                    {HERO_IDENTITY.lanyard.headerRight}
                  </span>
                </span>
                <span className="font-mono text-[11px] font-bold text-[#11402c]">
                  {HERO_IDENTITY.lanyard.year}
                </span>
              </div>

              <div className="mt-1.5 font-[family-name:var(--font-inter-tight)] text-[9.5px] font-bold tracking-[0.16em] text-[#11402c]">
                {HERO_IDENTITY.lanyard.role}
              </div>

              <div className="mt-1.5 overflow-hidden rounded-lg border border-black/10 bg-[#0b2f20] aspect-[4/4.2]">
                <img
                  src={HERO_IDENTITY.lanyard.photoSrc}
                  alt="Sankalp Mane ID card portrait"
                  className="ph h-full w-full object-cover object-top"
                />
              </div>

              <div className="mt-2 space-y-1">
                {HERO_IDENTITY.lanyard.rows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-2 border-b border-dotted border-black/25 pb-0.5 text-[9px]"
                  >
                    <span className="font-mono font-semibold text-black/55">{row.label}</span>
                    <span className="font-[family-name:var(--font-inter-tight)] font-bold text-[#0d0f0e] text-right">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===================== VIEWPORT-PINNED TOP NAV TAGS & BOTTOM SCROLL HINT ===================== */}
      <div className="pointer-events-none absolute inset-0 z-[10] box-border flex flex-col justify-between px-4 py-4 sm:px-7 sm:py-6">
        <div className="flex items-start justify-between gap-2">
          <div className="pointer-events-auto flex flex-wrap items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={jumpToHeroStart}
              className="hero-tag rounded-sm px-3.5 py-1.5 text-xs sm:text-sm"
            >
              {HERO_IDENTITY.navTags.topLeft1}
            </button>
            <button
              type="button"
              onClick={jumpToLaptopEnd}
              className="hero-tag rounded-sm px-3.5 py-1.5 text-xs sm:text-sm"
            >
              {HERO_IDENTITY.navTags.topLeft2}
            </button>
          </div>

          <button
            type="button"
            onClick={jumpToHeroStart}
            className={`font-[family-name:var(--font-inter-tight)] font-black tracking-tight text-lg sm:text-2xl text-[#0d0f0e] bg-white/85 px-3 py-0.5 rounded-sm shadow transition-all duration-300 ${
              isLaptopActive
                ? "opacity-100 pointer-events-auto translate-y-0"
                : "opacity-0 pointer-events-none -translate-y-2"
            }`}
          >
            {HERO_IDENTITY.wordmark}
          </button>

          <div className="pointer-events-auto flex flex-wrap items-center justify-end gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => jumpToChapter("cricket")}
              className="hero-tag rounded-sm px-3.5 py-1.5 text-xs sm:text-sm"
            >
              {HERO_IDENTITY.navTags.topRight1}
            </button>
            <button
              type="button"
              onClick={() => jumpToChapter("coding-profiles")}
              className="hero-tag rounded-sm px-3.5 py-1.5 text-xs sm:text-sm"
            >
              {HERO_IDENTITY.navTags.topRight2}
            </button>
          </div>
        </div>

        {/* Bottom Scroll Hint */}
        <div
          style={{ opacity: introTextOpacity }}
          className={`mx-auto flex flex-col items-center gap-2 pb-2 transition-opacity ${
            introTextOpacity <= 0.05 ? "pointer-events-none" : ""
          }`}
        >
          <div className="relative h-10 w-[2px] overflow-hidden bg-white/40 rounded-full">
            <span className="hero-drip-bead absolute top-0 left-0 w-full h-3 bg-white rounded-full" />
          </div>
          <button
            type="button"
            onClick={jumpToLaptopEnd}
            className="pointer-events-auto font-[family-name:var(--font-inter-tight)] text-[11px] font-bold tracking-[0.26em] text-white drop-shadow"
          >
            {HERO_IDENTITY.scrollHint}
          </button>
        </div>
      </div>
    </section>
  );
}
