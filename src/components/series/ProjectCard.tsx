"use client";

import { motion } from "framer-motion";
import type { ProjectItem } from "@/data/portfolio";
import { EASE, Tilt } from "@/components/series/fx";
import { ProjectArt } from "@/components/series/Poster";

export function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: ProjectItem;
  index: number;
  onOpen: () => void;
}) {
  return (
    <motion.article
      className="w-[84vw] shrink-0 snap-start sm:w-[62vw] lg:w-[44vw] xl:w-[38vw]"
      initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px -10% 0px 0px" }}
      transition={{
        duration: 0.75,
        delay: Math.min(index, 4) * 0.05,
        ease: EASE,
      }}
    >
      <Tilt max={5} className="group rounded-2xl">
        <div
          role="button"
          tabIndex={0}
          data-cursor="view"
          onClick={onOpen}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onOpen();
            }
          }}
          aria-label={`Open ${project.title} details`}
          className="relative aspect-[4/5] overflow-hidden rounded-2xl ring-1 ring-[#C5A47E]/18 transition duration-500 group-hover:shadow-[0_36px_80px_-20px_rgba(0,0,0,0.88)] group-hover:ring-[#C5A47E]/55 sm:aspect-[16/12] lg:aspect-auto lg:h-[64vh]"
        >
          <motion.div
            layoutId={`art-${project.id}`}
            className="absolute inset-0 overflow-hidden rounded-2xl"
          >
            <div className="absolute inset-0 transition-transform duration-[1.3s] ease-[var(--ease-cine)] group-hover:scale-[1.05]">
              <ProjectArt project={project} />
            </div>
          </motion.div>

          <div className="font-mono-tech absolute left-5 top-5 flex items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-[#C5A47E] sm:left-7 sm:top-7">
            <span className="flex h-6 w-6 items-center justify-center rounded-sm border border-[#C5A47E]/45 bg-[#090909]/80 font-display text-sm font-semibold tracking-normal text-[#F3EAE0]">
              KV
            </span>
            <span>ORIGINAL · {project.index}</span>
          </div>

          <span className="font-mono-tech absolute right-5 top-5 rounded-sm border border-[#C5A47E]/30 bg-[#090909]/65 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-[#F3EAE0] backdrop-blur sm:right-7 sm:top-7">
            {project.tag}
          </span>

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 [transform:translateZ(36px)]">
            <p className="font-mono-tech mb-1.5 text-[10px] uppercase tracking-[0.22em] text-[#C5A47E]">
              {project.category}
            </p>
            <motion.h3
              layoutId={`title-${project.id}`}
              className="font-display text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[0.95] tracking-tight text-[#F3EAE0]"
            >
              {project.title}
            </motion.h3>
            <p className="mt-2.5 line-clamp-3 max-w-md text-xs leading-relaxed text-[#F3EAE0]/82 sm:text-sm">
              {project.shortDescription}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.techStack.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-[#C5A47E]/20 bg-[#090909]/60 px-2.5 py-1 text-[11px] font-medium text-[#F3EAE0]/90 backdrop-blur"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="flex min-h-10 items-center gap-2 rounded-sm bg-[#F3EAE0] px-5 text-xs font-bold uppercase tracking-[0.14em] text-[#090909] transition group-hover:bg-[#C5A47E]">
                ▶ View Details
              </span>
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  onClick={(e) => e.stopPropagation()}
                  className="flex min-h-10 items-center gap-2 rounded-sm border border-[#C5A47E]/35 bg-[#090909]/60 px-4 text-xs font-semibold text-[#F3EAE0] backdrop-blur transition hover:border-[#C5A47E]"
                >
                  GitHub ↗
                </a>
              )}
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  onClick={(e) => e.stopPropagation()}
                  className="flex min-h-10 items-center gap-2 rounded-sm border border-[#A66A74]/45 bg-[#35131F]/70 px-4 text-xs font-semibold text-[#F3EAE0] backdrop-blur transition hover:bg-[#762D43]"
                >
                  Live ↗
                </a>
              )}
            </div>
          </div>
        </div>
      </Tilt>
    </motion.article>
  );
}
