"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Award,
  Clapperboard,
  Code,
  Coins,
  CreditCard,
  Gamepad2,
  Globe,
  GraduationCap,
  LineChart,
  Lock,
  MonitorPlay,
  Music,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import OrganicMediaMask from "@/components/media/OrganicMediaMask";
import PunchedPaperTicket from "@/components/ui/PunchedPaperTicket";
import {
  ACADEMICS_AND_PROFILES,
  BIKES_CONTENT,
  CARS_CONTENT,
  CHESS_CONTENT,
  CRICKET_CONTENT,
  CULTURE_CONTENT,
  FINANCE_CONTENT,
  PHYSICS_MATHS_CONTENT,
  PROJECTS_CONTENT,
  SPEAKING_CONTENT,
  SYMBIOTE_CONTENT,
} from "@/data/content";
import { HERO_CASES } from "@/data/heroCases";

gsap.registerPlugin(ScrollTrigger);

const LAPTOP_TABS = [
  { id: "os-projects", label: "Projects" },
  { id: "os-cricket", label: "Cricket" },
  { id: "os-bikes", label: "Bikes" },
  { id: "os-cars", label: "Cars" },
  { id: "os-speaking", label: "Speaking" },
  { id: "os-mind", label: "Mind & Finance" },
  { id: "os-culture", label: "Culture" },
  { id: "os-academics", label: "Academics" },
];

const CULTURE_ICONS = {
  movies: Clapperboard,
  games: Gamepad2,
  songs: Music,
  anime: Sparkles,
} as const;

const CHESS_SQUARES = Array.from({ length: 16 }, (_, idx) => {
  const row = Math.floor(idx / 4);
  const col = idx % 4;
  return {
    id: idx,
    dark: (row + col) % 2 === 1,
    coord: `${String.fromCharCode(65 + col)}${4 - row}`,
    highlight: idx === 5 || idx === 10,
  };
});

interface LaptopWebsiteOSProps {
  scrollContainerRef: React.RefObject<HTMLDivElement | null>;
  targetJumpId: string | null;
  onJumpHandled: () => void;
  onExitToHero: () => void;
  isLaptopActive: boolean;
}

