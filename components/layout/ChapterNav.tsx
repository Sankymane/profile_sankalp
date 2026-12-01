"use client";

import React, { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import { Menu, X } from "lucide-react";

const NAV_CHAPTERS = [
  { id: "hero", label: "Identity" },
  { id: "cricket", label: "Sports & Speed" },
  { id: "speaking", label: "Mind & Stage" },
  { id: "projects", label: "Projects" },
  { id: "academics", label: "Academics" },
];

export default function ChapterNav() {
  const lenis = useLenis();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      const cricket = document.getElementById("cricket");
      if (cricket) {
        setPastHero(cricket.getBoundingClientRect().top <= window.innerHeight * 0.45);
      } else {
        setPastHero(window.scrollY > window.innerHeight * 0.65);
      }
    };
    checkScroll();
    window.addEventListener("scroll", checkScroll, { passive: true });
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  const jumpTo = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (!target) return;
    if (lenis) {
      lenis.scrollTo(target, { duration: 1.15 });
    } else {
      target.scrollIntoView({ behavior: "auto" });
    }
  };

  return (
    <header
      className={`fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none transition-all duration-300 ${
        pastHero ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-3"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => jumpTo("hero")}
          className={`${
            pastHero ? "pointer-events-auto" : "pointer-events-none"
          } hero-tag inline-flex items-center gap-2 rounded-sm px-3.5 py-1.5 text-xs tracking-[0.14em] uppercase`}
        >
          <span className="h-2 w-2 rounded-full bg-[#11402c]" />
          <span>SANKALP</span>
        </button>

        <nav
          aria-label="Primary chapters"
          className={`${
            pastHero ? "pointer-events-auto" : "pointer-events-none"
          } hidden md:flex items-center gap-1.5 studio-glass rounded-full px-2 py-1.5`}
        >
          {NAV_CHAPTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => jumpTo(item.id)}
              className="rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#f3f7f5] transition-colors hover:bg-[#cfeee0] hover:text-[#0d0f0e] focus-visible:outline-2 focus-visible:outline-[#cfeee0]"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-label="Toggle chapter menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`${
            pastHero ? "pointer-events-auto" : "pointer-events-none"
          } md:hidden hero-tag inline-flex h-10 w-10 items-center justify-center rounded-sm`}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen && pastHero && (
        <div className="pointer-events-auto mt-2 mx-auto max-w-sm md:hidden studio-glass rounded-2xl p-3 flex flex-col gap-1">
          {NAV_CHAPTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => jumpTo(item.id)}
              className="w-full text-left rounded-xl px-4 py-2.5 text-sm font-semibold text-[#f3f7f5] hover:bg-[#cfeee0] hover:text-[#0d0f0e]"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
