"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "lenis/react";
import { HERO_IDENTITY } from "@/data/heroCases";
import LaptopWebsiteOS from "@/components/laptop/LaptopWebsiteOS";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_CACHED_FRAMES = 48;
const VIDEO_END_PROGRESS = 0.34; // Fast, fluid 3D dive completes around ~714px of scroll
const SCROLL_ENGAGE_PROGRESS = 0.76; // Generous ~880px open-laptop pause plateau (34% -> 76%) before inner scrolling begins

export default function VideoDiveHero() {
  const lenis = useLenis();

  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const desktopBadgeRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const laptopScrollRef = useRef<HTMLDivElement>(null);

  const framesRef = useRef<(ImageBitmap | null)[]>([]);
  const framesReadyRef = useRef(false);
  const lastDrawnIdxRef = useRef(-1);
  const targetVideoPRef = useRef(0);
  const renderedVideoPRef = useRef(0);
  const targetInnerScrollRef = useRef(0);
  const innerScrollActiveRef = useRef(false);
  const idleSwayAnimRef = useRef<Animation | null>(null);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [videoAtMacbook, setVideoAtMacbook] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [shouldMountOS, setShouldMountOS] = useState(false);
  const [targetJumpId, setTargetJumpId] = useState<string | null>(null);
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(mqMotion.matches);
    syncMotion();
    mqMotion.addEventListener("change", syncMotion);

    const mqMobile = window.matchMedia("(max-width: 767px)");
    const syncMobile = () => setIsMobileViewport(mqMobile.matches);
    syncMobile();
    mqMobile.addEventListener("change", syncMobile);

    const osTimer = window.setTimeout(() => setShouldMountOS(true), 1200);

    return () => {
      window.clearTimeout(osTimer);
      mqMotion.removeEventListener("change", syncMotion);
      mqMobile.removeEventListener("change", syncMobile);
    };
  }, []);

  // Paint exact decoded frame onto full-bleed canvas, or seek live <video> without thrashing while frames warm up
  const paintVideoProgress = useCallback((p: number) => {
    const clamped = Math.max(0, Math.min(1, p));
    const canvas = canvasRef.current;
    const video = videoRef.current;

    if (framesReadyRef.current && canvas && framesRef.current.length > 0) {
      const idx = Math.min(
        framesRef.current.length - 1,
        Math.max(0, Math.round(clamped * (framesRef.current.length - 1)))
      );
      if (idx !== lastDrawnIdxRef.current) {
        const bmp = framesRef.current[idx];
        if (bmp) {
          const ctx = canvas.getContext("2d");
          if (ctx) {
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = "high";
            ctx.drawImage(bmp, 0, 0, canvas.width, canvas.height);
            lastDrawnIdxRef.current = idx;
          }
        }
      }
      setVideoAtMacbook(clamped >= 0.9);
      return;
    }

    // Fallback before frame cache finishes: non-thrashing seek on live <video> element
    if (video && Number.isFinite(video.duration) && video.duration > 0) {
      const targetTime = Math.min(clamped * video.duration, Math.max(video.duration - 0.02, 0));
      if (!video.seeking && Math.abs(video.currentTime - targetTime) > 0.018) {
        video.currentTime = targetTime;
      }
      const actualRatio = video.currentTime / video.duration;
      setVideoAtMacbook(actualRatio >= 0.88 || clamped >= 0.94);
    }
  }, []);

  // Ensure live <video> catches up to latest target right after each seek finishes
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onSeeked = () => {
      if (framesReadyRef.current || !Number.isFinite(video.duration) || video.duration <= 0) {
        return;
      }
      const targetTime = Math.min(
        renderedVideoPRef.current * video.duration,
        Math.max(video.duration - 0.02, 0)
      );
      if (Math.abs(video.currentTime - targetTime) > 0.025) {
        video.currentTime = targetTime;
      }
      setVideoAtMacbook(video.currentTime / video.duration >= 0.88);
    };
    video.addEventListener("seeked", onSeeked);
    return () => video.removeEventListener("seeked", onSeeked);
  }, []);

  // Update target video progress; the continuous 60fps ticker interpolates smoothly across frames
  const drawFrameAtProgress = useCallback(
    (p: number) => {
      const clamped = Math.max(0, Math.min(1, p));
      targetVideoPRef.current = clamped;
      if (reducedMotion || Math.abs(renderedVideoPRef.current - clamped) < 0.002) {
        renderedVideoPRef.current = clamped;
        paintVideoProgress(clamped);
      }
    },
    [paintVideoProgress, reducedMotion]
  );

  // Continuous 60fps exponential damping loop for silky-smooth video scrubbing & MacBook inner scroll
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      // 1. Smoothly glide video frames toward target progress
      const targetV = targetVideoPRef.current;
      const diffV = targetV - renderedVideoPRef.current;
      if (Math.abs(diffV) > 0.0003) {
        const factorV = 1 - Math.exp(-24 * dt);
        renderedVideoPRef.current =
          Math.abs(diffV) < 0.0008 ? targetV : renderedVideoPRef.current + diffV * factorV;
        paintVideoProgress(renderedVideoPRef.current);
      }

      // 2. Smoothly glide internal MacBook scroll container on wheel gestures
      const el = laptopScrollRef.current;
      if (el && innerScrollActiveRef.current) {
        const diffS = targetInnerScrollRef.current - el.scrollTop;
        if (Math.abs(diffS) > 0.6) {
          const factorS = 1 - Math.exp(-15 * dt);
          el.scrollTop += diffS * factorS;
        } else {
          el.scrollTop = targetInnerScrollRef.current;
          innerScrollActiveRef.current = false;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [paintVideoProgress]);

  // Pre-decode frames in background; keep canvas transparent until all frames are ready so live <video> never gets masked by frame 0
  useEffect(() => {
    if (window.matchMedia("(max-width: 767px)").matches) return;
    let cancelled = false;
    if (canvasRef.current) {
      canvasRef.current.style.opacity = "0";
    }

    const decoder = document.createElement("video");
    decoder.src = "/media/hero-dive.mp4";
    decoder.muted = true;
    decoder.playsInline = true;
    decoder.preload = "auto";
    decoder.crossOrigin = "anonymous";

    const offscreen = document.createElement("canvas");
    offscreen.width = 1440;
    offscreen.height = 810;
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
      }

      if (!cancelled) {
        framesRef.current = bitmaps;
        framesReadyRef.current = true;
        lastDrawnIdxRef.current = -1;
        paintVideoProgress(renderedVideoPRef.current);
        if (canvasRef.current) {
          canvasRef.current.style.opacity = "1";
        }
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
  }, [paintVideoProgress]);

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

  const scrollProgressRef = useRef(0);

  // GSAP ScrollTrigger: Pin hero & scrub video smoothly into MacBook, followed by a dock pause plateau
  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const st = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=2100",
        pin: true,
        scrub: 0.14,
        onUpdate: (self) => {
          const p = self.progress;
          scrollProgressRef.current = p;
          if (p > 0.015) {
            setShouldMountOS(true);
          }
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
        lenis.scrollTo(y, { duration: 1.05 });
      } else {
        window.scrollTo({ top: y, behavior: reducedMotion ? "auto" : "smooth" });
      }
    },
    [lenis, reducedMotion]
  );

  const jumpToHeroStart = useCallback(() => {
    setTargetJumpId(null);
    targetInnerScrollRef.current = 0;
    innerScrollActiveRef.current = false;
    if (laptopScrollRef.current) {
      laptopScrollRef.current.scrollTop = 0;
    }
    scrollToY(0);
  }, [scrollToY]);

  const jumpToLaptopEnd = useCallback(
    (jumpId?: string) => {
      setShouldMountOS(true);
      if (jumpId) {
        setTargetJumpId(jumpId);
      }
      const st = scrollTriggerRef.current;
      if (st) {
        const targetY = st.start + (st.end - st.start) * 0.88;
        scrollToY(targetY);
      } else {
        scrollToY(1848);
      }
    },
    [scrollToY]
  );

  // Opacity & scale curves driven smoothly by scroll progress + actual video frame arrival
  const introTextOpacity = Math.max(0, 1 - scrollProgress / 0.14);
  const rawUi = Math.max(0, Math.min(1, (scrollProgress - 0.31) / 0.09));
  const laptopUiProgress = videoAtMacbook ? rawUi * rawUi * (3 - 2 * rawUi) : 0;
  const isLaptopActive = laptopUiProgress > 0.18;

  // Unified capture wheel handoff:
  // - 0 -> 0.64: outer scroll glides smoothly into the laptop + rests briefly on the open-laptop pause plateau.
  // - >= 0.64: wheel glides internal LaptopWebsiteOS via 60fps rAF lerp; scrolling back up to top yields back through the plateau.
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      const p = scrollProgressRef.current;
      const el = laptopScrollRef.current;
      if (!el || p < SCROLL_ENGAGE_PROGRESS) return;

      const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight);
      if (!innerScrollActiveRef.current) {
        targetInnerScrollRef.current = el.scrollTop;
      }

      if (e.deltaY > 0) {
        if (targetInnerScrollRef.current < maxScroll - 1) {
          e.preventDefault();
          e.stopPropagation();
          targetInnerScrollRef.current = Math.min(
            maxScroll,
            targetInnerScrollRef.current + e.deltaY
          );
          innerScrollActiveRef.current = true;
        }
        return;
      }

      if (e.deltaY < 0 && targetInnerScrollRef.current > 2) {
        e.preventDefault();
        e.stopPropagation();
        targetInnerScrollRef.current = Math.max(0, targetInnerScrollRef.current + e.deltaY);
        innerScrollActiveRef.current = true;
      }
    };

    window.addEventListener("wheel", handleWheel, { capture: true, passive: false });
    return () => window.removeEventListener("wheel", handleWheel, { capture: true });
  }, []);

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
        {/* Instant SSR first-paint poster image underneath <video> & <canvas> */}
        <img
          src="/media/hero-dive-poster.jpg"
          alt="Sankalp Mane studio portrait"
          fetchPriority="high"
          loading="eager"
          decoding="sync"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Static-start fallback video (paused at t=0 until pre-decoded frames take over) */}
        <video
          ref={videoRef}
          src="/media/hero-dive.mp4"
          poster="/media/hero-dive-poster.jpg"
          muted
          playsInline
          preload="auto"
          onLoadedData={() => setVideoReady(true)}
          style={{ opacity: videoReady ? 1 : 0 }}
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* High-speed 60fps scrubbed frame canvas */}
        <canvas
          ref={canvasRef}
          width={1440}
          height={810}
          style={{ opacity: 0 }}
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Subtle top gradient scrim so SANKALP & nav tags stay crisp */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#071e15]/55 via-[#071e15]/20 to-transparent"
          style={{ opacity: introTextOpacity }}
        />

        {/* ===================== DESKTOP END-OF-VIDEO MACBOOK SCREEN DISPLAY ===================== */}
        {/* Coordinates matched exactly to final frames (vid-90 / vid-100): recessed behind physical bezel glass */}
        {!isMobileViewport && shouldMountOS && (
          <div
            aria-hidden={!isLaptopActive}
            style={{
              left: "16.75%",
              top: "9.55%",
              width: "66.5%",
              height: "74.35%",
              opacity: laptopUiProgress,
              transform: `scale(${0.985 + 0.015 * laptopUiProgress})`,
              backgroundColor: "#ffffff",
              borderRadius: "12px 12px 6px 6px",
              boxShadow:
                "inset 0 0 0 1px rgba(0, 0, 0, 0.25), inset 0 8px 24px rgba(0, 0, 0, 0.14)",
            }}
            className={`hidden md:flex absolute z-[9] overflow-hidden ${
              isLaptopActive ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            <LaptopWebsiteOS
              scrollContainerRef={laptopScrollRef}
              targetJumpId={targetJumpId}
              onJumpHandled={() => setTargetJumpId(null)}
              onExitToHero={jumpToHeroStart}
              isLaptopActive={isLaptopActive}
            />
          </div>
        )}
      </div>

      {/* ===================== MOBILE END-OF-VIDEO LAPTOP SCREEN DISPLAY (< 768px) ===================== */}
      {isMobileViewport && (
        <div
          aria-hidden={!isLaptopActive}
          style={{
            opacity: laptopUiProgress,
            backgroundColor: "#ffffff",
            position: "absolute",
            left: 12,
            right: 12,
            top: 98,
            bottom: 20,
            borderRadius: 16,
          }}
          className={`md:hidden z-[9] border border-[#0d0f0e]/20 overflow-hidden shadow-2xl ${
            isLaptopActive ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <LaptopWebsiteOS
            scrollContainerRef={laptopScrollRef}
            targetJumpId={targetJumpId}
            onJumpHandled={() => setTargetJumpId(null)}
            onExitToHero={jumpToHeroStart}
            isLaptopActive={isLaptopActive}
          />
        </div>
      )}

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

        {/* Hanging Lanyard ID Badge (desktop right corner, shifted right and down clear of top tags) */}
        <div
          ref={desktopBadgeRef}
          onMouseEnter={handleBadgeHover}
          style={{ right: "clamp(44px, 5.5vw, 96px)", left: "auto", top: "-12px" }}
          className="hidden lg:block pointer-events-auto absolute origin-top cursor-pointer"
        >
          <div style={{ transform: "scale(0.86)", transformOrigin: "top center" }}>
            <div
              className="mx-auto shadow-md relative"
              style={{
                width: "26px",
                height: "140px",
                background: "linear-gradient(180deg, #e9eeeb 0%, #ffffff 100%)",
              }}
            >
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
              onClick={() => jumpToLaptopEnd("os-projects")}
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
              onClick={() => jumpToLaptopEnd("os-cricket")}
              className="hero-tag rounded-sm px-3.5 py-1.5 text-xs sm:text-sm"
            >
              {HERO_IDENTITY.navTags.topRight1}
            </button>
            <button
              type="button"
              onClick={() => jumpToLaptopEnd("os-academics")}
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
            onClick={() => jumpToLaptopEnd("os-projects")}
            className="pointer-events-auto font-[family-name:var(--font-inter-tight)] text-[11px] font-bold tracking-[0.26em] text-white drop-shadow"
          >
            {HERO_IDENTITY.scrollHint}
          </button>
        </div>
      </div>
    </section>
  );
}
