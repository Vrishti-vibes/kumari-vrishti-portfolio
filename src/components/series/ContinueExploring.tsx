"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { PORTFOLIO_DATA, type SectionId } from "@/data/portfolio";
import { useWatchProgress } from "@/hooks/useSectionProgress";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useFinePointer } from "@/hooks/useMedia";
import { EASE, RevealText } from "@/components/series/fx";
import { PosterBackdrop } from "@/components/series/Poster";
import { RailButtons } from "@/components/series/RailButtons";

export function ContinueExploring({ order }: { order: SectionId[] }) {
  const progress = useWatchProgress();
  const { scrollTo } = useSmoothScroll();
  const fine = useFinePointer();
  const [hovered, setHovered] = useState<number | null>(null);
  const rail = useRef<HTMLDivElement>(null);

  return (
    <section
      aria-labelledby="continue-exploring-title"
      className="relative z-10 border-t border-[#C5A47E]/10 bg-[#090909] py-10 sm:py-12"
    >
      <div className="gutter mb-3 flex items-end justify-between gap-4">
        <RevealText
          as="h2"
          text="Continue Exploring"
          className="font-display text-3xl font-medium tracking-tight text-[#F3EAE0] sm:text-4xl"
        />
        <span className="font-mono-tech hidden text-[11px] uppercase tracking-[0.18em] text-[#96908D] sm:block">
          Scroll Progress
        </span>
      </div>

      <div className="group/rail relative">
        <div
          ref={rail}
          className="rail gutter flex snap-x snap-mandatory gap-3.5 overflow-x-auto py-5 sm:gap-4"
          data-cursor={fine ? undefined : "drag"}
        >
          {order.map((id, i) => {
            const meta = PORTFOLIO_DATA.sectionMeta[id];
            const p = progress[id] ?? 0;
            const shift =
              fine && hovered !== null && hovered !== i
                ? i < hovered
                  ? -10
                  : 10
                : 0;

            return (
              <motion.button
                key={id}
                type="button"
                data-cursor="play"
                onClick={() => scrollTo(`#${id}`)}
                onHoverStart={() => setHovered(i)}
                onHoverEnd={() => setHovered(null)}
                onFocus={() => setHovered(i)}
                onBlur={() => setHovered(null)}
                className="group relative aspect-video w-[74vw] shrink-0 snap-start overflow-visible text-left sm:w-[44vw] md:w-[31vw] lg:w-[23vw]"
                initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-5% 0px" }}
                animate={{
                  x: shift,
                  scale: fine && hovered === i ? 1.04 : 1,
                  zIndex: hovered === i ? 10 : 1,
                }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <div className="relative h-full w-full overflow-hidden rounded-lg ring-1 ring-[#C5A47E]/15 transition duration-500 group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.75)] group-hover:ring-[#C5A47E]/55">
                  <motion.div
                    className="absolute inset-0"
                    animate={{ scale: hovered === i ? 1.08 : 1 }}
                    transition={{ duration: 0.75, ease: EASE }}
                  >
                    <PosterBackdrop palette={meta.palette}>
                      <span className="font-display absolute right-3 top-2 text-5xl leading-none text-[#F3EAE0]/[0.08] sm:text-6xl">
                        {meta.glyph}
                      </span>
                    </PosterBackdrop>
                  </motion.div>

                  <div className="absolute inset-0 flex flex-col justify-end p-4">
                    <span className="font-mono-tech mb-1 text-[10px] uppercase tracking-[0.24em] text-[#C5A47E]">
                      Chapter {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-2xl font-medium leading-none text-[#F3EAE0] transition-transform duration-500 group-hover:-translate-y-0.5 sm:text-[1.7rem]">
                      {meta.cardTitle}
                    </span>
                    <span className="mt-1.5 line-clamp-2 text-xs text-[#96908D] opacity-100 transition duration-500 lg:translate-y-1.5 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                      {meta.description}
                    </span>
                  </div>

                  <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#C5A47E]/40 bg-[#090909]/60 text-[10px] text-[#F3EAE0] backdrop-blur transition duration-500 group-hover:scale-110 group-hover:border-[#F3EAE0] group-hover:bg-[#F3EAE0] group-hover:text-[#090909]">
                    ▶
                  </span>
                </div>

                {/* Real scroll progress bar */}
                <div className="mt-2 h-[3px] w-full overflow-hidden rounded bg-[#F3EAE0]/12">
                  <motion.div
                    className="h-full origin-left bg-gradient-to-r from-[#762D43] to-[#C5A47E]"
                    animate={{ scaleX: Math.max(0.02, p) }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
              </motion.button>
            );
          })}
        </div>

        <RailButtons rail={rail} />
      </div>
    </section>
  );
}
