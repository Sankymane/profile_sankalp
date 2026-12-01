"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";
import { ArrowUpRight, Code2, Cpu, Layers, Sparkles, Terminal } from "lucide-react";
import OrganicMediaMask from "@/components/media/OrganicMediaMask";
import { SpiderWebFilament } from "@/components/decor/SectionDecorations";
import { CHAPTER_NAV, HERO_WIDGETS, SITE_META } from "@/data/content";

const GROUP_TARGETS: { label: string; targetId: string }[] = [
  { label: "Identity", targetId: "symbiote" },
  { label: "Sports & Speed", targetId: "cricket" },
  { label: "Mind & Stage", targetId: "speaking" },
  { label: "Projects", targetId: "projects" },
  { label: "Academics", targetId: "academics" },
];

export default function HeroDashboard() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const rimGlowRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-stagger", {
          y: 16,
          opacity: 0,
          duration: 0.45,
          stagger: 0.03,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });

        const wrap = portraitWrapRef.current;
        const glow = rimGlowRef.current;
        const section = sectionRef.current;
        if (!wrap || !section) return;

        const rotX = gsap.quickTo(wrap, "rotationX", { duration: 0.45, ease: "power2.out" });
        const rotY = gsap.quickTo(wrap, "rotationY", { duration: 0.45, ease: "power2.out" });
        const moveX = gsap.quickTo(wrap, "x", { duration: 0.45, ease: "power2.out" });
        const moveY = gsap.quickTo(wrap, "y", { duration: 0.45, ease: "power2.out" });
        const glowX = glow ? gsap.quickTo(glow, "x", { duration: 0.6, ease: "power2.out" }) : null;
        const glowY = glow ? gsap.quickTo(glow, "y", { duration: 0.6, ease: "power2.out" }) : null;

        const onPointerMove = (e: PointerEvent) => {
          if (e.pointerType === "touch") return;
          const rect = section.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;

          rotY(nx * 14);
          rotX(-ny * 12);
          moveX(nx * 18);
          moveY(ny * 14);
          if (glowX && glowY) {
            glowX(-nx * 24);
            glowY(-ny * 20);
          }
        };

        const onPointerLeave = () => {
          rotX(0);
          rotY(0);
          moveX(0);
          moveY(0);
          if (glowX && glowY) {
            glowX(0);
            glowY(0);
          }
        };

        section.addEventListener("pointermove", onPointerMove);
        section.addEventListener("pointerleave", onPointerLeave);

        return () => {
          section.removeEventListener("pointermove", onPointerMove);
          section.removeEventListener("pointerleave", onPointerLeave);
        };
      });
    },
    { scope: sectionRef }
  );

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { duration: 1.1 });
    else el.scrollIntoView({ behavior: "auto" });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100dvh] w-full overflow-hidden symbiote-grid-bg pt-24 pb-12 px-4 sm:px-8 flex flex-col justify-between"
    >
      {/* Decorative spider-web filaments */}
      <SpiderWebFilament className="absolute -top-6 -left-6 w-64 h-64 text-[#D4D8E1] opacity-60" />
      <SpiderWebFilament className="absolute -bottom-8 -right-8 w-72 h-72 rotate-180 text-[#D90429] opacity-40" />

      {/* Top HUD Bar */}
      <div className="relative z-10 mx-auto w-full max-w-7xl flex flex-wrap items-center justify-between gap-3">
        <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-[#D90429]/40 bg-[#D90429]/10 px-4 py-1.5 text-xs font-mono tracking-[0.18em] text-[#F4F5F7]">
          <Sparkles className="h-3.5 w-3.5 text-[#D90429]" />
          <span>{HERO_WIDGETS.statusBadge}</span>
        </div>

        <div className="hero-stagger flex flex-wrap items-center gap-2 lg:hidden">
          {GROUP_TARGETS.map((pill) => (
            <button
              key={pill.label}
              type="button"
              onClick={() => jumpTo(pill.targetId)}
              className="rounded-full border border-white/12 bg-[#101014]/85 px-3.5 py-1.5 text-xs font-medium text-[#D4D8E1] transition-all hover:border-[#D90429]/70 hover:bg-[#D90429]/15 hover:text-white"
            >
              {pill.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Bento / HUD Centerpiece Grid */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-center py-6">
        {/* Left HUD Column */}
        <div className="lg:col-span-4 flex flex-col gap-5 order-2 lg:order-1">
          <div className="hero-stagger">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#D90429] mb-2">
              Interactive Portfolio • 2026
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl xl:text-6xl font-extrabold tracking-tight leading-[0.98] text-white">
              What Makes Me{" "}
              <span className="bg-gradient-to-r from-[#D90429] via-[#ff3b5c] to-[#D4D8E1] bg-clip-text text-transparent">
                Sankalp
              </span>
            </h1>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#9CA3AF] max-w-md">
              {SITE_META.tagline}
            </p>
          </div>

          {/* Quick Telemetry Stat Cards */}
          <div className="hero-stagger grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
            {HERO_WIDGETS.quickStats.map((stat, idx) => (
              <div
                key={stat.label}
                className="hud-panel rounded-2xl px-4 py-3 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#D90429]/15 text-[#D90429]">
                    {idx === 0 && <Terminal className="h-4 w-4" />}
                    {idx === 1 && <Layers className="h-4 w-4" />}
                    {idx === 2 && <Cpu className="h-4 w-4" />}
                  </span>
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#9CA3AF]">
                      {stat.label}
                    </div>
                    <div className="text-sm font-semibold text-[#F4F5F7]">{stat.value}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Center Cutout Photo with 3D Parallax & Symbiote Crimson Rim Glow */}
        <div className="lg:col-span-4 order-1 lg:order-2 flex items-center justify-center [perspective:1100px]">
          <div className="relative w-full max-w-[340px] sm:max-w-[390px] aspect-[3/4] flex items-center justify-center">
            {/* Ambient Crimson + Obsidian Rim Glow */}
            <div
              ref={rimGlowRef}
              aria-hidden="true"
              className="absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(217,4,41,0.52)_0%,rgba(217,4,41,0.16)_42%,rgba(8,8,10,0)_74%)] blur-2xl will-change-transform"
            />
            <div
              ref={portraitWrapRef}
              className="relative w-full h-full will-change-transform [transform-style:preserve-3d]"
            >
              <OrganicMediaMask
                variant="symbiote-1"
                crimsonGlow
                className="h-full w-full"
                innerClassName="bg-gradient-to-b from-[#16161c]/80 via-[#0d0d11]/90 to-[#08080A]"
              >
                <img
                  src={SITE_META.heroCutout}
                  alt="Sankalp Mane portrait cutout"
                  className="h-full w-full object-cover object-top scale-[1.03]"
                />
              </OrganicMediaMask>
            </div>
          </div>
        </div>

        {/* Right HUD Column: Live Status & Quick Jump Cards */}
        <div className="lg:col-span-4 order-3 flex flex-col gap-3.5">
          <div className="hero-stagger flex items-center justify-between px-1">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#D4D8E1]">
              Live Signals & Links
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#D90429]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D90429] animate-pulse" />
              ONLINE
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {HERO_WIDGETS.highlights.map((badge) => (
              <button
                key={badge.label}
                type="button"
                onClick={() => jumpTo(badge.href.replace("#", ""))}
                className={`hero-stagger hud-panel group text-left rounded-2xl p-4 transition-all hover:-translate-y-0.5 ${
                  badge.accent === "crimson"
                    ? "hover:border-[#D90429]/60 crimson-rim"
                    : "hover:border-[#D4D8E1]/40"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Code2
                      className={`h-4 w-4 ${
                        badge.accent === "crimson" ? "text-[#D90429]" : "text-[#D4D8E1]"
                      }`}
                    />
                    <span className="font-[family-name:var(--font-display)] text-base font-bold text-white">
                      {badge.label}
                    </span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#9CA3AF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </div>
                <p className="mt-1 text-xs text-[#9CA3AF]">{badge.detail}</p>
              </button>
            ))}
          </div>

          {/* Chapter Index Pills */}
          <div className="hero-stagger hud-panel rounded-2xl p-3.5">
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#9CA3AF] mb-2">
              All Chapters
            </div>
            <div className="flex flex-wrap gap-1.5">
              {CHAPTER_NAV.filter((c) => c.id !== "hero").map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => jumpTo(ch.id)}
                  className="rounded-lg bg-white/[0.04] border border-white/[0.07] px-2.5 py-1 text-[11px] font-medium text-[#D4D8E1] transition-colors hover:border-[#D90429]/60 hover:bg-[#D90429]/15 hover:text-white"
                >
                  {ch.shortLabel}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Hint */}
      <div className="relative z-10 mx-auto w-full max-w-7xl flex items-center justify-between text-xs font-mono text-[#9CA3AF]">
        <span>SCROLL TO ENTER CHAPTERS</span>
        <span className="text-[#D4D8E1]">00 / 11</span>
      </div>
    </section>
  );
}

