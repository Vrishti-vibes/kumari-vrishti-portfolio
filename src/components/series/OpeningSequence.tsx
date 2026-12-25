"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useReducedMotionPref } from "@/hooks/useMedia";
import { EASE, Magnetic } from "@/components/series/fx";

const TIMELINE = [
  { at: 240, beat: 1 },
  { at: 1350, beat: 2 },
  { at: 2100, beat: 3 },
  { at: 2850, beat: 4 },
  { at: 3650, beat: 5 },
  { at: 4300, beat: 6 },
];

export function OpeningSequence({ onDone }: { onDone: () => void }) {
  const reduced = useReducedMotionPref();
  const [beat, setBeat] = useState(reduced ? 6 : 0);

  useEffect(() => {
    if (reduced) {
      setBeat(6);
      return;
    }
    const timers = TIMELINE.map(({ at, beat: nextBeat }) =>
      window.setTimeout(() => setBeat(nextBeat), at)
    );
    return () => timers.forEach(clearTimeout);
  }, [reduced]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter") onDone();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onDone]);

  const portraitActive = beat >= 4;

  return (
    <motion.div
      className="fixed inset-0 z-[120] flex flex-col justify-between overflow-hidden bg-[#090909] px-4 pt-6 pb-5 sm:px-8 sm:pt-8 sm:pb-7"
      exit={{ opacity: 0, scale: 1.02, filter: "blur(8px)" }}
      transition={{ duration: 0.75, ease: EASE }}
      role="dialog"
      aria-modal="true"
      aria-label="Opening sequence"
    >
      {/* Letterbox bars (open away at beat 6) */}
      <motion.div
        className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[5vh] bg-black"
        initial={{ y: 0 }}
        animate={{ y: beat >= 6 ? "-100%" : 0 }}
        transition={{ duration: 1.0, ease: EASE }}
      />
      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[5vh] bg-black"
        initial={{ y: 0 }}
        animate={{ y: beat >= 6 ? "100%" : 0 }}
        transition={{ duration: 1.0, ease: EASE }}
      />

      {/* Deep wine & burgundy ambient studio wash */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(56% 52% at 50% 56%, rgba(118, 45, 67, 0.24), rgba(53, 19, 31, 0.12) 55%, transparent 78%)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: beat >= 2 ? [0, 0.8, 0.6, 1] : 0 }}
        transition={{ duration: 1.2 }}
      />

      {/* Top Skip control */}
      <div className="relative z-40 flex shrink-0 items-center justify-end">
        <button
          type="button"
          onClick={onDone}
          data-cursor="close"
          className="font-mono-tech rounded-full border border-[#C5A47E]/25 bg-[#090909]/80 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.26em] text-[#96908D] transition hover:border-[#C5A47E] hover:text-[#F3EAE0]"
        >
          SKIP INTRO →
        </button>
      </div>

      {/* Beat 1: Studio Label overlay */}
      <AnimatePresence>
        {beat === 1 && (
          <motion.div
            key="studio"
            className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, filter: "blur(6px)" }}
            transition={{ duration: 0.5 }}
          >
            <motion.p
              className="font-mono-tech text-center text-xs font-bold text-[#C5A47E] sm:text-sm"
              initial={{ letterSpacing: "0.2em", opacity: 0 }}
              animate={{ letterSpacing: "0.42em", opacity: 1 }}
              transition={{ duration: 1.1, ease: EASE }}
            >
              {PORTFOLIO_DATA.identity.studioLabel}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Center Stage: Vertical Flex Composition (Zero Overlap Guaranteed) */}
      <div className="relative z-10 flex min-h-0 flex-1 flex-col items-center justify-between py-2">
        {/* Slot 1: Name & Subtitle */}
        <motion.div
          layout
          transition={{ duration: 0.9, ease: EASE }}
          className={`flex shrink-0 flex-col items-center text-center ${
            portraitActive ? "pt-1" : "my-auto"
          }`}
        >
          <motion.h1
            className="mx-auto max-w-[min(92vw,1080px)] font-display font-semibold leading-[0.96] text-[#F3EAE0]"
            style={{ fontSize: "clamp(1.75rem, 5.2vw, 4.75rem)" }}
            initial={{
              opacity: 0,
              scale: 1.05,
              filter: "blur(10px)",
              letterSpacing: "0.14em",
            }}
            animate={
              beat >= 2
                ? {
                    opacity: 1,
                    scale: 1,
                    filter: "blur(0px)",
                    letterSpacing: "0.05em",
                  }
                : {}
            }
            transition={{ duration: 1.05, ease: EASE }}
          >
            {PORTFOLIO_DATA.identity.upperName}
          </motion.h1>

          <motion.p
            className="font-mono-tech mt-2 max-w-[92vw] text-[10px] font-bold text-[#C5A47E] sm:text-xs"
            initial={{ opacity: 0, letterSpacing: "0.4em" }}
            animate={
              beat >= 3
                ? {
                    opacity: 1,
                    letterSpacing: "0.26em",
                  }
                : {}
            }
            transition={{ duration: 0.9, ease: EASE }}
          >
            {PORTFOLIO_DATA.identity.seriesTag}
          </motion.p>
        </motion.div>

        {/* Slot 2: Portrait strictly below subtitle & strictly above footer role/CTA */}
        {portraitActive && (
          <motion.div
            className="relative my-2 flex min-h-0 w-full flex-1 items-end justify-center overflow-hidden sm:my-3"
            initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.1, ease: EASE }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={PORTFOLIO_DATA.identity.photos.standingHalf}
              alt={PORTFOLIO_DATA.identity.fullName}
              width={1024}
              height={1536}
              className="max-h-full w-auto max-w-[90vw] select-none object-contain object-bottom"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#090909] to-transparent"
            />
          </motion.div>
        )}
      </div>

      {/* Slot 3: Bottom Role & Enter CTA (completely separate from portrait) */}
      <div className="relative z-20 flex shrink-0 flex-col items-center gap-3 pt-2 text-center">
        <motion.p
          className="font-mono-tech max-w-[92vw] text-[10px] font-bold uppercase tracking-[0.2em] text-[#F3EAE0]/90 sm:text-xs sm:tracking-[0.3em]"
          initial={{ opacity: 0, y: 10 }}
          animate={beat >= 5 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: EASE }}
        >
          {PORTFOLIO_DATA.identity.title}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={beat >= 6 ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <Magnetic>
            <button
              type="button"
              data-cursor="play"
              onClick={onDone}
              tabIndex={beat >= 6 ? 0 : -1}
              className="group flex items-center gap-3 rounded-full border border-[#C5A47E]/50 bg-[#762D43] px-7 py-3 font-sans text-xs font-bold uppercase tracking-[0.18em] text-[#F3EAE0] shadow-[0_12px_36px_rgba(53,19,31,0.65)] transition hover:bg-[#8d3751]"
            >
              <span className="text-[#C5A47E] transition-transform group-hover:scale-125">
                ▶
              </span>
              <span>ENTER EXPERIENCE</span>
            </button>
          </Magnetic>
        </motion.div>
      </div>
    </motion.div>
  );
}
