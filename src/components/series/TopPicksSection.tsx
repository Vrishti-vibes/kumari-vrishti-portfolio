"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PORTFOLIO_DATA, type ProjectItem } from "@/data/portfolio";
import { EASE, SectionHeading, Tilt } from "@/components/series/fx";
import { ProjectArt } from "@/components/series/Poster";

export function TopPicksSection({
  onOpen,
}: {
  onOpen: (project: ProjectItem) => void;
}) {
  const projectsList: readonly ProjectItem[] = PORTFOLIO_DATA.projects;
  const picks = PORTFOLIO_DATA.topPickIds
    .map((id) => projectsList.find((p) => p.id === id))
    .filter((p): p is ProjectItem => p !== undefined);

  return (
    <div className="py-16 sm:py-20">
      <SectionHeading
        kicker="Editorial Highlights"
        title="Featured Selections"
        aside={
          <p className="max-w-xs text-sm text-[#96908D]">
            Three key builds spanning RAG knowledge systems, SIH 2026 hazard
            monitoring, and enterprise SEO intelligence.
          </p>
        }
      />

      <div className="gutter grid gap-6 md:grid-cols-3">
        {picks.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-6% 0px" }}
            transition={{ duration: 0.7, delay: i * 0.08, ease: EASE }}
          >
            <Tilt max={5} className="group h-full rounded-2xl">
              <div className="editorial-card flex h-full flex-col overflow-hidden rounded-2xl transition duration-500 group-hover:border-[#C5A47E]/55">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                    <ProjectArt project={project} />
                  </div>
                  <span className="font-mono-tech absolute left-4 top-4 rounded-sm border border-[#C5A47E]/35 bg-[#090909]/75 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.2em] text-[#C5A47E] backdrop-blur">
                    Selection 0{i + 1}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#A66A74]">
                    {project.category}
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-medium leading-none text-[#F3EAE0]">
                    {project.title}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#96908D]">
                    {project.shortDescription}
                  </p>

                  <div className="mt-auto pt-6">
                    <button
                      type="button"
                      data-cursor="view"
                      onClick={() => onOpen(project)}
                      className="inline-flex items-center gap-2 rounded-sm bg-[#F3EAE0] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#090909] transition hover:bg-[#C5A47E]"
                    >
                      <span>Explore</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </Tilt>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
