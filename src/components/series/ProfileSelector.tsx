"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { EASE, Tilt } from "@/components/series/fx";

export function ProfileSelector({ onEnter }: { onEnter: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter") onEnter();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onEnter]);

  return (
    <motion.div
      className="fixed inset-0 z-[110] flex flex-col items-center justify-center overflow-y-auto bg-[#090909] px-4 py-16"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, filter: "blur(8px)" }}
      transition={{ duration: 0.65, ease: EASE }}
      role="dialog"
      aria-modal="true"
      aria-label="Profile selection"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(55%_45%_at_50%_10%,rgba(118,45,67,0.22),rgba(53,19,31,0.1)_50%,transparent_75%)]"
      />

      <motion.p
        className="font-mono-tech relative mb-3 text-[11px] uppercase tracking-[0.32em] text-[#C5A47E]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        SELECT PROFILE
      </motion.p>

      <motion.h2
        className="relative mb-10 text-center font-display text-4xl font-medium tracking-tight text-[#F3EAE0] sm:text-5xl"
        initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        Now Streaming
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
      >
        <Tilt max={6} className="rounded-2xl">
          <button
            type="button"
            onClick={onEnter}
            data-cursor="play"
            className="editorial-card group flex flex-col items-center rounded-2xl p-6 text-center transition duration-500 hover:border-[#C5A47E]/60 sm:p-8"
          >
            <div className="relative h-44 w-44 overflow-hidden rounded-xl border border-[#C5A47E]/30 bg-[radial-gradient(circle_at_50%_25%,#35131F,#090909_82%)] sm:h-52 sm:w-52">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PORTFOLIO_DATA.identity.photos.closeup}
                alt={PORTFOLIO_DATA.identity.fullName}
                width={1254}
                height={1254}
                className="h-full w-full object-contain object-bottom transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <span className="mt-6 font-display text-3xl font-semibold tracking-wide text-[#F3EAE0] transition-colors group-hover:text-[#C5A47E]">
              {PORTFOLIO_DATA.identity.upperName}
            </span>
            <span className="font-mono-tech mt-1.5 text-xs uppercase tracking-[0.26em] text-[#A66A74]">
              AI DEVELOPER
            </span>

            <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#C5A47E]/40 bg-[#762D43]/40 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F3EAE0] transition group-hover:bg-[#762D43]">
              <span className="text-[#C5A47E]">▶</span>
              <span>Start Watching</span>
            </span>
          </button>
        </Tilt>
      </motion.div>

      <p className="relative mt-10 max-w-md text-center text-xs leading-relaxed text-[#96908D]">
        {PORTFOLIO_DATA.identity.location} · {PORTFOLIO_DATA.education.college} (
        {PORTFOLIO_DATA.education.period})
      </p>
    </motion.div>
  );
}
