"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Award, CreditCard, Globe, LineChart } from "lucide-react";
import { FinanceDecor } from "@/components/decor/SectionDecorations";
import PunchedPaperTicket from "@/components/ui/PunchedPaperTicket";
import { PROJECTS_CONTENT } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".proj-reveal", {
          y: 24,
          opacity: 0,
          duration: 0.55,
          stagger: 0.05,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id={PROJECTS_CONTENT.id}
      ref={sectionRef}
      className="studio-canvas-deep relative min-h-[100dvh] w-full overflow-hidden py-20 px-4 sm:px-8 flex flex-col justify-center"
    >
      <FinanceDecor className="absolute right-6 top-10 w-64 h-44 text-[#cfeee0] opacity-30 hidden md:block" />

      <div className="relative z-10 mx-auto w-full max-w-7xl space-y-12">
        <div className="proj-reveal">
          <span className="hero-tag inline-block rounded-sm px-3 py-1 text-xs mb-3">
            {PROJECTS_CONTENT.chapterNumber} • {PROJECTS_CONTENT.category}
          </span>
          <h2 className="font-[family-name:var(--font-anton)] text-5xl sm:text-7xl uppercase tracking-wide text-white leading-[0.94]">
            {PROJECTS_CONTENT.headline}
          </h2>
          <p
            className="mt-2 -rotate-1 text-2xl sm:text-3xl text-[#cfeee0]"
            style={{ fontFamily: "var(--font-caveat-brush), cursive" }}
          >
            {PROJECTS_CONTENT.tagline}
          </p>
        </div>

        {/* Featured Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PROJECTS_CONTENT.featured.map((project) => (
            <a
              key={project.title}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="proj-reveal studio-glass group relative overflow-hidden rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all hover:-translate-y-1 hover:border-[#cfeee0]/60"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -bottom-4 opacity-15 transition-transform duration-500 group-hover:scale-110"
              >
                {project.theme === "sih" && <Award className="h-28 w-28 text-[#cfeee0]" />}
                {project.theme === "credit" && <CreditCard className="h-28 w-28 text-[#cfeee0]" />}
                {project.theme === "loan" && <LineChart className="h-28 w-28 text-[#cfeee0]" />}
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="hero-tag rounded-sm px-2.5 py-1 text-[11px]">
                    {project.badge}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#cfeee0] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>

                <h3 className="font-[family-name:var(--font-anton)] text-2xl uppercase tracking-wide text-white">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#f3f7f5]/85">
                  {project.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-[#cfeee0]/12 border border-[#cfeee0]/20 px-2.5 py-1 font-mono text-[11px] text-[#cfeee0]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>

        {/* Dedicated Quest IT Showcase with Punched Paper Tickets */}
        <div id="quest-it" className="proj-reveal space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-[family-name:var(--font-anton)] text-3xl sm:text-4xl uppercase tracking-wide text-white flex items-center gap-3">
              <Globe className="h-6 w-6 text-[#cfeee0]" />
              <span>Quest IT Contributions</span>
            </h3>
            <span className="hero-tag rounded-sm px-3 py-1 text-xs uppercase tracking-wider">
              VESIT Technical Council
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECTS_CONTENT.questIt.map((item, idx) => (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block transition-transform hover:-translate-y-1"
              >
                <PunchedPaperTicket
                  title={idx === 0 ? "GENESIS 2.0" : "QUEST IT EVENTS"}
                  tilt={idx === 0 ? "left" : "right"}
                  rows={[
                    { label: "ROLE", value: item.role.toUpperCase() },
                    { label: "SUMMARY", value: item.title.toUpperCase() },
                    { label: "STATUS", value: "VIEW LIVE DEPLOYMENT ↗" },
                  ]}
                />
                <p className="mt-3 px-2 text-sm leading-relaxed text-[#b7d7c8] group-hover:text-white">
                  {item.description}
                </p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
