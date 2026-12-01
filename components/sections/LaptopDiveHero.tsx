"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { ArrowDown, ArrowUpRight, MonitorPlay } from "lucide-react";
import Laptop3DScene from "@/components/hero/Laptop3DScene";
import PunchedPaperTicket from "@/components/ui/PunchedPaperTicket";
import { HERO_CASES, HERO_IDENTITY } from "@/data/heroCases";

type HeroMode = "hero" | "case";

export default function LaptopDiveHero() {
  const lenis = useLenis();

  const sectionRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<SVGSVGElement>(null);
  const scriptRef = useRef<HTMLDivElement>(null);
  const desktopBadgeRef = useRef<HTMLDivElement>(null);
  const mobileBadgeRef = useRef<HTMLDivElement>(null);
  const navTagsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const flashRef = useRef<HTMLDivElement>(null);
  const ticketWrapRef = useRef<HTMLDivElement>(null);
  const caseDescRef = useRef<HTMLDivElement>(null);

  const idleSwayAnimRef = useRef<Animation | null>(null);
  const transitionTimerRef = useRef<number | null>(null);
  const wheelLockUntilRef = useRef<number>(0);
  const touchStartYRef = useRef<number | null>(null);
  const entranceDoneRef = useRef<boolean>(false);

  const [mode, setMode] = useState<HeroMode>("hero");
  const [busy, setBusy] = useState(false);
  const [diveSettled, setDiveSettled] = useState(false);
  const [caseIndex, setCaseIndex] = useState(0);
  const [entered, setEntered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [showLiveIframe, setShowLiveIframe] = useState(false);

  const currentCase = HERO_CASES[caseIndex];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Dynamic 1440x810 reference scene-frame pose scaling
  const applyPose = useCallback(
    (targetMode: HeroMode, animate = false) => {
      const scene = sceneRef.current;
      if (!scene) return;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const baseScale = Math.max(vw / 1440, vh / 810);

      let tx: number;
      let ty: number;
      let s: number;

      if (targetMode === "hero") {
        s = baseScale;
        tx = (vw - 1440 * s) / 2;
        ty = 0;
      } else {
        s = baseScale * 1.45;
        tx = vw * 0.5 - 720 * s;
        ty = vh * 0.5 - 460 * s;
      }

      if (animate && !reducedMotion) {
        scene.style.transition =
          "transform 1.25s cubic-bezier(0.65, 0, 0.35, 1), filter 1.25s cubic-bezier(0.65, 0, 0.35, 1), opacity 0.9s ease";
      } else {
        scene.style.transition = "none";
      }

      scene.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${s})`;
      scene.style.filter = targetMode === "case" ? "blur(10px)" : "blur(0px)";
      scene.style.opacity = targetMode === "case" ? "0.14" : "1";
    },
    [reducedMotion]
  );

  useEffect(() => {
    applyPose(mode, false);
    const onResize = () => applyPose(mode, false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [applyPose, mode]);

  // Subtle mouse-tracking parallax on desktop hero scene
  useEffect(() => {
    if (reducedMotion || mode !== "hero") return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch" || !sceneRef.current || window.innerWidth <= 820) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 14;
      const ny = (e.clientY / window.innerHeight - 0.5) * 8;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const s = Math.max(vw / 1440, vh / 810);
      const tx = (vw - 1440 * s) / 2 - nx;
      const ty = -Math.max(0, ny * 0.5);
      sceneRef.current.style.transition = "transform 0.35s ease-out";
      sceneRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${s})`;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mode, reducedMotion]);

  const startIdleSway = useCallback(() => {
    if (reducedMotion) return;
    const target = window.innerWidth > 820 ? desktopBadgeRef.current : mobileBadgeRef.current;
    if (!target) return;
    idleSwayAnimRef.current?.cancel();
    idleSwayAnimRef.current = target.animate(
      [{ transform: "rotate(-1.1deg)" }, { transform: "rotate(1.1deg)" }],
      {
        duration: 3200,
        iterations: Infinity,
        direction: "alternate",
        easing: "ease-in-out",
      }
    );
  }, [reducedMotion]);

  const handleBadgeHover = useCallback(() => {
    if (reducedMotion || mode !== "hero") return;
    const target = window.innerWidth > 820 ? desktopBadgeRef.current : mobileBadgeRef.current;
    if (!target) return;
    target.animate(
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
  }, [mode, reducedMotion]);

  // Entrance sequence (runs once after fonts + hero cutout resolve, with 2.5s failsafe)
  useEffect(() => {
    if (entranceDoneRef.current) return;

    const runEntrance = () => {
      if (entranceDoneRef.current) return;
      entranceDoneRef.current = true;
      setEntered(true);

      if (reducedMotion) return;

      navTagsRef.current.forEach((btn, idx) => {
        if (!btn) return;
        btn.animate(
          [
            { opacity: 0, transform: "translateY(-28px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          {
            duration: 620,
            delay: idx * 80,
            fill: "both",
            easing: "cubic-bezier(0.3, 1.5, 0.5, 1)",
          }
        );
      });

      wordmarkRef.current?.animate(
        [
          { clipPath: "inset(100% 0 0 0)", transform: "translateY(16px)" },
          { clipPath: "inset(0 0 0 0)", transform: "translateY(0)" },
        ],
        {
          duration: 820,
          delay: 140,
          fill: "both",
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        }
      );

      scriptRef.current?.animate(
        [
          { clipPath: "inset(0 100% 0 0)", opacity: 0 },
          { clipPath: "inset(0 0 0 0)", opacity: 1 },
        ],
        {
          duration: 740,
          delay: 420,
          fill: "both",
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        }
      );

      const badge = window.innerWidth > 820 ? desktopBadgeRef.current : mobileBadgeRef.current;
      if (badge) {
        const dropAnim = badge.animate(
          [
            { opacity: 0, transform: "translateY(-360px) rotate(-5deg)" },
            { opacity: 1, transform: "translateY(14px) rotate(2.6deg)", offset: 0.65 },
            { opacity: 1, transform: "translateY(-4px) rotate(-1.2deg)", offset: 0.85 },
            { opacity: 1, transform: "translateY(0) rotate(0deg)" },
          ],
          {
            duration: 950,
            delay: 280,
            fill: "both",
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          }
        );
        dropAnim.onfinish = () => startIdleSway();
      }
    };

    const failsafe = window.setTimeout(runEntrance, 2500);
    const waitFonts = document.fonts ? document.fonts.ready : Promise.resolve();
    const imgPreload = new Promise<void>((resolve) => {
      const img = new Image();
      img.src = "/media/hero-studio-cut.png";
      if (img.complete) resolve();
      else {
        img.onload = () => resolve();
        img.onerror = () => resolve();
      }
    });

    Promise.all([waitFonts, imgPreload]).then(() => {
      window.clearTimeout(failsafe);
      runEntrance();
    });

    return () => window.clearTimeout(failsafe);
  }, [reducedMotion, startIdleSway]);

  const triggerCaseCardMotion = useCallback(() => {
    if (reducedMotion) return;

    flashRef.current?.animate(
      [{ opacity: 0 }, { opacity: 0.55, offset: 0.25 }, { opacity: 0 }],
      { duration: 520, easing: "ease-out" }
    );

    ticketWrapRef.current?.animate(
      [
        { opacity: 0, transform: "translateY(-44px) rotate(-4deg)" },
        { opacity: 1, transform: "translateY(6px) rotate(1.4deg)", offset: 0.7 },
        { opacity: 1, transform: "translateY(0) rotate(-1deg)" },
      ],
      { duration: 640, fill: "both", easing: "cubic-bezier(0.3, 1.4, 0.5, 1)" }
    );

    caseDescRef.current?.animate(
      [
        { opacity: 0, transform: "translateY(20px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      { duration: 500, delay: 90, fill: "both", easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    );
  }, [reducedMotion]);

  const handleDiveSettled = useCallback(() => {
    setDiveSettled(true);
    setBusy(false);
    triggerCaseCardMotion();
  }, [triggerCaseCardMotion]);

  const toCase = useCallback(
    (targetIdx = 0) => {
      if (busy) return;
      if (mode === "case") {
        setCaseIndex(targetIdx);
        setShowLiveIframe(false);
        triggerCaseCardMotion();
        return;
      }

      setBusy(true);
      setDiveSettled(false);
      setCaseIndex(targetIdx);
      setShowLiveIframe(false);
      idleSwayAnimRef.current?.cancel();

      const badge = window.innerWidth > 820 ? desktopBadgeRef.current : mobileBadgeRef.current;
      badge?.animate(
        [
          { opacity: 1, transform: "translateY(0) rotate(0deg)" },
          { opacity: 0, transform: "translateY(-360px) rotate(4deg)" },
        ],
        { duration: 480, fill: "forwards", easing: "cubic-bezier(0.4, 0, 1, 1)" }
      );

      setMode("case");
      applyPose("case", true);

      // Failsafe unlock in case Canvas callback takes longer
      const failsafeMs = reducedMotion ? 80 : 1400;
      if (transitionTimerRef.current) window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = window.setTimeout(() => {
        setDiveSettled(true);
        setBusy(false);
      }, failsafeMs);
    },
    [applyPose, busy, mode, reducedMotion, triggerCaseCardMotion]
  );

  const toHero = useCallback(() => {
    if (busy || mode === "hero") return;
    setBusy(true);
    setDiveSettled(false);
    setShowLiveIframe(false);
    setMode("hero");
    applyPose("hero", true);

    const durationMs = reducedMotion ? 80 : 1100;
    if (transitionTimerRef.current) window.clearTimeout(transitionTimerRef.current);
    transitionTimerRef.current = window.setTimeout(() => {
      setBusy(false);
      const badge = window.innerWidth > 820 ? desktopBadgeRef.current : mobileBadgeRef.current;
      badge?.animate(
        [
          { opacity: 0, transform: "translateY(-240px) rotate(-3deg)" },
          { opacity: 1, transform: "translateY(0) rotate(0deg)" },
        ],
        { duration: 640, fill: "forwards", easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
      );
      startIdleSway();
    }, durationMs);
  }, [applyPose, busy, mode, reducedMotion, startIdleSway]);

  const scrollToSection = useCallback(
    (id: string) => {
      const target = document.getElementById(id);
      if (!target) return;
      if (lenis) {
        lenis.scrollTo(target, { duration: 1.1 });
      } else {
        target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      }
    },
    [lenis, reducedMotion]
  );

  const nextCase = useCallback(() => {
    if (busy) return;
    if (caseIndex < HERO_CASES.length - 1) {
      setCaseIndex((prev) => prev + 1);
      setShowLiveIframe(false);
      triggerCaseCardMotion();
    } else {
      scrollToSection("cricket");
    }
  }, [busy, caseIndex, scrollToSection, triggerCaseCardMotion]);

  const prevCase = useCallback(() => {
    if (busy) return;
    if (caseIndex > 0) {
      setCaseIndex((prev) => prev - 1);
      setShowLiveIframe(false);
      triggerCaseCardMotion();
    } else {
      toHero();
    }
  }, [busy, caseIndex, toHero, triggerCaseCardMotion]);

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (window.scrollY > 8) return;
      if (busy) {
        e.preventDefault();
        return;
      }

      const now = performance.now();
      if (Math.abs(e.deltaY) < 12) return;

      if (mode === "hero" && e.deltaY > 0) {
        e.preventDefault();
        if (now < wheelLockUntilRef.current) return;
        wheelLockUntilRef.current = now + 700;
        toCase(0);
      } else if (mode === "case") {
        if (e.deltaY > 0 && caseIndex === HERO_CASES.length - 1) {
          if (now < wheelLockUntilRef.current) {
            e.preventDefault();
            return;
          }
          wheelLockUntilRef.current = now + 600;
          scrollToSection("cricket");
          return;
        }
        e.preventDefault();
        if (now < wheelLockUntilRef.current) return;
        wheelLockUntilRef.current = now + 520;
        if (e.deltaY > 0) nextCase();
        else prevCase();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (window.scrollY > 8 || busy) return;
      if (mode === "hero" && (e.key === "ArrowDown" || e.key === " ")) {
        e.preventDefault();
        toCase(0);
      } else if (mode === "case") {
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          e.preventDefault();
          nextCase();
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          e.preventDefault();
          prevCase();
        } else if (e.key === "Escape") {
          toHero();
        }
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (window.scrollY > 8) return;
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (window.scrollY > 8 || touchStartYRef.current === null || busy) return;
      const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current;
      const deltaY = touchStartYRef.current - endY;
      touchStartYRef.current = null;
      if (Math.abs(deltaY) < 42) return;

      if (mode === "hero" && deltaY > 0) {
        toCase(0);
      } else if (mode === "case") {
        if (deltaY > 0) nextCase();
        else prevCase();
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [busy, caseIndex, mode, nextCase, prevCase, scrollToSection, toCase, toHero]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="hero-studio-stage relative h-[100dvh] w-full overflow-hidden select-none"
    >
      {/* ===================== DESKTOP 1440x810 REFERENCE SCENE ===================== */}
      <div
        ref={sceneRef}
        className="hidden md:block absolute top-0 left-0 w-[1440px] h-[810px] origin-top-left will-change-transform"
      >
        {/* 1. Background Studio Plate (z-1) */}
        <img
          src="/media/hero-studio-plate.jpg"
          alt="Sankalp studio background"
          className="plate absolute top-0 left-0 w-[1440px] h-[960px] object-cover object-top z-[1]"
        />

        {/* 2. Giant Wordmark SANKALP (z-3) */}
        <svg
          ref={wordmarkRef}
          viewBox="0 0 1440 260"
          preserveAspectRatio="none"
          aria-hidden="true"
          className={`wm absolute top-[6px] left-0 w-[1440px] h-[260px] z-[3] pointer-events-none transition-all duration-700 ${
            mode === "case" ? "-translate-y-8 opacity-0" : "opacity-100"
          }`}
        >
          <defs>
            <linearGradient id="sankalp-wm-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="68%" stopColor="#f1f5f3" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#d7e6de" stopOpacity="0.28" />
            </linearGradient>
          </defs>
          <text
            x="720"
            y="222"
            textAnchor="middle"
            fill="url(#sankalp-wm-grad)"
            style={{
              fontFamily: "var(--font-inter-tight), sans-serif",
              fontWeight: 900,
              fontSize: "256px",
              letterSpacing: "-6px",
            }}
          >
            {HERO_IDENTITY.wordmark}
          </text>
        </svg>

        {/* 3. Pixel-Aligned Foreground Cutout (z-4, sits ON TOP of SANKALP so head overlaps) */}
        <img
          src="/media/hero-studio-cut.png"
          alt="Sankalp Mane studio portrait"
          className="cut absolute top-0 left-0 w-[1440px] h-[960px] object-cover object-top z-[4] pointer-events-none"
        />

        {/* 4. Hanging Lanyard ID Badge (z-6) */}
        <div
          ref={desktopBadgeRef}
          onMouseEnter={handleBadgeHover}
          style={{ right: "196px", left: "auto", top: "-18px" }}
          className={`badge absolute z-[6] origin-top cursor-pointer ${
            mode === "case" ? "pointer-events-none opacity-0" : ""
          }`}
        >
          <div className="mx-auto w-[28px] h-[112px] bg-gradient-to-b from-[#e9eeeb] to-[#ffffff] shadow-md relative">
            <div className="absolute inset-x-0 top-0 bottom-0 opacity-20 bg-[repeating-linear-gradient(45deg,#0b2f20_0px,#0b2f20_2px,transparent_2px,transparent_6px)]" />
          </div>
          <div className="mx-auto -mt-1 w-[26px] h-[22px] rounded-md bg-gradient-to-b from-[#d4d8e1] via-[#ffffff] to-[#9aa1ad] border border-black/20 shadow flex items-center justify-center">
            <span className="h-2 w-2 rounded-full bg-[#11402c]" />
          </div>

          <div className="-mt-1 w-[224px] rounded-2xl bg-white/25 p-1.5 backdrop-blur-md border border-white/55 shadow-[0_22px_45px_rgba(0,0,0,0.45)]">
            <div className="rounded-xl bg-[#f7faf8] p-3.5 text-[#0d0f0e]">
              <div className="flex items-center justify-between border-b border-black/10 pb-2">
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

              <div className="mt-2 font-[family-name:var(--font-inter-tight)] text-[10px] font-bold tracking-[0.16em] text-[#11402c]">
                {HERO_IDENTITY.lanyard.role}
              </div>

              <div className="mt-2 overflow-hidden rounded-lg border border-black/10 bg-[#0b2f20] aspect-[4/4.2]">
                <img
                  src={HERO_IDENTITY.lanyard.photoSrc}
                  alt="Sankalp Mane ID card portrait"
                  className="ph h-full w-full object-cover object-top"
                />
              </div>

              <div className="mt-2.5 space-y-1.5">
                {HERO_IDENTITY.lanyard.rows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-2 border-b border-dotted border-black/25 pb-0.5 text-[9.5px]"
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

        {/* 5. Handwritten Caveat Brush Script (z-6) */}
        <div
          ref={scriptRef}
          className={`script absolute left-[82px] top-[198px] z-[6] -rotate-[8deg] pointer-events-none transition-opacity duration-500 ${
            mode === "case" ? "opacity-0" : "opacity-100"
          }`}
          style={{
            fontFamily: "var(--font-caveat-brush), cursive",
            fontSize: "82px",
            lineHeight: 0.95,
            color: "#ffffff",
            textShadow: "0 10px 26px rgba(0, 0, 0, 0.42)",
          }}
        >
          {HERO_IDENTITY.script}
        </div>
      </div>

      {/* ===================== MOBILE HERO LAYER (<= 820px) ===================== */}
      <div
        className={`md:hidden absolute inset-0 overflow-hidden transition-all duration-700 ${
          mode === "case" ? "opacity-0 pointer-events-none scale-105" : "opacity-100"
        }`}
      >
        <div
          className="absolute top-[74px] inset-x-0 text-center pointer-events-none z-[2]"
          style={{
            fontFamily: "var(--font-inter-tight), sans-serif",
            fontWeight: 900,
            fontSize: "21vw",
            letterSpacing: "-0.04em",
            lineHeight: 0.9,
            background: "linear-gradient(180deg,#ffffff 0%,#f1f5f3 65%,rgba(215,230,222,0.28) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {HERO_IDENTITY.wordmark}
        </div>

        <div
          className="absolute left-5 top-[146px] z-[5] -rotate-[8deg] text-white"
          style={{
            fontFamily: "var(--font-caveat-brush), cursive",
            fontSize: "38px",
            textShadow: "0 6px 18px rgba(0,0,0,0.45)",
          }}
        >
          {HERO_IDENTITY.script}
        </div>

        <div
          ref={mobileBadgeRef}
          onClick={handleBadgeHover}
          style={{ right: "10px", left: "auto", top: "94px", width: "96px" }}
          className="absolute z-[6] origin-top"
        >
          <div className="origin-top-left scale-[0.44] w-[212px]">
            <div className="mx-auto w-[22px] h-[44px] bg-white/90 shadow" />
            <div className="-mt-1 w-[212px] rounded-2xl bg-white/30 p-1.5 backdrop-blur-md border border-white/50 shadow-xl">
              <div className="rounded-xl bg-[#f7faf8] p-3 text-[#0d0f0e]">
                <div className="flex items-center justify-between border-b border-black/10 pb-1.5 text-[11px] font-extrabold">
                  <span>SANKALP CARD</span>
                  <span className="text-[#11402c]">2026</span>
                </div>
                <div className="mt-2 overflow-hidden rounded-lg bg-[#0b2f20] aspect-[4/4]">
                  <img
                    src={HERO_IDENTITY.lanyard.photoSrc}
                    alt="Sankalp Mane ID card portrait"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="mt-2 text-[10px] font-bold text-center">SANKALP MANE</div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-[76dvh] z-[4] pointer-events-none flex justify-center items-end">
          <img
            src="/media/hero-studio-cut.png"
            alt="Sankalp Mane portrait"
            className="h-full w-auto max-w-none object-cover object-top"
            style={{
              WebkitMaskImage:
                "linear-gradient(to bottom, rgba(0,0,0,0.92) 0%, #000 18%, #000 84%, rgba(0,0,0,0.2) 100%)",
              maskImage:
                "linear-gradient(to bottom, rgba(0,0,0,0.92) 0%, #000 18%, #000 84%, rgba(0,0,0,0.2) 100%)",
            }}
          />
        </div>
      </div>

      {/* ===================== REAL 3D METALLIC SILVER LAPTOP CANVAS ===================== */}
      <Laptop3DScene
        mode={mode}
        currentCase={currentCase}
        caseIndex={caseIndex}
        totalCases={HERO_CASES.length}
        reducedMotion={reducedMotion}
        onDiveSettled={handleDiveSettled}
        onScreenClick={nextCase}
      />

      {/* ===================== CASE MODE OVERLAY CARDS (z-9) ===================== */}
      <div
        aria-hidden={mode !== "case"}
        className={`hero-edge-fade pointer-events-none absolute inset-0 z-[9] flex flex-col items-center justify-end md:justify-between px-3 sm:px-8 pt-20 pb-6 sm:pt-24 sm:pb-8 transition-opacity duration-500 ${
          mode === "case" && diveSettled ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* Top/Middle Flanking Description & Punched Ticket (center stays open for the real 3D laptop!) */}
        <div className="relative mx-auto my-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          {/* Left Editorial Description */}
          <div className="lg:col-span-3 order-2 lg:order-1 pointer-events-auto">
            <div
              ref={caseDescRef}
              className="studio-glass rounded-2xl p-4 sm:p-5 text-white"
            >
              <div className="flex items-center justify-between font-mono text-[11px] sm:text-xs text-[#cfeee0]">
                <span>{currentCase.keyLabel}</span>
                <span className="font-bold">
                  {String(caseIndex + 1).padStart(2, "0")} /{" "}
                  {String(HERO_CASES.length).padStart(2, "0")}
                </span>
              </div>
              <p className="mt-2 sm:mt-3 font-[family-name:var(--font-inter-tight)] text-xs sm:text-base font-medium leading-snug text-white/95">
                {currentCase.description}
              </p>
              <div className="mt-2.5 sm:mt-4 flex flex-wrap gap-1.5">
                {currentCase.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[10px] text-[#cfeee0]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Center Window Over the 3D Laptop Screen: Screen Flash + Optional Live Iframe */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-center">
            <div className="relative w-full max-w-[300px] sm:max-w-[440px] lg:max-w-[540px] aspect-[16/10] md:-mt-14">
              <div
                ref={flashRef}
                aria-hidden="true"
                className="flash pointer-events-none absolute inset-0 z-30 rounded-[8px] bg-white opacity-0"
              />
              {showLiveIframe && (
                <div className="pointer-events-auto absolute inset-0 z-20 overflow-hidden rounded-[8px] border border-[#cfeee0]/50 shadow-2xl bg-white">
                  <iframe
                    src={currentCase.liveUrl}
                    title={`${currentCase.title} live preview`}
                    className="h-full w-full border-0"
                    loading="lazy"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Right: Punched Paper Ticket Card */}
          <div
            ref={ticketWrapRef}
            className="lg:col-span-3 order-3 flex flex-col items-center lg:items-end pointer-events-auto"
          >
            <PunchedPaperTicket
              title={currentCase.title}
              tilt="left"
              className="w-full max-w-[260px] sm:max-w-[280px]"
              rows={currentCase.ticketRows.map((val, idx) => ({
                label: `0${idx + 1}`,
                value: val,
              }))}
            />
          </div>
        </div>

        {/* Bottom Interactive Controls Bar (Live Frame + Visit Live + Prev / Explore / Next) */}
        <div className="pointer-events-auto flex flex-col items-center gap-3">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowLiveIframe((prev) => !prev)}
              className="studio-glass inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-mono text-[#cfeee0] hover:border-[#cfeee0]"
            >
              <MonitorPlay className="h-3.5 w-3.5" />
              {showLiveIframe ? "Show 3D Screen" : "Interactive Live Frame"}
            </button>

            <a
              href={currentCase.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-tag inline-flex items-center gap-1.5 rounded-sm px-4 py-2 text-xs font-bold"
            >
              <span>Visit Live</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={prevCase}
              aria-label="previous case"
              className="hero-case-btn inline-flex items-center justify-center"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5" />
                <path d="m12 19-7-7 7-7" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("cricket")}
              className="hero-tag inline-flex items-center gap-2 rounded-sm px-4 py-2 text-xs font-bold uppercase tracking-[0.14em]"
            >
              <span>Explore My Story</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={nextCase}
              aria-label="next case"
              className="hero-case-btn inline-flex items-center justify-center"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* ===================== VIEWPORT-PINNED HERO UI TAGS ===================== */}
      <div className="pointer-events-none absolute inset-0 z-[10] box-border flex flex-col justify-between px-4 py-4 sm:px-7 sm:py-6">
        <div className="flex items-start justify-between gap-2">
          <div className="pointer-events-auto flex flex-wrap items-center gap-2 sm:gap-3">
            <button
              ref={(el) => {
                navTagsRef.current[0] = el;
              }}
              type="button"
              onClick={() => {
                if (mode === "case") toHero();
                else scrollToSection("hero");
              }}
              className={`hero-tag rounded-sm px-3.5 py-1.5 text-xs sm:text-sm ${
                entered ? "opacity-100" : "opacity-0"
              }`}
            >
              {HERO_IDENTITY.navTags.topLeft1}
            </button>
            <button
              ref={(el) => {
                navTagsRef.current[1] = el;
              }}
              type="button"
              onClick={() => toCase(0)}
              className={`hero-tag rounded-sm px-3.5 py-1.5 text-xs sm:text-sm ${
                entered ? "opacity-100" : "opacity-0"
              }`}
            >
              {HERO_IDENTITY.navTags.topLeft2}
            </button>
          </div>

          <button
            type="button"
            onClick={toHero}
            className={`font-[family-name:var(--font-inter-tight)] font-black tracking-tight text-lg sm:text-2xl text-white transition-all duration-500 ${
              mode === "case"
                ? "opacity-100 pointer-events-auto translate-y-0"
                : "opacity-0 pointer-events-none -translate-y-2"
            }`}
          >
            {HERO_IDENTITY.wordmark}
          </button>

          <div className="pointer-events-auto flex flex-wrap items-center justify-end gap-2 sm:gap-3">
            <button
              ref={(el) => {
                navTagsRef.current[2] = el;
              }}
              type="button"
              onClick={() => scrollToSection("cricket")}
              className={`hero-tag rounded-sm px-3.5 py-1.5 text-xs sm:text-sm ${
                entered ? "opacity-100" : "opacity-0"
              }`}
            >
              {HERO_IDENTITY.navTags.topRight1}
            </button>
            <button
              ref={(el) => {
                navTagsRef.current[3] = el;
              }}
              type="button"
              onClick={() => scrollToSection("coding-profiles")}
              className={`hero-tag rounded-sm px-3.5 py-1.5 text-xs sm:text-sm ${
                entered ? "opacity-100" : "opacity-0"
              }`}
            >
              {HERO_IDENTITY.navTags.topRight2}
            </button>
          </div>
        </div>

        <div
          className={`mx-auto flex flex-col items-center gap-2 pb-2 transition-opacity duration-500 ${
            mode === "hero" && !busy ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <div className="relative h-10 w-[2px] overflow-hidden bg-white/30 rounded-full">
            <span className="hero-drip-bead absolute top-0 left-0 w-full h-3 bg-white rounded-full" />
          </div>
          <button
            type="button"
            onClick={() => toCase(0)}
            className="pointer-events-auto font-[family-name:var(--font-inter-tight)] text-[11px] font-bold tracking-[0.26em] text-white drop-shadow"
          >
            {HERO_IDENTITY.scrollHint}
          </button>
        </div>
      </div>

      {/* Seamless Emerald Bottom Blend into Cricket Chapter (#0b2f20) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 z-[6] bg-gradient-to-b from-transparent to-[#0b2f20]"
      />
    </section>
  );
}
