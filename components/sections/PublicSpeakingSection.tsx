"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import OrganicMediaMask from "@/components/media/OrganicMediaMask";
import { SoundwaveDecor } from "@/components/decor/SectionDecorations";
import PunchedPaperTicket from "@/components/ui/PunchedPaperTicket";
import { SPEAKING_CONTENT } from "@/data/content";

export default function PublicSpeakingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasPlayedInitialRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [hasEndedOnce, setHasEndedOnce] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !hasPlayedInitialRef.current) {
            hasPlayedInitialRef.current = true;
            video.muted = true;
            video
              .play()
              .then(() => setIsPlaying(true))
              .catch(() => setIsPlaying(false));
          } else if (!entry.isIntersecting && !video.paused) {
            video.pause();
            setIsPlaying(false);
          }
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const handleEnded = () => {
    setIsPlaying(false);
    setHasEndedOnce(true);
  };

  const handleTogglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.ended || hasEndedOnce) {
      video.currentTime = 0;
      setHasEndedOnce(false);
    }

    if (video.paused) {
      video.muted = false;
      setAudioEnabled(true);
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          video.muted = true;
          video.play().then(() => setIsPlaying(true));
        });
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id={SPEAKING_CONTENT.id}
      ref={sectionRef}
      className="studio-canvas-deep relative min-h-[100dvh] w-full overflow-hidden py-20 px-4 sm:px-8 flex items-center"
    >
      <SoundwaveDecor className="absolute right-8 top-14 w-48 h-16 opacity-65 hidden md:block" />

      <div className="relative z-10 mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-6 relative space-y-5">
          <div className="relative">
            <OrganicMediaMask
              variant="ink-splash"
              crimsonGlow
              className="w-full aspect-[4/3] sm:aspect-[16/11]"
            >
              <video
                ref={videoRef}
                src={SPEAKING_CONTENT.videoSrc}
                muted
                playsInline
                preload="auto"
                onEnded={handleEnded}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                className="h-full w-full object-cover"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071e15]/75 via-transparent to-transparent"
              />
            </OrganicMediaMask>

            <button
              type="button"
              onClick={handleTogglePlayback}
              aria-label={
                hasEndedOnce
                  ? "Click to Replay Public Speaking video with audio"
                  : isPlaying
                  ? "Pause Public Speaking video"
                  : "Play Public Speaking video with audio"
              }
              className="group/btn absolute inset-0 z-20 flex items-end justify-between p-6 sm:p-8 text-left focus-visible:outline-2 focus-visible:outline-[#cfeee0]"
            >
              <span className="hero-tag inline-flex items-center gap-2 rounded-sm px-3.5 py-2 text-xs uppercase tracking-[0.12em]">
                {hasEndedOnce ? (
                  <>
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Click to Replay</span>
                  </>
                ) : isPlaying ? (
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

              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#cfeee0]/35 bg-[#0b2f20]/85 text-[#cfeee0] backdrop-blur-md">
                {audioEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </span>
            </button>
          </div>

          <PunchedPaperTicket
            title="PUBLIC SPEAKING"
            tilt="left"
            className="w-full sm:w-[290px]"
            rows={[
              { label: "ARENA", value: "PITCHES • WORKSHOPS • STAGE" },
              { label: "CRAFT", value: "CLARITY & AUDIENCE HOOK" },
            ]}
          />
        </div>

        <div className="lg:col-span-6">
          <div className="studio-glass rounded-3xl p-6 sm:p-10">
            <span className="hero-tag inline-block rounded-sm px-3 py-1 text-xs mb-3">
              {SPEAKING_CONTENT.chapterNumber} • {SPEAKING_CONTENT.category}
            </span>
            <h2 className="font-[family-name:var(--font-anton)] text-4xl sm:text-6xl uppercase tracking-wide text-white leading-[0.95]">
              {SPEAKING_CONTENT.headline}
            </h2>
            <p
              className="mt-2 -rotate-1 text-2xl sm:text-3xl text-[#cfeee0]"
              style={{ fontFamily: "var(--font-caveat-brush), cursive" }}
            >
              {SPEAKING_CONTENT.tagline}
            </p>

            <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-[#f3f7f5]/90">
              {SPEAKING_CONTENT.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
