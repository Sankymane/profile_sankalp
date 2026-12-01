"use client";

import React, { useRef } from "react";
import { ArrowUpRight, Award, Code, X } from "lucide-react";
import OrganicMediaMask from "@/components/media/OrganicMediaMask";
import PunchedPaperTicket from "@/components/ui/PunchedPaperTicket";
import { ACADEMICS_AND_PROFILES } from "@/data/content";

export default function AcademicsSection() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openModal = () => {
    dialogRef.current?.showModal();
  };

  const closeModal = () => {
    dialogRef.current?.close();
  };

  return (
    <section
      id={ACADEMICS_AND_PROFILES.id}
      className="studio-canvas-dark relative min-h-[100dvh] w-full overflow-hidden py-20 px-4 sm:px-8 flex flex-col justify-center"
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl space-y-12">
        <div>
          <span className="hero-tag inline-block rounded-sm px-3 py-1 text-xs mb-3">
            {ACADEMICS_AND_PROFILES.chapterNumber} • {ACADEMICS_AND_PROFILES.category}
          </span>
          <h2 className="font-[family-name:var(--font-anton)] text-5xl sm:text-7xl uppercase tracking-wide text-white leading-[0.94]">
            {ACADEMICS_AND_PROFILES.headline}
          </h2>
          <p
            className="mt-2 -rotate-1 text-2xl sm:text-3xl text-[#cfeee0]"
            style={{ fontFamily: "var(--font-caveat-brush), cursive" }}
          >
            {ACADEMICS_AND_PROFILES.tagline}
          </p>
        </div>

        {/* Coding Profiles & Socials */}
        <div id="coding-profiles" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ACADEMICS_AND_PROFILES.profiles.map((profile) => {
            const isPlaceholder = profile.href.startsWith("[");
            return isPlaceholder ? (
              <div
                key={profile.name}
                className="studio-glass rounded-3xl p-5 flex flex-col justify-between border-dashed border-[#cfeee0]/30"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Code className="h-4 w-4 text-[#cfeee0]" />
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#b7d7c8]">
                      Set in data/content.ts
                    </span>
                  </div>
                  <h3 className="mt-3 font-[family-name:var(--font-anton)] text-2xl uppercase tracking-wide text-white">
                    {profile.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#cfeee0]">{profile.handle}</p>
                </div>
                <p className="mt-3 text-xs text-[#b7d7c8]">{profile.description}</p>
              </div>
            ) : (
              <a
                key={profile.name}
                href={profile.href}
                target="_blank"
                rel="noopener noreferrer"
                className="studio-glass group rounded-3xl p-5 flex flex-col justify-between transition-all hover:-translate-y-0.5 hover:border-[#cfeee0]/60"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Code className="h-4 w-4 text-[#cfeee0]" />
                    <ArrowUpRight className="h-4 w-4 text-[#b7d7c8] group-hover:text-white" />
                  </div>
                  <h3 className="mt-3 font-[family-name:var(--font-anton)] text-2xl uppercase tracking-wide text-white">
                    {profile.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#cfeee0]">{profile.handle}</p>
                </div>
                <p className="mt-3 text-xs text-[#b7d7c8]">{profile.description}</p>
              </a>
            );
          })}
        </div>

        {/* Academics Punched Paper Tickets + VAC Credential Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-5 items-start">
            {ACADEMICS_AND_PROFILES.academics.map((item, idx) => (
              <div key={item.milestone} className="space-y-3">
                <PunchedPaperTicket
                  title={item.milestone.toUpperCase()}
                  tilt={idx % 2 === 0 ? "left" : "right"}
                  rows={[
                    { label: "YEAR", value: item.year },
                    { label: "SCORE", value: item.score },
                    { label: "INSTITUTE", value: item.institution },
                  ]}
                />
                <p className="px-1 text-xs leading-relaxed text-[#b7d7c8]">{item.note}</p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4 studio-glass rounded-3xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="hero-tag inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1 text-[11px] uppercase tracking-wider">
                  <Award className="h-3.5 w-3.5" />
                  Credential
                </span>
                <span className="font-mono text-xs text-[#cfeee0]">
                  {ACADEMICS_AND_PROFILES.vacCertificate.year}
                </span>
              </div>
              <h3 className="mt-4 font-[family-name:var(--font-anton)] text-3xl uppercase tracking-wide text-white">
                {ACADEMICS_AND_PROFILES.vacCertificate.title}
              </h3>
              <p className="mt-1 text-xs font-semibold text-[#cfeee0]">
                {ACADEMICS_AND_PROFILES.vacCertificate.issuer}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#f3f7f5]/85">
                {ACADEMICS_AND_PROFILES.vacCertificate.summary}
              </p>
            </div>

            <button
              type="button"
              onClick={openModal}
              className="hero-tag mt-6 w-full rounded-sm px-5 py-2.5 text-xs uppercase tracking-[0.14em]"
            >
              Open Certificate Preview
            </button>
          </div>
        </div>

        <footer className="pt-8 border-t border-[#cfeee0]/15 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#b7d7c8]">
          <span>WHAT MAKES ME SANKALP • BUILT BY SANKALP MANE</span>
          <span>NEXT.JS • R3F 3D • GSAP + LENIS • STUDIO EMERALD EDITION</span>
        </footer>
      </div>

      {/* Native Accessible Modal Dialog for VAC Certificate Preview */}
      <dialog
        ref={dialogRef}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeModal();
        }}
        className="studio-dialog m-auto max-w-2xl w-[92vw] rounded-3xl border border-[#cfeee0]/25 bg-[#0b2f20] p-6 sm:p-8 text-[#f3f7f5] shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 mb-5">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#cfeee0]">
              Credential Slot
            </span>
            <h3 className="font-[family-name:var(--font-anton)] text-3xl uppercase tracking-wide text-white">
              {ACADEMICS_AND_PROFILES.vacCertificate.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={closeModal}
            aria-label="Close certificate preview"
            className="hero-tag inline-flex h-9 w-9 items-center justify-center rounded-sm"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <OrganicMediaMask variant="web-shard" crimsonGlow className="w-full aspect-[16/10]">
          <img
            src={ACADEMICS_AND_PROFILES.vacCertificate.previewImage}
            alt="VAC Certificate preview slot"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[#071e15]/80 flex flex-col items-center justify-center p-6 text-center">
            <Award className="h-10 w-10 text-[#cfeee0] mb-3" />
            <p className="font-[family-name:var(--font-anton)] text-2xl uppercase tracking-wide text-white">
              Certificate Preview Slot Ready
            </p>
            <p className="mt-2 max-w-md text-xs font-mono text-[#cfeee0]">
              Drop your certificate image or PDF at{" "}
              <span className="text-white underline">
                {ACADEMICS_AND_PROFILES.vacCertificate.assetSlotPath}
              </span>{" "}
              and update <code className="text-white">data/content.ts</code>.
            </p>
          </div>
        </OrganicMediaMask>
      </dialog>
    </section>
  );
}
