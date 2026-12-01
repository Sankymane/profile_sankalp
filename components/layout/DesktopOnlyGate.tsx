"use client";

import React, { useEffect, useState } from "react";
import { Check, Copy, Laptop } from "lucide-react";
import OrganicMediaMask from "@/components/media/OrganicMediaMask";

function MobileDeveloperRequest() {
  const [copied, setCopied] = useState(false);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <section
      id="mobile-developer-request"
      className="relative min-h-[100dvh] w-full flex flex-col items-center justify-center px-5 py-8 overflow-hidden select-none"
      style={{
        background: "linear-gradient(180deg, #0b2f20 0%, #0e3d29 55%, #071e15 100%)",
      }}
    >
      {/* Subtle background SANKALP watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-4 inset-x-0 text-center font-[family-name:var(--font-inter-tight)] font-black tracking-tight text-white/10"
        style={{ fontSize: "clamp(54px, 18vw, 96px)", lineHeight: 0.9 }}
      >
        SANKALP
      </div>

      {/* Main White Studio Card matching SANKALP.OS aesthetic */}
      <div
        className="relative z-10 w-full rounded-3xl border border-black/10 p-6 shadow-2xl text-center"
        style={{
          maxWidth: 380,
          backgroundColor: "#ffffff",
          color: "#0d0f0e",
          boxShadow: "0 26px 60px rgba(0, 0, 0, 0.45)",
        }}
      >
        {/* Top Developer Request Pill */}
        <div className="flex justify-center mb-4">
          <span
            className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em]"
            style={{ backgroundColor: "#0b2f20", color: "#cfeee0" }}
          >
            <Laptop size={14} />
            <span>Developer Request</span>
          </span>
        </div>

        {/* Sankalp Element 2 Photo inside organic symbiote mask */}
        <div className="flex justify-center my-3">
          <OrganicMediaMask
            variant="symbiote-1"
            className="mx-auto"
            style={{ width: "min(230px, 64vw)", aspectRatio: "1 / 1" }}
          >
            <img
              src="/media/sankalp-neon.jpg"
              alt="Sankalp Mane — Developer Request portrait"
              className="h-full w-full object-cover object-top"
            />
          </OrganicMediaMask>
        </div>

        <p
          className="mt-3 -rotate-1 text-2xl"
          style={{
            fontFamily: "var(--font-caveat-brush), cursive",
            color: "#14503a",
          }}
        >
          Developer Request
        </p>

        <h1
          className="mt-1 font-[family-name:var(--font-anton)] uppercase tracking-wide"
          style={{ fontSize: "clamp(26px, 7.5vw, 34px)", lineHeight: 1.05, color: "#0d0f0e" }}
        >
          Please Visit On Desktop
        </h1>

        <p
          className="mt-3 text-sm leading-relaxed"
          style={{ color: "rgba(13, 15, 14, 0.78)" }}
        >
          Hey! you&apos;re viewing Sanky&apos;s portfolio! This experience is designed for desktop screens, where you can explore my world, discover what
          I build, and get to know me better. Switch to a desktop or laptop for the complete experience!
        </p>

        <button
          type="button"
          onClick={handleCopyUrl}
          className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-mono font-bold uppercase tracking-wider transition-transform active:scale-[0.98]"
          style={{ backgroundColor: "#0b2f20", color: "#ffffff" }}
        >
          {copied ? <Check size={15} /> : <Copy size={15} />}
          <span>{copied ? "Link Copied — Open on Desktop" : "Copy Website Link"}</span>
        </button>
      </div>
    </section>
  );
}

export default function DesktopOnlyGate({ children }: { children: React.ReactNode }) {
  const [viewportMode, setViewportMode] = useState<"pending" | "mobile" | "desktop">("pending");

  useEffect(() => {
    const mq = window.matchMedia(
      "(max-width: 767px), ((pointer: coarse) and (max-width: 950px) and (max-height: 550px))"
    );
    const sync = () => setViewportMode(mq.matches ? "mobile" : "desktop");
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  if (viewportMode === "pending") {
    return (
      <>
        <div className="md:hidden">
          <MobileDeveloperRequest />
        </div>
        <div
          className="hidden md:block min-h-[100dvh] w-full"
          style={{ backgroundColor: "#0b2f20" }}
        />
      </>
    );
  }

  if (viewportMode === "mobile") {
    return <MobileDeveloperRequest />;
  }

  return <>{children}</>;
}
