"use client";

import { motion } from "framer-motion";
import { Award, BadgeCheck } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { EASE, SectionHeading, Tilt } from "@/components/series/fx";

export function AchievementsSection() {
  return (
    <>
      <SectionHeading
        kicker="05 — LEADERSHIP & ACHIEVEMENTS"
        title="Community, Hackathons & Certifications"
        aside={
          <p className="max-w-xs text-sm text-[#96908D]">
            Verified leadership responsibilities, national rankings, hackathon
            milestones, and training credentials from resume records.
          </p>
        }
      />

      {/* Verified Leadership & Recognition Grid */}
      <div className="gutter">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-12">
          {PORTFOLIO_DATA.achievements.map((item, idx) => {
            const isHeroLead = idx === 0;
            const spanClass = isHeroLead
              ? "lg:col-span-6"
              : idx === 1
                ? "lg:col-span-6"
                : "lg:col-span-4";

            return (
              <motion.div
                key={item.id}
                className={spanClass}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-6% 0px" }}
                transition={{
                  duration: 0.65,
                  delay: Math.min(idx * 0.05, 0.25),
                  ease: EASE,
                }}
              >
                <Tilt max={5} className="h-full rounded-2xl">
                  <article
                    className={`relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-7 ${
                      isHeroLead
                        ? "border border-[#C5A47E]/30 bg-[radial-gradient(110%_80%_at_50%_0%,#35131F,#120d0e_68%,#090909)]"
                        : "border border-[#C5A47E]/15 bg-[#120d0e]"
                    }`}
                  >
                    <div
                      aria-hidden
                      className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C5A47E]/45 to-transparent"
                    />
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#C5A47E]/25 bg-[#35131F]/45 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#C5A47E]">
                          <Award className="h-3 w-3" />
                          {item.laurel}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#96908D]">
                          {item.periodOrScope}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-3xl leading-[1.02] tracking-wide text-[#F3EAE0]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A66A74]">
                        {item.organization}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-[#F3EAE0]/80">
                        {item.detail}
                      </p>
                    </div>
                  </article>
                </Tilt>
              </motion.div>
            );
          })}
        </div>

        {/* Certifications Shelf */}
        <div className="mt-14">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-[#C5A47E]/15 pb-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#C5A47E]">
                Verified Credentials
              </p>
              <h3 className="mt-1 font-display text-3xl text-[#F3EAE0] sm:text-4xl">
                Certifications &amp; Training
              </h3>
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#96908D]">
              {PORTFOLIO_DATA.certifications.length} Completed Credentials
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PORTFOLIO_DATA.certifications.map((cert, idx) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-5% 0px" }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(idx * 0.04, 0.2),
                  ease: EASE,
                }}
                className="flex flex-col justify-between rounded-xl border border-[#C5A47E]/15 bg-[#120d0e] p-5 transition-colors hover:border-[#C5A47E]/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#C5A47E]">
                    <span>{cert.issuer}</span>
                    <BadgeCheck className="h-4 w-4 text-[#A66A74]" />
                  </div>
                  <h4 className="mt-3 font-display text-2xl leading-snug text-[#F3EAE0]">
                    {cert.title}
                  </h4>
                </div>
                <p className="mt-4 border-t border-[#C5A47E]/10 pt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#96908D]">
                  {cert.detail}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
