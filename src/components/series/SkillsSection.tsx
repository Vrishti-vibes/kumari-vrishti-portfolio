"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PORTFOLIO_DATA, type TechCategory } from "@/data/portfolio";
import { useFinePointer, useReducedMotionPref } from "@/hooks/useMedia";
import { EASE, SectionHeading } from "@/components/series/fx";

const ConstellationCanvas = dynamic(
  () =>
    import("@/components/three/ConstellationCanvas").then(
      (mod) => mod.ConstellationCanvas
    ),
  { ssr: false }
);

export function SkillsSection() {
  const [catIdx, setCatIdx] = useState(0);
  const category = PORTFOLIO_DATA.techCategories[catIdx];
  const fine = useFinePointer();
  const reduced = useReducedMotionPref();

  return (
    <>
      <SectionHeading
        kicker="03 — TECHNICAL SKILLS"
        title="Core Stack & AI Architecture"
        aside={
          <p className="max-w-xs text-sm text-[#96908D]">
            Inspect each discipline—no artificial proficiency percentages.
            Select or hover any skill to see where it has been applied.
          </p>
        }
      />

      {/* Lightweight 3D Constellation Visualization */}
      <div className="gutter mb-10">
        <div className="overflow-hidden rounded-2xl border border-[#C5A47E]/15 bg-[#120d0e] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C5A47E]/12 pb-3 font-mono text-[10px] uppercase tracking-[0.24em] text-[#96908D]">
            <span className="text-[#C5A47E]">3D Skill Constellation</span>
            <span>
              {category.name} · {category.shortLabel}
            </span>
          </div>
          <div className="relative h-52 w-full overflow-hidden sm:h-64">
            <ConstellationCanvas activeCategoryId={category.id} />
          </div>
        </div>
      </div>

      {/* Category Index + Editorial Grid */}
      <div className="gutter grid gap-8 lg:grid-cols-[290px_minmax(0,1fr)] lg:gap-12">
        <div
          className="rail -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] lg:mx-0 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:px-0"
          role="tablist"
          aria-label="Skill categories"
        >
          {PORTFOLIO_DATA.techCategories.map((c, i) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={i === catIdx}
              onClick={() => setCatIdx(i)}
              className={`group relative shrink-0 rounded-xl px-4 py-3 text-left transition lg:px-5 ${
                i === catIdx
                  ? "text-[#F3EAE0]"
                  : "text-[#96908D] hover:text-[#F3EAE0]"
              }`}
            >
              {i === catIdx && (
                <motion.span
                  layoutId="skill-tab-bg"
                  className="absolute inset-0 rounded-xl border border-[#C5A47E]/30 bg-[#35131F]/45"
                  transition={{ duration: 0.35, ease: EASE }}
                />
              )}
              {i === catIdx && (
                <motion.span
                  layoutId="skill-tab-bar"
                  className="absolute bottom-2.5 left-0 top-2.5 hidden w-[3px] rounded-full lg:block"
                  style={{ background: c.color }}
                />
              )}
              <span className="relative block font-display text-2xl leading-tight tracking-wide">
                {c.name}
              </span>
              <span className="relative hidden font-mono text-[10px] uppercase tracking-[0.18em] text-[#96908D] lg:block">
                {c.items.length} capabilities · {c.shortLabel}
              </span>
            </button>
          ))}
        </div>

        <div className="min-h-[320px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={category.id}
              initial="hidden"
              animate="show"
              exit="exit"
              transition={{ staggerChildren: 0.035 }}
            >
              <motion.p
                className="mb-6 max-w-2xl text-sm leading-relaxed text-[#96908D]"
                variants={{
                  hidden: { opacity: 0 },
                  show: { opacity: 1 },
                  exit: { opacity: 0 },
                }}
              >
                <span className="font-semibold text-[#F3EAE0]">
                  {category.name}
                </span>{" "}
                — {category.description}
              </motion.p>

              <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 xl:grid-cols-4">
                {category.items.map((skill) => (
                  <SkillCard
                    key={skill.name}
                    skill={skill}
                    category={category}
                    draggable={fine && !reduced}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}

function SkillCard({
  skill,
  category,
  draggable,
}: {
  skill: TechCategory["items"][number];
  category: TechCategory;
  draggable: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const isOpen = hovered || pinned;
  const usedIn = PORTFOLIO_DATA.skillUsage[skill.name];

  return (
    <motion.button
      type="button"
      drag={draggable}
      dragSnapToOrigin
      dragElastic={0.18}
      dragTransition={{ bounceStiffness: 320, bounceDamping: 22 }}
      whileDrag={{ scale: 1.04, zIndex: 30, cursor: "grabbing" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => setPinned((p) => !p)}
      aria-expanded={isOpen}
      variants={{
        hidden: { opacity: 0, y: 16, scale: 0.97 },
        show: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.45, ease: EASE },
        },
        exit: { opacity: 0, y: -8, transition: { duration: 0.16 } },
      }}
      whileHover={{ y: -3 }}
      className="group relative flex min-h-[148px] flex-col justify-between overflow-hidden rounded-xl border border-[#C5A47E]/14 bg-[#120d0e] p-4 text-left transition-colors duration-300 hover:border-[#C5A47E]/45"
      style={{
        boxShadow: isOpen
          ? `0 18px 40px -16px rgba(9,9,9,0.9), 0 0 0 1px ${category.color}66`
          : undefined,
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full opacity-0 blur-2xl transition duration-500 group-hover:opacity-25"
        style={{ background: category.color }}
      />

      <div className="relative flex w-full items-center justify-between gap-2">
        <span
          className="flex h-10 w-10 items-center justify-center rounded-lg font-mono text-xs font-medium tracking-wider"
          style={{
            background: `${category.color}1a`,
            color: category.color,
            boxShadow: `inset 0 0 0 1px ${category.color}44`,
          }}
          aria-hidden
        >
          {skill.mono}
        </span>
        <span className="truncate font-mono text-[9px] uppercase tracking-[0.16em] text-[#96908D]">
          {usedIn && usedIn.length > 0
            ? `${usedIn.length} ${usedIn.length === 1 ? "project" : "projects"}`
            : category.shortLabel}
        </span>
      </div>

      <div className="relative mt-4">
        <span className="block text-[15px] font-medium text-[#F3EAE0]">
          {skill.name}
        </span>

        {isOpen && (
          <div className="mt-2 border-t border-[#C5A47E]/15 pt-2 text-[11px] leading-snug text-[#C5A47E]">
            {usedIn && usedIn.length > 0
              ? `Applied in: ${usedIn.join(" · ")}`
              : `Core capability in ${category.name}`}
          </div>
        )}
      </div>
    </motion.button>
  );
}