export default function LaptopWebsiteOS({
  scrollContainerRef,
  targetJumpId,
  onJumpHandled,
  onExitToHero,
  isLaptopActive,
}: LaptopWebsiteOSProps) {
  // Interactive Project Live Frame State
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [showLiveIframe, setShowLiveIframe] = useState(false);

  // Cricket Choreography Refs & State
  const cricketSecRef = useRef<HTMLElement>(null);
  const cricketVideoRef = useRef<HTMLVideoElement>(null);
  const cricketTextRef = useRef<HTMLDivElement>(null);
  const cricketTriggeredRef = useRef(false);
  const [cricketEnded, setCricketEnded] = useState(false);
  const [cricketRevealed, setCricketRevealed] = useState(false);

  // Bikes Choreography Refs & State
  const bikesSecRef = useRef<HTMLElement>(null);
  const bikesStageRef = useRef<HTMLDivElement>(null);
  const bikesRunnerRef = useRef<HTMLDivElement>(null);
  const bikesRevealRef = useRef<HTMLDivElement>(null);

  // Public Speaking Choreography Refs & State
  const speakingSecRef = useRef<HTMLElement>(null);
  const speakingVideoRef = useRef<HTMLVideoElement>(null);
  const speakingInitRef = useRef(false);
  const [speakingPlaying, setSpeakingPlaying] = useState(false);
  const [speakingEndedOnce, setSpeakingEndedOnce] = useState(false);
  const [speakingAudio, setSpeakingAudio] = useState(false);

  // VAC Modal
  const dialogRef = useRef<HTMLDialogElement>(null);

  const currentCase = HERO_CASES[activeCaseIdx];

  // Jump inside the laptop's scrollable website when triggered by outer hero tags or inner nav
  const scrollInternalTo = (id: string) => {
    const container = scrollContainerRef.current;
    const target = document.getElementById(id);
    if (!container || !target) return;
    const containerRect = container.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const nextTop = container.scrollTop + (targetRect.top - containerRect.top) - 12;
    container.scrollTo({ top: Math.max(0, nextTop), behavior: "smooth" });
  };

  useEffect(() => {
    if (!targetJumpId || !isLaptopActive) return;
    const timer = window.setTimeout(() => {
      scrollInternalTo(targetJumpId);
      onJumpHandled();
    }, 80);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetJumpId, isLaptopActive]);

  // Cricket: IntersectionObserver scoped to the laptop's internal scroll container
  useEffect(() => {
    const root = scrollContainerRef.current;
    const sec = cricketSecRef.current;
    const video = cricketVideoRef.current;
    if (!root || !sec || !video || !isLaptopActive) return;

    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !cricketEnded) {
            video.play().catch(() => {});
          } else if (!entry.isIntersecting && !video.paused && !cricketEnded) {
            video.pause();
          }
        }
      },
      { root, threshold: 0.35 }
    );
    obs.observe(sec);
    return () => obs.disconnect();
  }, [cricketEnded, isLaptopActive, scrollContainerRef]);

  // Cricket 1.5s slide-in animation
  useGSAP(
    () => {
      if (!cricketRevealed || !cricketTextRef.current) return;
      gsap.fromTo(
        cricketTextRef.current,
        { x: "100%", opacity: 0 },
        { x: "0%", opacity: 1, duration: 0.85, ease: "power3.out", clearProps: "transform" }
      );
    },
    { scope: cricketSecRef, dependencies: [cricketRevealed] }
  );

  // Bikes: synchronized left-to-right glide + wake clip-path tied to internal laptop scroll
  useEffect(() => {
    const scroller = scrollContainerRef.current;
    const sec = bikesSecRef.current;
    const stage = bikesStageRef.current;
    const runner = bikesRunnerRef.current;
    const reveal = bikesRevealRef.current;
    if (!scroller || !sec || !stage || !runner || !reveal) return;

    const updateBikes = () => {
      const scrollerRect = scroller.getBoundingClientRect();
      const secRect = sec.getBoundingClientRect();
      // Progress 0 when section top enters bottom 85% of laptop screen -> 1 when top hits 15%
      const startTop = scrollerRect.top + scrollerRect.height * 0.85;
      const endTop = scrollerRect.top + scrollerRect.height * 0.15;
      const raw = (startTop - secRect.top) / Math.max(startTop - endTop, 1);
      const p = Math.max(0, Math.min(1, raw));

      const maxX = Math.max(stage.clientWidth - runner.offsetWidth, 0);
      runner.style.transform = `translate3d(${p * maxX}px, 0, 0)`;
      const rightInset = Math.max(0, (1 - p) * 100);
      reveal.style.clipPath = `inset(0 ${rightInset}% 0 0)`;
    };

    updateBikes();
    scroller.addEventListener("scroll", updateBikes, { passive: true });
    window.addEventListener("resize", updateBikes);
    return () => {
      scroller.removeEventListener("scroll", updateBikes);
      window.removeEventListener("resize", updateBikes);
    };
  }, [isLaptopActive, scrollContainerRef]);

  // Public Speaking: Play once on view inside laptop, then pause with Click to Replay + audio
  useEffect(() => {
    const root = scrollContainerRef.current;
    const sec = speakingSecRef.current;
    const video = speakingVideoRef.current;
    if (!root || !sec || !video || !isLaptopActive) return;

    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !speakingInitRef.current) {
            speakingInitRef.current = true;
            video.muted = true;
            video
              .play()
              .then(() => setSpeakingPlaying(true))
              .catch(() => setSpeakingPlaying(false));
          } else if (!entry.isIntersecting && !video.paused) {
            video.pause();
            setSpeakingPlaying(false);
          }
        }
      },
      { root, threshold: 0.4 }
    );
    obs.observe(sec);
    return () => obs.disconnect();
  }, [isLaptopActive, scrollContainerRef]);

  const toggleSpeaking = () => {
    const video = speakingVideoRef.current;
    if (!video) return;
    if (video.ended || speakingEndedOnce) {
      video.currentTime = 0;
      setSpeakingEndedOnce(false);
    }
    if (video.paused) {
      video.muted = false;
      setSpeakingAudio(true);
      video
        .play()
        .then(() => setSpeakingPlaying(true))
        .catch(() => {
          video.muted = true;
          video.play().then(() => setSpeakingPlaying(true));
        });
    } else {
      video.pause();
      setSpeakingPlaying(false);
    }
  };

  return (
    <div
      className="relative h-full w-full flex flex-col overflow-hidden bg-[#ffffff] text-[#0d0f0e]"
      style={{
        boxShadow: "inset 0 0 24px rgba(11, 47, 32, 0.14)",
      }}
    >
      {/* Glass Bezel Specular Sheen (makes the website look physically inside the MacBook glass) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-40"
        style={{
          background:
            "linear-gradient(126deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.04) 24%, transparent 48%)",
        }}
      />

      {/* macOS / Browser Top Bar */}
      <div
        className="shrink-0 border-b border-black/10 px-3 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-2 z-20"
        style={{ backgroundColor: "#f3f5f4" }}
      >
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onExitToHero}
              aria-label="Zoom back out to Sankalp Hero"
              title="Back to Hero"
              className="rounded-full hover:brightness-90"
              style={{ width: 10, height: 10, backgroundColor: "#ff5f57", display: "inline-block" }}
            />
            <span
              className="rounded-full"
              style={{ width: 10, height: 10, backgroundColor: "#febc2e", display: "inline-block" }}
            />
            <span
              className="rounded-full"
              style={{ width: 10, height: 10, backgroundColor: "#28c840", display: "inline-block" }}
            />
          </div>

          <div
            className="flex items-center gap-1.5 rounded-md bg-white border border-black/10 px-2.5 py-0.5 text-[10px] font-mono shadow-xs"
            style={{ color: "rgba(13, 15, 14, 0.78)" }}
          >
            <Lock className="h-2.5 w-2.5 text-[#11402c]" />
            <span>sankalpmane.dev/world</span>
          </div>
        </div>

        {/* Sticky Internal Website Navigation */}
        <nav aria-label="Inside laptop navigation" className="flex flex-wrap items-center gap-1">
          {LAPTOP_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => scrollInternalTo(tab.id)}
              className="rounded-md px-2 py-1 text-[10px] sm:text-[11px] font-semibold text-[#0d0f0e]/80 transition-colors hover:bg-[#cfeee0] hover:text-[#0b2f20]"
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Scrollable White Website Body Inside the MacBook Screen */}
      <div
        ref={scrollContainerRef}
        data-laptop-scroller="true"
        className="flex-1 overflow-y-auto overflow-x-hidden bg-[#ffffff] text-[#0d0f0e]"
        style={{ overscrollBehavior: "contain" }}
      >
        {/* 1. FEATURED PROJECTS & QUEST IT SHOWCASE (Top of Laptop Website) */}
        <section
          id="os-projects"
          className="px-4 sm:px-6 py-4 sm:py-5 bg-gradient-to-b from-[#ffffff] to-[#f4f7f5] border-b border-[#0d0f0e]/10"
        >
          <div className="flex flex-wrap items-end justify-between gap-2.5 mb-3.5">
            <div>
              <span className="inline-block rounded-sm bg-[#0b2f20] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#cfeee0]">
                SANKALP.OS • LIVE WORKSPACE
              </span>
              <h2 className="mt-1.5 font-[family-name:var(--font-anton)] text-2xl sm:text-4xl uppercase tracking-wide text-[#0d0f0e] leading-none">
                WHAT MAKES ME SANKALP
              </h2>
              <p
                className="mt-0.5 -rotate-1 text-lg sm:text-xl text-[#14503a]"
                style={{ fontFamily: "var(--font-caveat-brush), cursive" }}
              >
                Projects, Sports, Speed, Mind &amp; Code — all inside here.
              </p>
            </div>

            <button
              type="button"
              onClick={onExitToHero}
              className="rounded-full border border-[#0d0f0e]/15 bg-white px-3 py-1 text-[10px] font-mono text-[#0d0f0e]/75 hover:bg-[#cfeee0]"
            >
              ↑ Zoom Out to Portrait
            </button>
          </div>

          {/* Interactive Project Spotlight */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <div className="lg:col-span-8 rounded-2xl border border-[#0d0f0e]/12 bg-white p-4 sm:p-5 shadow-sm flex flex-col justify-between">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#0d0f0e]/10">
                <div className="flex flex-wrap gap-1.5">
                  {HERO_CASES.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveCaseIdx(idx);
                        setShowLiveIframe(false);
                      }}
                      className={`rounded-md px-2.5 py-1 font-mono text-[10px] sm:text-xs font-bold transition-colors ${
                        idx === activeCaseIdx
                          ? "bg-[#0b2f20] text-[#cfeee0]"
                          : "bg-[#f2f5f3] text-[#0d0f0e] hover:bg-[#cfeee0]"
                      }`}
                    >
                      {item.title}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-[11px] font-bold text-[#14503a]">
                  0{activeCaseIdx + 1} / 0{HERO_CASES.length}
                </span>
              </div>

              {showLiveIframe ? (
                <div className="relative my-3 h-[210px] sm:h-[240px] w-full overflow-hidden rounded-xl border border-[#0d0f0e]/15">
                  <iframe
                    src={currentCase.liveUrl}
                    title={`${currentCase.title} live preview`}
                    className="h-full w-full border-0 bg-white"
                    loading="lazy"
                  />
                </div>
              ) : (
                <div className="my-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#14503a]">
                    {currentCase.accentLabel}
                  </span>
                  <h3 className="mt-1 font-[family-name:var(--font-anton)] text-2xl sm:text-4xl tracking-wide text-[#0d0f0e]">
                    {currentCase.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#0d0f0e]/80">
                    {currentCase.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {currentCase.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-[#cfeee0]/55 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#0b2f20]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#0d0f0e]/10">
                <button
                  type="button"
                  onClick={() => setShowLiveIframe((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#f2f5f3] px-3 py-1 text-[11px] font-mono font-semibold text-[#0d0f0e] hover:bg-[#cfeee0]"
                >
                  <MonitorPlay className="h-3.5 w-3.5" />
                  {showLiveIframe ? "Summary View" : "Live Preview"}
                </button>

                <a
                  href={currentCase.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-md bg-[#0b2f20] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#14503a]"
                >
                  <span>Visit Live</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Right: Punched Paper Ticket + Quest IT Links */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-3">
              <PunchedPaperTicket
                title={currentCase.title}
                tilt="none"
                className="border border-[#0d0f0e]/15"
                rows={currentCase.ticketRows.map((val, idx) => ({
                  label: `0${idx + 1}`,
                  value: val,
                }))}
              />

              <div className="rounded-2xl border border-[#0d0f0e]/12 bg-white p-3.5 space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#14503a]">
                  <span className="inline-flex items-center gap-1 font-bold">
                    <Globe className="h-3 w-3" /> Quest IT VESIT
                  </span>
                  <span>2 Live Ships</span>
                </div>
                {PROJECTS_CONTENT.questIt.map((q) => (
                  <a
                    key={q.title}
                    href={q.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-lg bg-[#f4f7f5] px-3 py-2 hover:bg-[#cfeee0]/60 transition-colors"
                  >
                    <div className="flex items-center justify-between text-xs font-bold text-[#0d0f0e]">
                      <span>{q.title}</span>
                      <ArrowUpRight className="h-3 w-3 shrink-0" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Featured 3 Project Cards Row */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {PROJECTS_CONTENT.featured.map((p) => (
              <a
                key={p.title}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden rounded-2xl border border-[#0d0f0e]/12 bg-white p-4 hover:border-[#14503a] transition-all"
              >
                <div
                  className="pointer-events-none"
                  style={{ position: "absolute", right: -8, bottom: -8, opacity: 0.08 }}
                >
                  {p.theme === "sih" && <Award size={56} className="text-[#0b2f20]" />}
                  {p.theme === "credit" && <CreditCard size={56} className="text-[#0b2f20]" />}
                  {p.theme === "loan" && <LineChart size={56} className="text-[#0b2f20]" />}
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono text-[#14503a] font-bold">
                  <span>{p.badge}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
                <h4 className="mt-1.5 font-[family-name:var(--font-anton)] text-lg uppercase text-[#0d0f0e]">
                  {p.title}
                </h4>
                <p className="mt-1 text-[11px] leading-relaxed text-[#0d0f0e]/75">{p.description}</p>
              </a>
            ))}
          </div>
        </section>

        {/* 2. CRICKET CHAPTER (Inside Laptop — 1.5s Slide + End Swap Preserved) */}
        <section
          id="os-cricket"
          ref={cricketSecRef}
          className="px-4 sm:px-7 py-7 bg-[#ffffff] border-b border-[#0d0f0e]/10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-6 space-y-3">
              <OrganicMediaMask
                variant="symbiote-2"
                className="w-full"
                style={{ width: "100%", aspectRatio: "16 / 10", maxHeight: 240 }}
              >
                <video
                  ref={cricketVideoRef}
                  src={CRICKET_CONTENT.videoSrc}
                  muted
                  playsInline
                  preload="metadata"
                  onTimeUpdate={() => {
                    const v = cricketVideoRef.current;
                    if (!v || cricketTriggeredRef.current) return;
                    if (v.currentTime >= 1.5) {
                      cricketTriggeredRef.current = true;
                      setCricketRevealed(true);
                    }
                  }}
                  onEnded={() => {
                    setCricketEnded(true);
                    if (!cricketTriggeredRef.current) {
                      cricketTriggeredRef.current = true;
                      setCricketRevealed(true);
                    }
                  }}
                  className={`h-full w-full object-cover transition-opacity duration-700 ${
                    cricketEnded ? "opacity-0" : "opacity-100"
                  }`}
                />
                <img
                  src={CRICKET_CONTENT.endImageSrc}
                  alt={CRICKET_CONTENT.endImageAlt}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                    cricketEnded ? "opacity-100" : "opacity-0"
                  }`}
                />
              </OrganicMediaMask>
              <div className="flex items-center justify-between text-[10px] font-mono text-[#14503a]">
                <span>CHAPTER 01 • CRICKET</span>
                <span>{cricketEnded ? "STILLS • NET SESSION" : "LIVE PLAYBACK • 1.5S CUE"}</span>
              </div>
            </div>

            <div className="lg:col-span-6 overflow-hidden">
              <div
                ref={cricketTextRef}
                style={
                  cricketRevealed ? undefined : { opacity: 0, transform: "translateX(100%)" }
                }
                className="rounded-2xl border border-[#0d0f0e]/12 bg-[#f4f7f5] p-5 will-change-transform"
              >
                <h2 className="font-[family-name:var(--font-anton)] text-3xl sm:text-4xl uppercase text-[#0d0f0e]">
                  {CRICKET_CONTENT.headline}
                </h2>
                <p
                  className="mt-1 -rotate-1 text-xl text-[#14503a]"
                  style={{ fontFamily: "var(--font-caveat-brush), cursive" }}
                >
                  {CRICKET_CONTENT.tagline}
                </p>
                <div className="mt-3 space-y-2.5 text-xs sm:text-[13px] leading-relaxed text-[#0d0f0e]/85">
                  {CRICKET_CONTENT.paragraphs.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. BIKES CHAPTER (Inside Laptop — Left-to-Right Bike Track + Wake Clip Reveal) */}
        <section
          id="os-bikes"
          ref={bikesSecRef}
          className="px-4 sm:px-7 py-7 border-b border-black/10 overflow-hidden"
          style={{ backgroundColor: "#f4f7f5" }}
        >
          <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#14503a] font-bold">
                02 • TWO WHEELS &amp; OPEN WIND
              </span>
              <h2 className="font-[family-name:var(--font-anton)] text-3xl sm:text-4xl uppercase text-[#0d0f0e]">
                {BIKES_CONTENT.headline}
              </h2>
            </div>
            <p
              className="-rotate-1 text-lg sm:text-xl text-[#14503a]"
              style={{ fontFamily: "var(--font-caveat-brush), cursive" }}
            >
              {BIKES_CONTENT.tagline}
            </p>
          </div>

          <div ref={bikesStageRef} className="relative space-y-4">
            {/* Horizontal Ride Track */}
            <div className="relative w-full overflow-hidden rounded-2xl border border-black/10 bg-white/75 p-3">
              <div
                ref={bikesRunnerRef}
                className="relative will-change-transform"
                style={{ width: "min(300px, 72%)", aspectRatio: "16 / 10" }}
              >
                <OrganicMediaMask
                  variant="liquid-blob"
                  className="h-full w-full"
                  style={{ width: "100%", height: "100%" }}
                >
                  <video
                    src={BIKES_CONTENT.videoSrc}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                  />
                </OrganicMediaMask>
              </div>
            </div>

            {/* Wake-Revealed Narrative Card */}
            <div
              ref={bikesRevealRef}
              className="relative z-10 w-full rounded-2xl border border-black/10 bg-white p-5 will-change-[clip-path]"
            >
              <div className="space-y-2.5 text-xs sm:text-[13px] leading-relaxed text-[#0d0f0e]/85">
                {BIKES_CONTENT.paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. CARS CHAPTER (Inside Laptop — Seamless Loop Video + Clean Copy) */}
        <section
          id="os-cars"
          className="px-4 sm:px-7 py-7 bg-[#ffffff] border-b border-black/10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-6">
              <OrganicMediaMask
                variant="web-shard"
                className="w-full"
                style={{ width: "100%", aspectRatio: "16 / 10", maxHeight: 240 }}
              >
                <video
                  src={CARS_CONTENT.videoSrc}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
              </OrganicMediaMask>
            </div>

            <div className="lg:col-span-6 rounded-2xl border border-[#0d0f0e]/12 bg-[#f4f7f5] p-5">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#14503a] font-bold">
                03 • ENGINEERING &amp; MOTION
              </span>
              <h2 className="mt-1 font-[family-name:var(--font-anton)] text-3xl sm:text-4xl uppercase text-[#0d0f0e]">
                {CARS_CONTENT.headline}
              </h2>
              <p
                className="mt-1 -rotate-1 text-xl text-[#14503a]"
                style={{ fontFamily: "var(--font-caveat-brush), cursive" }}
              >
                {CARS_CONTENT.tagline}
              </p>
              <div className="mt-3 space-y-2.5 text-xs sm:text-[13px] leading-relaxed text-[#0d0f0e]/85">
                {CARS_CONTENT.paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. PUBLIC SPEAKING CHAPTER (Inside Laptop — Play Once + Click to Replay with Audio) */}
        <section
          id="os-speaking"
          ref={speakingSecRef}
          className="px-4 sm:px-7 py-7 bg-[#f4f7f5] border-b border-[#0d0f0e]/10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-6 relative">
              <OrganicMediaMask variant="ink-splash" className="w-full aspect-[16/11]">
                <video
                  ref={speakingVideoRef}
                  src={SPEAKING_CONTENT.videoSrc}
                  muted
                  playsInline
                  preload="metadata"
                  onEnded={() => {
                    setSpeakingPlaying(false);
                    setSpeakingEndedOnce(true);
                  }}
                  onPlay={() => setSpeakingPlaying(true)}
                  onPause={() => setSpeakingPlaying(false)}
                  className="h-full w-full object-cover"
                />
              </OrganicMediaMask>

              <button
                type="button"
                onClick={toggleSpeaking}
                className="absolute inset-0 z-20 flex items-end justify-between p-5 text-left"
              >
                <span className="inline-flex items-center gap-1.5 rounded-sm bg-white px-3 py-1.5 text-[11px] font-mono font-bold text-[#0d0f0e] shadow-md">
                  {speakingEndedOnce ? (
                    <>
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Click to Replay</span>
                    </>
                  ) : speakingPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" />
                      <span>Click to Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" />
                      <span>Click to Play</span>
                    </>
                  )}
                </span>

                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#0b2f20] shadow">
                  {speakingAudio ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                </span>
              </button>
            </div>

            <div className="lg:col-span-6 rounded-2xl border border-[#0d0f0e]/12 bg-white p-5">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#14503a] font-bold">
                04 • MIND &amp; STAGE
              </span>
              <h2 className="mt-1 font-[family-name:var(--font-anton)] text-3xl sm:text-4xl uppercase text-[#0d0f0e]">
                {SPEAKING_CONTENT.headline}
              </h2>
              <p
                className="mt-1 -rotate-1 text-xl text-[#14503a]"
                style={{ fontFamily: "var(--font-caveat-brush), cursive" }}
              >
                {SPEAKING_CONTENT.tagline}
              </p>
              <div className="mt-3 space-y-2.5 text-xs sm:text-[13px] leading-relaxed text-[#0d0f0e]/85">
                {SPEAKING_CONTENT.paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. SYMBIOTE, CHESS, PHYSICS & MATHS, FINANCE (Inside Laptop) */}
        <section
          id="os-mind"
          className="px-4 sm:px-7 py-7 bg-[#ffffff] border-b border-[#0d0f0e]/10 space-y-6"
        >
          {/* Dark Spider-Man / Symbiote Edge */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center rounded-2xl border border-[#0d0f0e]/12 bg-[#f4f7f5] p-5">
            <div className="lg:col-span-7 space-y-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#14503a] font-bold">
                05 • DARK SPIDER-MAN &amp; DUALITY
              </span>
              <h2 className="font-[family-name:var(--font-anton)] text-3xl sm:text-4xl uppercase text-[#0d0f0e]">
                {SYMBIOTE_CONTENT.headline}
              </h2>
              <div className="space-y-2 text-xs sm:text-[13px] leading-relaxed text-[#0d0f0e]/85">
                {SYMBIOTE_CONTENT.paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5 flex justify-center">
              <OrganicMediaMask
                variant="symbiote-1"
                className="w-full"
                style={{ width: "100%", maxWidth: 240, aspectRatio: "1 / 1" }}
              >
                <img
                  src={SYMBIOTE_CONTENT.imageSrc}
                  alt={SYMBIOTE_CONTENT.imageAlt}
                  className="h-full w-full object-cover"
                />
              </OrganicMediaMask>
            </div>
          </div>

          {/* Chess + Physics & Maths Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Chess */}
            <div
              className="lg:col-span-6 rounded-2xl border border-black/10 p-5 space-y-4"
              style={{ backgroundColor: "#f4f7f5" }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#14503a] font-bold">
                    06 • CHESS
                  </span>
                  <h3 className="font-[family-name:var(--font-anton)] text-2xl sm:text-3xl uppercase text-[#0d0f0e]">
                    {CHESS_CONTENT.headline}
                  </h3>
                </div>
                <span className="font-mono text-xs font-bold text-[#0b2f20]">Nf3 → e5</span>
              </div>

              <div className="grid grid-cols-4 gap-1.5" style={{ maxWidth: 204 }}>
                {CHESS_SQUARES.map((sq) => (
                  <div
                    key={sq.id}
                    className={`aspect-square rounded-lg flex items-center justify-center font-mono text-[10px] ${
                      sq.highlight
                        ? "bg-[#0b2f20] text-[#cfeee0] font-bold"
                        : "bg-white border border-black/10 text-[#0d0f0e]/70"
                    }`}
                    style={
                      !sq.highlight && sq.dark
                        ? { backgroundColor: "#dce7e1", color: "rgba(13,15,14,0.75)" }
                        : undefined
                    }
                  >
                    {sq.highlight ? "♞" : sq.coord}
                  </div>
                ))}
              </div>

              <div className="space-y-2 text-xs leading-relaxed text-[#0d0f0e]/85">
                {CHESS_CONTENT.paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>

            {/* Physics & Maths */}
            <div
              className="lg:col-span-6 rounded-2xl border border-black/10 p-5 space-y-4"
              style={{ backgroundColor: "#f4f7f5" }}
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#14503a] font-bold">
                    07 • PHYSICS &amp; MATHS
                  </span>
                  <h3 className="font-[family-name:var(--font-anton)] text-2xl sm:text-3xl uppercase text-[#0d0f0e]">
                    {PHYSICS_MATHS_CONTENT.headline}
                  </h3>
                </div>
                <OrganicMediaMask
                  variant="symbiote-2"
                  className="shrink-0"
                  style={{ width: 92, height: 92 }}
                >
                  <img
                    src={PHYSICS_MATHS_CONTENT.imageSrc}
                    alt={PHYSICS_MATHS_CONTENT.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </OrganicMediaMask>
              </div>

              <div className="space-y-3">
                <div className="rounded-xl bg-white p-3.5 border border-[#0d0f0e]/10">
                  <div className="flex justify-between font-bold text-xs text-[#0b2f20] mb-1">
                    <span>{PHYSICS_MATHS_CONTENT.physics.title}</span>
                    <span className="font-mono">F = dp/dt</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#0d0f0e]/80">
                    {PHYSICS_MATHS_CONTENT.physics.copy}
                  </p>
                </div>
                <div className="rounded-xl bg-white p-3.5 border border-[#0d0f0e]/10">
                  <div className="flex justify-between font-bold text-xs text-[#0b2f20] mb-1">
                    <span>{PHYSICS_MATHS_CONTENT.maths.title}</span>
                    <span className="font-mono">O(n log n)</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#0d0f0e]/80">
                    {PHYSICS_MATHS_CONTENT.maths.copy}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Finance */}
          <div className="rounded-2xl border border-[#0d0f0e]/12 bg-[#f4f7f5] p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-6 space-y-2.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#14503a] font-bold">
                08 • FINANCE &amp; MARKETS
              </span>
              <h3 className="font-[family-name:var(--font-anton)] text-3xl uppercase text-[#0d0f0e]">
                {FINANCE_CONTENT.headline}
              </h3>
              {FINANCE_CONTENT.paragraphs.map((para, i) => (
                <p key={i} className="text-xs sm:text-[13px] leading-relaxed text-[#0d0f0e]/85">
                  {para}
                </p>
              ))}
            </div>
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {[
                { icon: TrendingUp, title: "Compounding", note: "Long-term asymmetric bets." },
                { icon: ShieldCheck, title: "Credit Risk", note: "Underwriting & clarity." },
                { icon: Coins, title: "Markets", note: "Incentives & liquidity." },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div key={card.title} className="rounded-xl bg-white p-3.5 border border-[#0d0f0e]/10">
                    <Icon className="h-4 w-4 text-[#0b2f20] mb-2" />
                    <div className="font-bold text-xs text-[#0d0f0e]">{card.title}</div>
                    <p className="mt-1 text-[11px] text-[#0d0f0e]/70">{card.note}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. CULTURE (Movies, Games, Songs, Anime) */}
        <section
          id="os-culture"
          className="px-4 sm:px-7 py-7 bg-[#f4f7f5] border-b border-[#0d0f0e]/10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-4 flex justify-center">
              <OrganicMediaMask variant="ink-splash" className="w-full max-w-[260px] aspect-[4/4.6]">
                <img
                  src={CULTURE_CONTENT.imageSrc}
                  alt={CULTURE_CONTENT.imageAlt}
                  className="h-full w-full object-cover"
                />
              </OrganicMediaMask>
            </div>
            <div className="lg:col-span-8 space-y-3">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#14503a] font-bold">
                  09 • CULTURE &amp; INSPIRATION
                </span>
                <h2 className="font-[family-name:var(--font-anton)] text-3xl uppercase text-[#0d0f0e]">
                  {CULTURE_CONTENT.headline}
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CULTURE_CONTENT.items.map((item) => {
                  const Icon = CULTURE_ICONS[item.key as keyof typeof CULTURE_ICONS] ?? Sparkles;
                  return (
                    <div key={item.key} className="rounded-xl bg-white p-4 border border-[#0d0f0e]/10">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="inline-flex items-center gap-1.5 font-bold text-sm text-[#0d0f0e]">
                          <Icon className="h-3.5 w-3.5 text-[#0b2f20]" />
                          {item.title}
                        </span>
                        <span className="font-mono text-[9px] uppercase text-[#14503a]">
                          {item.tag}
                        </span>
                      </div>
                      <p className="text-[11px] leading-relaxed text-[#0d0f0e]/80">{item.copy}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 8. CODING PROFILES, ACADEMICS & VAC CERTIFICATE */}
        <section id="os-academics" className="px-4 sm:px-7 py-7 bg-[#ffffff] space-y-5">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#14503a] font-bold">
              10 • PROFILES, ACADEMICS &amp; CREDENTIALS
            </span>
            <h2 className="font-[family-name:var(--font-anton)] text-3xl uppercase text-[#0d0f0e]">
              {ACADEMICS_AND_PROFILES.headline}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {ACADEMICS_AND_PROFILES.profiles.map((profile) => {
              const isPlaceholder = profile.href.startsWith("[");
              return isPlaceholder ? (
                <div
                  key={profile.name}
                  className="rounded-xl border border-dashed border-[#0d0f0e]/25 bg-[#f4f7f5] p-3.5"
                >
                  <div className="flex justify-between text-[10px] font-mono text-[#14503a]">
                    <Code className="h-3.5 w-3.5" />
                    <span>data/content.ts</span>
                  </div>
                  <div className="mt-2 font-bold text-sm text-[#0d0f0e]">{profile.name}</div>
                  <div className="font-mono text-[10px] text-[#14503a]">{profile.handle}</div>
                </div>
              ) : (
                <a
                  key={profile.name}
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-[#0d0f0e]/12 bg-[#f4f7f5] p-3.5 hover:border-[#0b2f20] transition-colors"
                >
                  <div className="flex justify-between text-[#0b2f20]">
                    <Code className="h-3.5 w-3.5" />
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                  <div className="mt-2 font-bold text-sm text-[#0d0f0e]">{profile.name}</div>
                  <div className="font-mono text-[10px] text-[#14503a]">{profile.handle}</div>
                </a>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {ACADEMICS_AND_PROFILES.academics.map((item) => (
                <div
                  key={item.milestone}
                  className="rounded-xl border border-[#0d0f0e]/12 bg-[#f4f7f5] p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between text-[#0b2f20] mb-2">
                      <GraduationCap className="h-4 w-4" />
                      <span className="font-mono text-[10px]">{item.year}</span>
                    </div>
                    <div className="font-[family-name:var(--font-anton)] text-xl text-[#0d0f0e]">
                      {item.milestone}
                    </div>
                    <div className="text-[11px] font-mono text-[#14503a] mt-0.5">{item.score}</div>
                    <div className="text-[10px] text-[#0d0f0e]/65 mt-0.5">{item.institution}</div>
                  </div>
                  <p className="mt-2 text-[11px] text-[#0d0f0e]/80">{item.note}</p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-4 rounded-xl border border-[#0b2f20]/25 bg-[#f4f7f5] p-4 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center text-[10px] font-mono text-[#0b2f20]">
                  <span className="inline-flex items-center gap-1 font-bold">
                    <Award className="h-3.5 w-3.5" /> CREDENTIAL
                  </span>
                  <span>{ACADEMICS_AND_PROFILES.vacCertificate.year}</span>
                </div>
                <div className="mt-2 font-[family-name:var(--font-anton)] text-2xl text-[#0d0f0e]">
                  {ACADEMICS_AND_PROFILES.vacCertificate.title}
                </div>
                <p className="mt-1 text-[11px] text-[#0d0f0e]/75">
                  {ACADEMICS_AND_PROFILES.vacCertificate.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.showModal()}
                className="mt-3 w-full rounded-md bg-[#0b2f20] px-3 py-2 text-[11px] font-mono font-bold text-white hover:bg-[#14503a]"
              >
                Open Certificate Preview
              </button>
            </div>
          </div>

          <footer className="pt-4 border-t border-[#0d0f0e]/10 flex flex-wrap justify-between gap-2 text-[10px] font-mono text-[#0d0f0e]/60">
            <span>WHAT MAKES ME SANKALP • SANKALP MANE</span>
            <span>SANKALP.OS • WHITE STUDIO EDITION</span>
          </footer>
        </section>
      </div>

      {/* Native Accessible VAC Certificate Modal */}
      <dialog
        ref={dialogRef}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
        className="studio-dialog m-auto max-w-xl w-[90vw] rounded-2xl border border-[#0d0f0e]/15 bg-white p-6 text-[#0d0f0e] shadow-2xl"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-[family-name:var(--font-anton)] text-2xl uppercase">
            {ACADEMICS_AND_PROFILES.vacCertificate.title}
          </h3>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close certificate preview"
            className="rounded-md border border-[#0d0f0e]/15 p-1.5 hover:bg-[#cfeee0]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <OrganicMediaMask variant="web-shard" className="w-full aspect-[16/10]">
          <img
            src={ACADEMICS_AND_PROFILES.vacCertificate.previewImage}
            alt="VAC Certificate preview slot"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0b2f20]/80 flex flex-col items-center justify-center p-5 text-center text-white">
            <Award className="h-9 w-9 text-[#cfeee0] mb-2" />
            <p className="font-[family-name:var(--font-anton)] text-xl">
              Certificate Preview Slot Ready
            </p>
            <p className="mt-1 text-xs font-mono text-[#cfeee0]">
              {ACADEMICS_AND_PROFILES.vacCertificate.assetSlotPath}
            </p>
          </div>
        </OrganicMediaMask>
      </dialog>
    </div>
  );
}
