"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TrendingUp, ShieldCheck, Coins } from "lucide-react";
import { FinanceDecor } from "@/components/decor/SectionDecorations";
import PunchedPaperTicket from "@/components/ui/PunchedPaperTicket";
import { FINANCE_CONTENT } from "@/data/content";

gsap.registerPlugin(ScrollTrigger);

export default function FinanceSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".finance-reveal", {
          y: 26,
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
      id={FINANCE_CONTENT.id}
      ref={sectionRef}
      className="studio-canvas-deep relative min-h-[100dvh] w-full overflow-hidden py-20 px-4 sm:px-8 flex items-center"
    >
      <FinanceDecor className="absolute right-8 bottom-12 w-72 h-52 text-[#cfeee0] opacity-40 hidden md:block" />

      <div className="relative z-10 mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="finance-reveal">
            <span className="hero-tag inline-block rounded-sm px-3 py-1 text-xs mb-3">
              {FINANCE_CONTENT.chapterNumber} • {FINANCE_CONTENT.category}
            </span>
            <h2 className="font-[family-name:var(--font-anton)] text-5xl sm:text-7xl uppercase tracking-wide text-white leading-[0.94]">
              {FINANCE_CONTENT.headline}
            </h2>
            <p
              className="mt-2 -rotate-1 text-2xl sm:text-3xl text-[#cfeee0]"
              style={{ fontFamily: "var(--font-caveat-brush), cursive" }}
            >
              {FINANCE_CONTENT.tagline}
            </p>
          </div>

          <div className="finance-reveal studio-glass rounded-3xl p-6 sm:p-9 space-y-4 text-sm sm:text-base leading-relaxed text-[#f3f7f5]/90">
            {FINANCE_CONTENT.paragraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 grid grid-cols-1 gap-4">
          <PunchedPaperTicket
            title="FINANCE"
            tilt="left"
            className="finance-reveal w-full"
            rows={[
              { label: "THESIS", value: "CREDIT • RISK • COMPOUNDING" },
              { label: "BUILDS", value: "CREDIT GREEN & LOANWISE" },
            ]}
          />

          {[
            {
              icon: TrendingUp,
              title: "Compounding & Horizon",
              detail: "Long-term asymmetric bets in skills, systems, and capital allocation.",
            },
            {
              icon: ShieldCheck,
              title: "Credit & Risk Modeling",
              detail: "Translating underwriting logic and borrower clarity into usable products.",
            },
            {
              icon: Coins,
              title: "Market Psychology",
              detail: "Reading incentives, liquidity cycles, and behavioral edge in real time.",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.title} className="finance-reveal studio-glass rounded-2xl p-5 flex gap-4 items-start">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#cfeee0] text-[#0d0f0e]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-[family-name:var(--font-anton)] text-xl uppercase tracking-wide text-white">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#b7d7c8]">{card.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
