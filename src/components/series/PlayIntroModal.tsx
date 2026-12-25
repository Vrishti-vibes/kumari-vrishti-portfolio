"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useScrollLock } from "@/components/providers/SmoothScrollProvider";
import { useReducedMotionPref } from "@/hooks/useMedia";
import { EASE } from "@/components/series/fx";

const SLIDE_MS = 4000;

export function PlayIntroModal({ onClose }: { onClose: () => void }) {
  useScrollLock(true);
  const reduced = useReducedMotionPref();
  const [phase, setPhase] = useState<"intro" | "reel" | "end">(
    reduced ? "reel" : "intro"
  );
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const progress = useMotionValue(0);

  const slides = PORTFOLIO_DATA.introSlides;

  useEffect(() => {
    if (phase !== "intro") return;
    const t = window.setTimeout(() => setPhase("reel"), 1500);
    return () => clearTimeout(t);
  }, [phase]);

  const next = useCallback(() => {
    setIndex((i) => {
      if (i >= slides.length - 1) {
        setPhase("end");
        return i;
      }
      return i + 1;
    });
    progress.set(0);
  }, [progress, slides.length]);

  const prev = useCallback(() => {
    setIndex((i) => Math.max(0, i - 1));
    progress.set(0);
  }, [progress]);

  useEffect(() => {
    if (phase !== "reel" || paused) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const v = progress.get() + (now - last) / SLIDE_MS;
      last = now;
      if (v >= 1) {
        next();
        return;
      }
      progress.set(v);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase, paused, index, next, progress]);

  useEffect(() => {
    if (phase !== "end") return;
    const t = window.setTimeout(onClose, 1800);
    return () => clearTimeout(t);
  }, [phase, onClose]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
      if (e.key === " ") {
        e.preventDefault();
        setPaused((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, next, prev]);

  const slide = slides[index];

  return (
    <motion.div
      className="fixed inset-0 z-[130] overflow-hidden bg-[#090909]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: "blur(8px)" }}
      transition={{ duration: 0.45 }}
      role="dialog"
      aria-modal="true"
      aria-label="Developer reel"
    >
      {/* Subtle Developer Studio laptop photograph */}
      <motion.div
        className="pointer-events-none absolute inset-0 flex items-end justify-end overflow-hidden pr-0 lg:pr-12"
        initial={{ scale: 1.04, opacity: 0.85 }}
        animate={
          phase === "intro"
            ? { scale: 1.08, opacity: 0.92 }
            : { scale: 1, opacity: 0.42 }
        }
        transition={{ duration: 1.3, ease: EASE }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={PORTFOLIO_DATA.identity.photos.laptop}
          alt={`${PORTFOLIO_DATA.identity.fullName} working at laptop`}
          width={1254}
          height={1254}
          className="h-[78vh] w-auto max-w-none object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_65%,transparent_98%)]"
        />
      </motion.div>

      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(65%_65%_at_35%_45%,rgba(53,19,31,0.5),rgba(9,9,9,0.88)_75%)]"
      />

      {/* Progress bars */}
      {phase !== "intro" && (
        <div className="absolute inset-x-0 top-0 z-20 flex gap-1.5 px-4 pt-4 sm:px-10 sm:pt-6">
          {slides.map((s, i) => (
            <div
              key={s.kicker}
              className="h-[3px] flex-1 overflow-hidden rounded bg-[#F3EAE0]/15"
            >
              <motion.div
                className="h-full origin-left bg-[#C5A47E]"
                style={{
                  scaleX:
                    i === index && phase === "reel"
                      ? progress
                      : i < index || phase === "end"
                      ? 1
                      : 0,
                }}
              />
            </div>
          ))}
        </div>
      )}

      {/* Reel Slides */}
      <div className="relative z-10 flex h-full items-center justify-center px-6 text-center">
        <AnimatePresence mode="wait">
          {phase === "reel" && (
            <motion.div
              key={index}
              className="max-w-3xl"
              initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -14, filter: "blur(8px)" }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <p className="font-mono-tech mb-3 text-[11px] font-bold uppercase tracking-[0.38em] text-[#C5A47E]">
                Reel {String(index + 1).padStart(2, "0")} · {slide.kicker}
              </p>
              <h2
                className="font-display font-medium leading-[0.95] text-[#F3EAE0]"
                style={{ fontSize: "clamp(2.75rem, 7.5vw, 6rem)" }}
              >
                {slide.title}
              </h2>
              <div className="mt-6 space-y-2.5">
                {slide.lines.map((l, i) => (
                  <motion.p
                    key={l}
                    className="text-sm text-[#F3EAE0]/88 sm:text-lg"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.25 + i * 0.12,
                      duration: 0.5,
                      ease: EASE,
                    }}
                  >
                    {l}
                  </motion.p>
                ))}
              </div>
              {"chips" in slide && slide.chips && (
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  {slide.chips.map((c) => (
                    <span
                      key={c}
                      className="editorial-pill rounded-full px-3.5 py-1 text-xs font-medium text-[#F3EAE0]"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {phase === "end" && (
            <motion.div
              key="end"
              initial={{ opacity: 0, letterSpacing: "0.4em" }}
              animate={{ opacity: 1, letterSpacing: "0.14em" }}
              transition={{ duration: 1.0, ease: EASE }}
            >
              <p className="font-display text-5xl text-[#F3EAE0] sm:text-7xl">
                {PORTFOLIO_DATA.identity.upperName}
              </p>
              <p className="font-mono-tech mt-3 text-xs tracking-[0.32em] text-[#C5A47E]">
                {PORTFOLIO_DATA.identity.title}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Tap zones */}
      {phase === "reel" && (
        <>
          <button
            type="button"
            aria-label="Previous highlight"
            className="absolute inset-y-24 left-0 z-20 hidden w-16 sm:block md:w-28"
            onClick={prev}
          />
          <button
            type="button"
            aria-label="Next highlight"
            data-cursor="play"
            className="absolute inset-y-24 right-0 z-20 hidden w-16 sm:block md:w-28"
            onClick={next}
          />
        </>
      )}

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-between px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-10 sm:pb-8">
        <div className="flex items-center gap-2.5">
          {phase === "reel" && (
            <>
              <button
                type="button"
                onClick={prev}
                disabled={index === 0}
                aria-label="Previous slide"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C5A47E]/30 text-sm text-[#F3EAE0] transition hover:border-[#C5A47E] disabled:opacity-35"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Resume" : "Pause"}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C5A47E]/35 text-xs text-[#F3EAE0] transition hover:border-[#C5A47E]"
              >
                {paused ? "▶" : "❚❚"}
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next slide"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C5A47E]/30 text-sm text-[#F3EAE0] transition hover:border-[#C5A47E]"
              >
                →
              </button>
            </>
          )}
          <span className="font-mono-tech hidden text-[10px] tracking-[0.2em] text-[#96908D] sm:block">
            SPACE · ← → · ESC
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          data-cursor="close"
          className="rounded-full bg-[#F3EAE0] px-5 py-2.5 text-xs font-bold tracking-[0.16em] text-[#090909] transition hover:bg-[#C5A47E]"
        >
          CLOSE REEL
        </button>
      </div>
    </motion.div>
  );
}
