"use client";

import { useLayoutEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_DATA, type ProjectItem } from "@/data/portfolio";
import { useDesktop, useReducedMotionPref } from "@/hooks/useMedia";
import { EASE, RevealText } from "@/components/series/fx";
import { ProjectCard } from "@/components/series/ProjectCard";

gsap.registerPlugin(ScrollTrigger);

export function OriginalsSection({
  onOpen,
}: {
  onOpen: (p: ProjectItem) => void;
}) {
  const desktop = useDesktop();
  const reduced = useReducedMotionPref();

  return desktop && !reduced ? (
    <PinnedOriginals onOpen={onOpen} />
  ) : (
    <RailOriginals onOpen={onOpen} />
  );
}

function Intro() {
  return (
    <div className="flex w-full shrink-0 flex-col justify-center lg:w-[32vw]">
      <p className="font-mono-tech mb-3 flex items-center gap-3 text-[11px] uppercase tracking-[0.26em] text-[#C5A47E]">
        <span className="h-px w-8 bg-[#762D43]" />
        02 — Selected Originals ({PORTFOLIO_DATA.projects.length})
      </p>
      <RevealText
        as="h2"
        text="Selected Originals"
        className="font-display text-[clamp(2.8rem,6.5vw,5.2rem)] font-medium leading-[0.95] text-[#F3EAE0]"
      />
      <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#96908D] sm:text-base">
        AI, RAG, full-stack, and MLOps builds from my resume and public GitHub
        repositories. Open any card for architecture and repository links.
      </p>
      <p className="font-mono-tech mt-6 hidden text-[11px] tracking-[0.22em] text-[#A66A74] lg:block">
        SCROLL TO BROWSE →
      </p>
    </div>
  );
}

function PinnedOriginals({ onOpen }: { onOpen: (p: ProjectItem) => void }) {
  const pinWrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const wrapEl = pinWrap.current;
    const trackEl = track.current;
    if (!wrapEl || !trackEl) return;

    const ctx = gsap.context(() => {
      const getDist = () =>
        Math.max(0, trackEl.scrollWidth - window.innerWidth + 48);

      gsap.to(trackEl, {
        x: () => -getDist(),
        ease: "none",
        scrollTrigger: {
          trigger: wrapEl,
          pin: true,
          scrub: 0.7,
          start: "top top",
          end: () => `+=${Math.max(300, getDist())}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (barRef.current) {
              barRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });
    }, pinWrap);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={pinWrap}
      className="relative flex h-screen flex-col justify-center overflow-hidden bg-[#090909]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_70%_50%,rgba(118,45,67,0.14),transparent_70%)]"
      />

      <div
        ref={track}
        className="gutter relative flex items-center gap-7 pr-[12vw] will-change-transform"
        data-cursor="drag"
      >
        <Intro />
        {PORTFOLIO_DATA.projects.map((p, i) => (
          <ProjectCard
            key={p.id}
            project={p}
            index={i}
            onOpen={() => onOpen(p)}
          />
        ))}
      </div>

      <div className="gutter absolute inset-x-0 bottom-7 flex items-center gap-4">
        <span className="font-mono-tech text-[10px] tracking-[0.26em] text-[#96908D]">
          SELECTED ORIGINALS
        </span>
        <div className="h-[2px] flex-1 overflow-hidden rounded bg-[#F3EAE0]/10">
          <div
            ref={barRef}
            className="h-full origin-left bg-gradient-to-r from-[#762D43] to-[#C5A47E]"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>
    </div>
  );
}

function RailOriginals({ onOpen }: { onOpen: (p: ProjectItem) => void }) {
  return (
    <div className="py-6">
      <div className="gutter mb-6">
        <Intro />
      </div>
      <motion.div
        className="rail gutter flex snap-x snap-mandatory gap-4 overflow-x-auto pb-6"
        initial={{ opacity: 0, x: 24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {PORTFOLIO_DATA.projects.map((p, i) => (
          <ProjectCard
            key={p.id}
            project={p}
            index={i}
            onOpen={() => onOpen(p)}
          />
        ))}
      </motion.div>
    </div>
  );
}
