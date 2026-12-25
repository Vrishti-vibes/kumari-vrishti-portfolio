"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useReducedMotionPref } from "@/hooks/useMedia";
import { EASE, Magnetic } from "@/components/series/fx";

const TIMELINE = [
  { at: 240, beat: 1 },
  { at: 1450, beat: 2 },
  { at: 2250, beat: 3 },
  { at: 3000, beat: 4 },
  { at: 3900, beat: 5 },
  { at: 4600, beat: 6 },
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

  return (
    <motion.div
      className="fixed inset-0 z-[120] overflow-hidden bg-[#090909]"
      exit={{ opacity: 0, scale: 1.03, filter: "blur(10px)" }}
      transition={{ duration: 0.85, ease: EASE }}
      role="dialog"
      aria-modal="true"
      aria-label="Opening sequence"
    >
      {/* Letterbox bars */}
      <motion.div
        className="absolute inset-x-0 top-0 z-30 h-[7vh] bg-black"
        initial={{ y: 0 }}
        animate={{ y: beat >= 6 ? "-100%" : 0 }}
        transition={{ duration: 1.15, ease: EASE }}
      />
      <motion.div
        className="absolute inset-x-0 bottom-0 z-30 h-[7vh] bg-black"
        initial={{ y: 0 }}
        animate={{ y: beat >= 6 ? "100%" : 0 }}
        transition={{ duration: 1.15, ease: EASE }}
      />

      {/* Deep wine & burgundy ambient projector wash */}
      <motion.div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(58% 52% at 50% 56%, rgba(118, 45, 67, 0.28), rgba(53, 19, 31, 0.14) 55%, transparent 78%)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: beat >= 2 ? [0, 0.85, 0.55, 1] : 0 }}
        transition={{ duration: 1.4 }}
      />

      {/* Beat 1: Production label */}
      <AnimatePresence>
        {beat === 1 && (
          <motion.div
            key="studio"
            className="absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, filter: "blur(6px)" }}
            transition={{ duration: 0.55 }}
          >
            <motion.p
              className="font-mono-tech text-xs font-bold text-[#C5A47E] sm:text-sm"
              initial={{ letterSpacing: "0.2em", opacity: 0 }}
              animate={{ letterSpacing: "0.52em", opacity: 1 }}
              transition={{ duration: 1.35, ease: EASE }}
            >
              {PORTFOLIO_DATA.identity.studioLabel}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Beat 4: Real standing portrait reveal */}
      <motion.div
        className="absolute inset-x-0 bottom-0 z-0 mx-auto flex h-[76vh] max-w-[920px] items-end justify-center sm:h-[82vh]"
        initial={{ opacity: 0, scale: 1.06, filter: "blur(14px) brightness(0.32)" }}
        animate={
          beat >= 4
            ? { opacity: 1, scale: 1, filter: "blur(0px) brightness(1)" }
            : {}
        }
        transition={{ duration: 1.35, ease: EASE }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={PORTFOLIO_DATA.identity.photos.standingHalf}
          alt={PORTFOLIO_DATA.identity.fullName}
          width={1024}
          height={1536}
          className="h-full w-auto max-w-none object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_66%,transparent_98%)]"
        />
      </motion.div>
      <div
        aria-hidden
        className="absolute inset-0 z-[1] bg-[radial-gradient(72%_64%_at_50%_46%,transparent_36%,rgba(9,9,9,0.88)_100%)]"
      />

      {/* Beat 2 & 3: Champagne serif title */}
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center px-4 text-center">
        <motion.h1
          className="mx-auto max-w-[min(92vw,1120px)] font-display font-semibold leading-[0.94] text-[#F3EAE0]"
          style={{ fontSize: "clamp(1.85rem, 6.2vw, 5.75rem)" }}
          initial={{
            opacity: 0,
            scale: 1.06,
            filter: "blur(12px)",
            letterSpacing: "0.14em",
          }}
          animate={
            beat >= 2
              ? {
                  opacity: 1,
                  scale: 1,
                  filter: "blur(0px)",
                  letterSpacing: "0.05em",
                  y: beat >= 4 ? "-28vh" : 0,
                }
              : {}
          }
          transition={{ duration: 1.15, ease: EASE }}
        >
          {PORTFOLIO_DATA.identity.upperName}
        </motion.h1>

        <motion.p
          className="font-mono-tech mt-3 max-w-[92vw] text-[10px] font-bold text-[#C5A47E] sm:text-xs"
          initial={{ opacity: 0, letterSpacing: "0.45em" }}
          animate={
            beat >= 3
              ? {
                  opacity: 1,
                  letterSpacing: "0.28em",
                  y: beat >= 4 ? "-28vh" : 0,
                }
              : {}
          }
          transition={{ duration: 1.0, ease: EASE }}
        >
          {PORTFOLIO_DATA.identity.seriesTag}
        </motion.p>
      </div>

      {/* Beat 5 & 6: Role + Enter */}
      <div className="absolute inset-x-0 bottom-[8vh] z-20 flex flex-col items-center gap-5 px-4 text-center">
        <motion.p
          className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.22em] text-[#F3EAE0]/90 sm:text-xs sm:tracking-[0.34em]"
          initial={{ opacity: 0, y: 12 }}
          animate={beat >= 5 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: EASE }}
        >
          {PORTFOLIO_DATA.identity.title}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={beat >= 6 ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.65, ease: EASE }}
        >
          <Magnetic>
            <button
              type="button"
              data-cursor="play"
              onClick={onDone}
              tabIndex={beat >= 6 ? 0 : -1}
              className="group flex items-center gap-3 rounded-full border border-[#C5A47E]/50 bg-[#762D43] px-8 py-3.5 font-sans text-xs font-bold uppercase tracking-[0.18em] text-[#F3EAE0] shadow-[0_12px_40px_rgba(53,19,31,0.75)] transition hover:bg-[#8d3751]"
            >
              <span className="text-[#C5A47E] transition-transform group-hover:scale-125">
                ▶
              </span>
              <span>ENTER EXPERIENCE</span>
            </button>
          </Magnetic>
        </motion.div>
      </div>

      <button
        type="button"
        onClick={onDone}
        className="font-mono-tech absolute right-4 top-[calc(7vh+12px)] z-40 rounded-full border border-[#C5A47E]/30 bg-[#090909]/75 px-4 py-2 text-[11px] tracking-[0.2em] text-[#96908D] backdrop-blur transition hover:border-[#C5A47E] hover:text-[#F3EAE0]"
      >
        SKIP INTRO
      </button>
    </motion.div>
  );
}
