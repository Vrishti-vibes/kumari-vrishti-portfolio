"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ExternalLink, FolderGit2, Info } from "lucide-react";
import { PORTFOLIO_DATA, type ProjectItem } from "@/data/portfolio";
import { useScrollLock } from "@/components/providers/SmoothScrollProvider";
import { EASE, Magnetic } from "@/components/series/fx";
import { ProjectArt } from "@/components/series/Poster";

const block = {
  hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: EASE },
  },
};

export function ProjectModal({
  project,
  onClose,
  onSwitch,
}: {
  project: ProjectItem;
  onClose: () => void;
  onSwitch: (p: ProjectItem) => void;
}) {
  useScrollLock(true);
  const scroller = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [project.id]);

  const more = PORTFOLIO_DATA.projects
    .filter((p) => p.id !== project.id)
    .slice(0, 6);

  return (
    <motion.div
      className="fixed inset-0 z-[140]"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`title-${project.id}-modal`}
    >
      <motion.div
        className="absolute inset-0 bg-black/85 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      <div
        ref={scroller}
        data-lenis-prevent
        className="absolute inset-0 overflow-y-auto overscroll-contain"
        onClick={onClose}
      >
        <motion.div
          className="relative mx-auto min-h-full max-w-5xl bg-[#110c0e] shadow-2xl sm:my-10 sm:min-h-0 sm:rounded-2xl sm:ring-1 sm:ring-[#C5A47E]/20"
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: 24, transition: { duration: 0.25 } }}
        >
          {/* Banner */}
          <div className="relative h-[42vh] min-h-[290px] overflow-hidden sm:rounded-t-2xl">
            <motion.div
              layoutId={`art-${project.id}`}
              className="absolute inset-0"
              transition={{ duration: 0.6, ease: EASE }}
            >
              <ProjectArt project={project} />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#110c0e] via-[#110c0e]/35 to-transparent" />

            <button
              ref={closeBtn}
              type="button"
              onClick={onClose}
              data-cursor="close"
              aria-label="Close project"
              className="absolute right-4 top-[max(1rem,env(safe-area-inset-top))] z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/65 text-lg text-[#F3EAE0] backdrop-blur transition hover:bg-[#762D43]"
            >
              ✕
            </button>

            <div className="absolute inset-x-0 bottom-0 px-5 pb-6 sm:px-10">
              <p className="font-mono-tech mb-2 text-[11px] font-bold uppercase tracking-[0.28em] text-[#C5A47E]">
                ORIGINAL · {project.index} {project.metaBadge ? `· ${project.metaBadge}` : ""}
              </p>
              <motion.h2
                id={`title-${project.id}-modal`}
                layoutId={`title-${project.id}`}
                className="font-display text-[clamp(2.4rem,6vw,4.8rem)] font-medium leading-[0.94] tracking-tight text-[#F3EAE0]"
                transition={{ duration: 0.6, ease: EASE }}
              >
                {project.title}
              </motion.h2>
            </div>
          </div>

          {/* Body */}
          <motion.div
            className="px-5 pb-12 sm:px-10"
            initial="hidden"
            animate="show"
            transition={{ staggerChildren: 0.06, delayChildren: 0.16 }}
          >
            <motion.div
              variants={block}
              className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-[#96908D]"
            >
              <span className="font-semibold text-[#C5A47E]">
                {project.category}
              </span>
              <span className="h-1 w-1 rounded-full bg-[#A66A74]" />
              <span>{project.tag}</span>
            </motion.div>

            <motion.p
              variants={block}
              className="mt-4 max-w-3xl text-base leading-relaxed text-[#F3EAE0] sm:text-lg"
            >
              {project.shortDescription}
            </motion.p>

            {/* GitHub & Verified Live Demo */}
            <motion.div variants={block} className="mt-6 flex flex-wrap gap-3">
              {project.githubUrl ? (
                <Magnetic>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="link"
                    className="flex min-h-11 items-center gap-2 rounded-sm bg-[#F3EAE0] px-5 text-xs font-bold uppercase tracking-[0.14em] text-[#090909] transition hover:bg-[#C5A47E]"
                  >
                    <FolderGit2 className="h-4 w-4" />
                    <span>View GitHub ↗</span>
                  </a>
                </Magnetic>
              ) : (
                <div className="inline-flex items-center gap-2 rounded-sm border border-[#C5A47E]/25 bg-[#090909]/80 px-4 py-2.5 text-xs text-[#96908D]">
                  <FolderGit2 className="h-4 w-4 text-[#C5A47E]" />
                  <span>Private or local repository</span>
                </div>
              )}

              {project.liveDemoUrl && (
                <Magnetic>
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="link"
                    className="flex min-h-11 items-center gap-2 rounded-sm border border-[#C5A47E]/45 bg-[#762D43]/60 px-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F3EAE0] transition hover:bg-[#762D43]"
                  >
                    <ExternalLink className="h-4 w-4 text-[#C5A47E]" />
                    <span>Live Demo ↗</span>
                  </a>
                </Magnetic>
              )}
            </motion.div>

            {/* Details */}
            <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
              <div className="space-y-8">
                <motion.section variants={block}>
                  <h3 className="font-mono-tech mb-2.5 text-[11px] uppercase tracking-[0.26em] text-[#C5A47E]">
                    Problem Statement
                  </h3>
                  <p className="text-sm leading-relaxed text-[#F3EAE0]/88 sm:text-[15px]">
                    {project.problemStatement}
                  </p>
                </motion.section>

                <motion.section variants={block}>
                  <h3 className="font-mono-tech mb-2.5 text-[11px] uppercase tracking-[0.26em] text-[#C5A47E]">
                    Implementation Highlights
                  </h3>
                  <ul className="space-y-2.5">
                    {project.implemented.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-sm leading-relaxed text-[#F3EAE0]/85 sm:text-[15px]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5A47E]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.section>

                <motion.section variants={block}>
                  <h3 className="font-mono-tech mb-2.5 text-[11px] uppercase tracking-[0.26em] text-[#C5A47E]">
                    Architecture Flow
                  </h3>
                  <div className="space-y-2 rounded-xl border border-[#C5A47E]/15 bg-[#090909]/80 p-4 text-xs leading-relaxed text-[#C5A47E] sm:text-sm">
                    {project.architecture.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </motion.section>
              </div>

              <div className="space-y-8">
                <motion.section variants={block}>
                  <h3 className="font-mono-tech mb-3 text-[11px] uppercase tracking-[0.26em] text-[#C5A47E]">
                    Technology Stack
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((t) => (
                      <span
                        key={t}
                        className="editorial-pill rounded-full px-3.5 py-1.5 text-xs font-medium text-[#F3EAE0]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.section>

                <motion.section variants={block}>
                  <h3 className="font-mono-tech mb-3 text-[11px] uppercase tracking-[0.26em] text-[#C5A47E]">
                    Visual Note
                  </h3>
                  <div className="flex items-start gap-2.5 rounded-xl border border-[#C5A47E]/15 bg-[#090909]/80 p-4 text-xs leading-relaxed text-[#96908D]">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A47E]" />
                    <span>
                      Architectural artwork shown—no fabricated screenshots or
                      unverified metrics displayed.
                    </span>
                  </div>
                </motion.section>
              </div>
            </div>

            {/* More */}
            <motion.section
              variants={block}
              className="mt-12 border-t border-[#C5A47E]/15 pt-8"
            >
              <h3 className="mb-4 font-display text-2xl text-[#F3EAE0]">
                More Originals
              </h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {more.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    data-cursor="view"
                    onClick={() => onSwitch(p)}
                    className="group relative aspect-video overflow-hidden rounded-xl text-left ring-1 ring-[#C5A47E]/15 transition hover:ring-[#C5A47E]/55"
                  >
                    <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                      <ProjectArt project={p} />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#C5A47E]">
                        {p.tag}
                      </p>
                      <p className="font-display text-2xl leading-tight text-[#F3EAE0]">
                        {p.title}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </motion.section>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
