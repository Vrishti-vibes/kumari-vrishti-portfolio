"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { EASE, SectionHeading } from "@/components/series/fx";

export function SeasonsSection() {
  const [active, setActive] = useState(2); // Season 03 Engineering default
  const seasons = PORTFOLIO_DATA.seasons;
  const season = seasons[active];

  return (
    <>
      <SectionHeading
        kicker="04 — Professional Journey"
        title="Seasons & Experience"
        aside={
          <p className="max-w-xs text-sm text-[#96908D]">
            Four factual chapters from Computer Science foundations to AI/ML,
            Python, and web engineering internships.
          </p>
        }
      />

      {/* Seasons Grid with Standing Portrait */}
      <div className="gutter grid items-start gap-10 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:gap-12">
        {/* Standing Portrait */}
        <motion.div
          className="mx-auto w-full max-w-[300px] lg:sticky lg:top-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: EASE }}
        >
          <div className="editorial-card relative overflow-hidden rounded-2xl pt-6">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(75%_60%_at_50%_20%,rgba(118,45,67,0.3),transparent_72%)]"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={PORTFOLIO_DATA.identity.photos.standingFull}
              alt={`${PORTFOLIO_DATA.identity.fullName} standing portrait`}
              width={1024}
              height={1536}
              loading="lazy"
              className="relative z-10 mx-auto h-[380px] w-auto object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_85%,transparent_100%)]"
            />
            <div className="relative z-20 border-t border-[#C5A47E]/15 bg-[#090909]/80 px-5 py-4">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#C5A47E]">
                {PORTFOLIO_DATA.education.period}
              </p>
              <p className="mt-1 font-display text-2xl text-[#F3EAE0]">
                {PORTFOLIO_DATA.identity.upperName}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right: Season Selector + Active Chapter + Verified Internships */}
        <div className="min-w-0 space-y-12">
          <div>
            <div
              className="rail mb-7 flex gap-2 overflow-x-auto pb-1"
              role="tablist"
              aria-label="Journey seasons"
            >
              {seasons.map((s, i) => (
                <button
                  key={s.number}
                  role="tab"
                  aria-selected={i === active}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`relative shrink-0 rounded-full px-4 py-2.5 text-left transition ${
                    i === active
                      ? "text-[#090909]"
                      : "border border-[#C5A47E]/20 text-[#96908D] hover:border-[#C5A47E]/50 hover:text-[#F3EAE0]"
                  }`}
                >
                  {i === active && (
                    <motion.span
                      layoutId="season-pill"
                      className="absolute inset-0 rounded-full bg-[#F3EAE0]"
                      transition={{ duration: 0.45, ease: EASE }}
                    />
                  )}
                  <span className="font-mono-tech relative block text-[10px] font-bold tracking-[0.2em]">
                    {s.label}
                  </span>
                  <span className="relative block whitespace-nowrap text-sm font-semibold">
                    {s.title}
                  </span>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={season.number}
                initial={{ opacity: 0, x: 24, filter: "blur(6px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: -24, filter: "blur(6px)" }}
                transition={{ duration: 0.45, ease: EASE }}
                className="editorial-card rounded-2xl p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#C5A47E]/15 pb-4">
                  <h3 className="font-display text-3xl font-medium text-[#F3EAE0] sm:text-4xl">
                    <span className="text-outline mr-3">
                      S{String(season.number).padStart(2, "0")}
                    </span>
                    {season.title}
                  </h3>
                  <span className="font-mono-tech text-xs text-[#C5A47E]">
                    {season.period}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#F3EAE0]/88 sm:text-base">
                  {season.synopsis}
                </p>

                <ul className="mt-5 space-y-2.5 text-xs leading-relaxed text-[#96908D] sm:text-sm">
                  {season.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5A47E]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Verified Resume Experience */}
          <div>
            <p className="font-mono-tech mb-5 text-[11px] uppercase tracking-[0.26em] text-[#C5A47E]">
              Verified Internship Experience
            </p>
            <div className="grid gap-5 md:grid-cols-3">
              {PORTFOLIO_DATA.experience.map((exp, idx) => (
                <motion.article
                  key={exp.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-5% 0px" }}
                  transition={{ duration: 0.65, delay: idx * 0.08, ease: EASE }}
                  className="editorial-card flex flex-col justify-between rounded-2xl p-6 transition hover:border-[#C5A47E]/45"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#A66A74]">
                      <span>{exp.modeOrLocation}</span>
                      <span className="text-[#C5A47E]">{exp.period}</span>
                    </div>
                    <h4 className="mt-3 font-display text-2xl font-medium text-[#F3EAE0]">
                      {exp.role}
                    </h4>
                    <p className="mt-0.5 text-sm font-semibold text-[#C5A47E]">
                      {exp.organization}
                    </p>
                    <ul className="mt-4 space-y-1.5 border-t border-[#C5A47E]/12 pt-4 text-xs text-[#96908D]">
                      {exp.responsibilities.map((r) => (
                        <li key={r} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#762D43]" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
