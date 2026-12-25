"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { EASE, SectionHeading, Tilt } from "@/components/series/fx";

const AboutCoreCanvas = dynamic(
  () =>
    import("@/components/three/AboutCoreCanvas").then(
      (mod) => mod.AboutCoreCanvas
    ),
  { ssr: false }
);

export function AboutSection() {
  return (
    <div className="gutter">
      <div className="-mx-[var(--gutter)]">
        <SectionHeading
          kicker={PORTFOLIO_DATA.about.kicker}
          title={PORTFOLIO_DATA.about.heading}
        />
      </div>

      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        {/* Left: Close-up Photograph Card + Subtle 3D Accent */}
        <motion.div
          className="mx-auto w-full min-w-0 max-w-md lg:max-w-none"
          initial={{ opacity: 0, scale: 0.95, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-8% 0px" }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <Tilt max={5} className="rounded-2xl">
            <div className="editorial-card relative overflow-hidden rounded-2xl">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_20%,rgba(118,45,67,0.32),transparent_72%)]"
              />

              {/* Subtle 3D atmospheric canvas behind portrait */}
              <div className="pointer-events-none absolute inset-0 opacity-35">
                <AboutCoreCanvas />
              </div>

              <div className="relative flex aspect-[4/5] items-end justify-center overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={PORTFOLIO_DATA.identity.photos.closeup}
                  alt={PORTFOLIO_DATA.identity.fullName}
                  width={1254}
                  height={1254}
                  loading="lazy"
                  className="absolute inset-0 z-10 h-full w-full object-cover object-[50%_10%] [mask-image:linear-gradient(to_bottom,black_76%,transparent_100%)]"
                />
                <div
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 z-20 h-32 bg-gradient-to-t from-[#090909] via-[#090909]/75 to-transparent"
                />
                <div className="relative z-30 flex w-full items-end justify-between p-6">
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.26em] text-[#C5A47E]">
                      {PORTFOLIO_DATA.identity.location}
                    </p>
                    <p className="mt-1 font-display text-3xl font-medium leading-none text-[#F3EAE0]">
                      {PORTFOLIO_DATA.identity.upperName}
                    </p>
                  </div>
                  <span className="font-mono-tech rounded-sm border border-[#C5A47E]/35 px-2 py-0.5 text-[10px] text-[#C5A47E]">
                    {PORTFOLIO_DATA.education.period}
                  </span>
                </div>
              </div>
            </div>
          </Tilt>
        </motion.div>

        {/* Right: Bio + Academic Details + Core Interests */}
        <div className="min-w-0 space-y-8">
          <div className="space-y-5">
            <motion.p
              className="font-display text-[clamp(1.45rem,2.6vw,2.15rem)] italic leading-[1.28] text-[#F3EAE0]"
              initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, ease: EASE }}
            >
              “{PORTFOLIO_DATA.about.paragraphs[0]}”
            </motion.p>
            <p className="text-sm leading-relaxed text-[#96908D] sm:text-base">
              {PORTFOLIO_DATA.about.paragraphs[1]}
            </p>
          </div>

          {/* Academic Details */}
          <dl className="grid gap-px overflow-hidden rounded-xl border border-[#C5A47E]/15 bg-[#C5A47E]/15 sm:grid-cols-2">
            {[
              {
                k: "Degree",
                v: PORTFOLIO_DATA.education.degree,
                s: PORTFOLIO_DATA.education.period,
              },
              {
                k: "Institution",
                v: PORTFOLIO_DATA.education.college,
                s: PORTFOLIO_DATA.education.university,
              },
              {
                k: "Role Focus",
                v: PORTFOLIO_DATA.identity.secondaryTitle,
                s: PORTFOLIO_DATA.identity.title,
              },
              {
                k: "Location",
                v: PORTFOLIO_DATA.identity.location,
                s: "Open to AI Developer Opportunities",
              },
            ].map((item) => (
              <div key={item.k} className="bg-[#0e0b0c] p-5">
                <dt className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#C5A47E]">
                  {item.k}
                </dt>
                <dd className="mt-2 text-sm font-semibold text-[#F3EAE0] sm:text-base">
                  {item.v}
                </dd>
                <dd className="mt-1 text-xs text-[#96908D]">{item.s}</dd>
              </div>
            ))}
          </dl>

          {/* Primary Professional Interests */}
          <div>
            <p className="font-mono-tech mb-3 text-[10px] uppercase tracking-[0.26em] text-[#A66A74]">
              Primary Professional Interests
            </p>
            <div className="flex flex-wrap gap-2">
              {PORTFOLIO_DATA.identity.interests.map((interest) => (
                <span
                  key={interest}
                  className="editorial-pill rounded-full px-3.5 py-1.5 text-xs font-medium text-[#F3EAE0]"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
