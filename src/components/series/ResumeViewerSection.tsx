"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, Eye, FileText } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { EASE, Magnetic, SectionHeading } from "@/components/series/fx";

let cachedResumeStatus: Promise<boolean> | null = null;

function fetchResumeStatus(): Promise<boolean> {
  if (!cachedResumeStatus) {
    cachedResumeStatus = fetch("/api/resume-status")
      .then((res) => (res.ok ? res.json() : { exists: false }))
      .then((data: { exists?: boolean }) => Boolean(data.exists))
      .catch(() => false);
  }
  return cachedResumeStatus;
}

export function useResumePdfExists() {
  const [exists, setExists] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;
    fetchResumeStatus().then((ok) => {
      if (active) setExists(ok);
    });
    return () => {
      active = false;
    };
  }, []);

  return exists;
}

export function ResumeViewerSection({ onView }: { onView: () => void }) {
  const pdfExists = useResumePdfExists();

  return (
    <>
      <SectionHeading kicker="06 — RESUME" title="Curriculum Vitae" />
      <div className="gutter grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-8% 0px" }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <CollapsibleSheet />
        </motion.div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="font-serif text-3xl italic leading-tight text-[#F3EAE0]">
            Structured experience, education, projects, and technical stack.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#96908D]">
            Inspect the structured summary on this page or open the PDF viewer
            for printing and downloading.
          </p>

          <div className="mt-6 flex flex-col gap-3">
            <Magnetic className="w-full">
              <button
                type="button"
                data-cursor="view"
                onClick={onView}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#C5A47E] px-6 text-sm font-semibold text-[#090909] transition hover:bg-[#d8bb96]"
              >
                <Eye className="h-4 w-4" />
                <span>View Resume</span>
              </button>
            </Magnetic>

            {pdfExists ? (
              <Magnetic className="w-full">
                <a
                  href={PORTFOLIO_DATA.contact.resumePdf}
                  download="Kumari_Vrishti_AI_Developer_Resume_tex.pdf"
                  data-cursor="link"
                  className="glass flex min-h-12 w-full items-center justify-center gap-2 rounded-lg px-6 text-sm font-medium text-[#F3EAE0] transition hover:border-[#C5A47E]/50"
                >
                  <Download className="h-4 w-4 text-[#C5A47E]" />
                  <span>Download Resume PDF</span>
                </a>
              </Magnetic>
            ) : (
              <button
                type="button"
                onClick={onView}
                className="glass flex min-h-12 w-full items-center justify-center gap-2 rounded-lg px-6 text-sm font-medium text-[#F3EAE0] transition hover:border-[#C5A47E]/45"
              >
                <FileText className="h-4 w-4 text-[#C5A47E]" />
                <span>Resume Preview Status</span>
              </button>
            )}
          </div>

          {pdfExists === false && (
            <p className="mt-3 rounded-lg border border-[#C5A47E]/20 bg-[#35131F]/25 px-3.5 py-2.5 font-mono text-[10px] leading-relaxed text-[#C5A47E]">
              Place Kumari_Vrishti_AI_Developer_Resume_tex.pdf in
              public/ to enable direct PDF download &amp; embed preview.
            </p>
          )}

          <dl className="mt-8 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-[#C5A47E]/15 bg-[#C5A47E]/15 text-center">
            {[
              { v: String(PORTFOLIO_DATA.projects.length), k: "Projects" },
              { v: String(PORTFOLIO_DATA.experience.length), k: "Internships" },
              { v: PORTFOLIO_DATA.education.period, k: "B.Tech CSE" },
            ].map((s) => (
              <div key={s.k} className="bg-[#120d0e] px-2 py-4">
                <dd className="font-display text-2xl leading-none text-[#F3EAE0] sm:text-3xl">
                  {s.v}
                </dd>
                <dt className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-[#96908D]">
                  {s.k}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </>
  );
}

function CollapsibleSheet() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <div
        className={`overflow-hidden transition-[max-height] duration-700 ease-[var(--ease-cine)] md:max-h-none ${
          open ? "max-h-[4500px]" : "max-h-[560px]"
        }`}
      >
        <ResumeSheet />
      </div>
      {!open && (
        <div className="absolute inset-x-0 bottom-0 flex h-44 items-end justify-center rounded-b-2xl bg-gradient-to-t from-[#090909] via-[#090909]/85 to-transparent pb-4 md:hidden">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="glass min-h-11 rounded-full px-5 font-mono text-xs uppercase tracking-[0.16em] text-[#F3EAE0]"
          >
            Expand Resume Sheet ↓
          </button>
        </div>
      )}
    </div>
  );
}

function SectionRule({ children }: { children: string }) {
  return (
    <h4 className="mb-3 mt-7 border-b border-[#C5A47E]/15 pb-1.5 font-mono text-[10px] uppercase tracking-[0.26em] text-[#C5A47E] first:mt-0">
      {children}
    </h4>
  );
}

export function ResumeSheet() {
  return (
    <article className="relative overflow-hidden rounded-2xl border border-[#C5A47E]/20 bg-[linear-gradient(180deg,#140d10,#0c090a)] p-6 sm:p-10">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C5A47E]/65 to-transparent"
      />
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#C5A47E]/15 pb-6">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#A66A74]">
            {PORTFOLIO_DATA.identity.location}
          </p>
          <h3 className="mt-1 font-display text-[clamp(2rem,4vw,3.1rem)] leading-[0.9] tracking-wide text-[#F3EAE0]">
            {PORTFOLIO_DATA.identity.upperName}
          </h3>
          <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#C5A47E]">
            {PORTFOLIO_DATA.identity.title}
          </p>
        </div>
        <div className="space-y-0.5 text-xs leading-relaxed text-[#96908D] sm:text-right">
          <p className="text-[#F3EAE0]/90">{PORTFOLIO_DATA.contact.email}</p>
          <p>github.com/Vrishti-vibes</p>
          <p>linkedin.com/in/vrishti-kumari-3755a5299</p>
        </div>
      </header>

      <div className="grid gap-x-10 md:grid-cols-[1.35fr_1fr]">
        <div>
          <SectionRule>Education</SectionRule>
          <div className="mb-4">
            <div className="flex flex-wrap justify-between gap-x-3">
              <p className="text-sm font-semibold text-[#F3EAE0]">
                {PORTFOLIO_DATA.education.college}
              </p>
              <p className="font-mono text-[11px] text-[#C5A47E]">
                {PORTFOLIO_DATA.education.period}
              </p>
            </div>
            <p className="text-xs text-[#F3EAE0]/85">
              {PORTFOLIO_DATA.education.degree}
            </p>
            <p className="text-xs text-[#96908D]">
              {PORTFOLIO_DATA.education.university}
            </p>
          </div>

          <SectionRule>Experience</SectionRule>
          {PORTFOLIO_DATA.experience.map((exp) => (
            <div key={exp.id} className="mb-4">
              <div className="flex flex-wrap justify-between gap-x-3">
                <p className="text-sm font-semibold text-[#F3EAE0]">
                  {exp.organization} — {exp.role}
                </p>
                <p className="font-mono text-[10px] text-[#96908D]">
                  {exp.period} · {exp.modeOrLocation}
                </p>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#96908D]">
                {exp.responsibilities.join(", ")}.
              </p>
            </div>
          ))}

          <SectionRule>Selected Projects</SectionRule>
          {PORTFOLIO_DATA.projects.slice(0, 7).map((p) => (
            <div key={p.id} className="mb-3">
              <div className="flex flex-wrap justify-between gap-x-3">
                <p className="text-sm font-semibold text-[#F3EAE0]">
                  {p.title}
                </p>
                <p className="font-mono text-[10px] text-[#A66A74]">
                  {p.category}
                </p>
              </div>
              <p className="text-xs text-[#96908D]">
                {p.shortDescription} ({p.techStack.join(", ")})
              </p>
            </div>
          ))}
        </div>

        <div>
          <SectionRule>Technical Skills</SectionRule>
          <div className="space-y-2.5">
            {PORTFOLIO_DATA.techCategories.map((c) => (
              <p key={c.id} className="text-xs leading-relaxed text-[#96908D]">
                <span className="font-semibold text-[#F3EAE0]">{c.name}: </span>
                {c.items.map((s) => s.name).join(", ")}
              </p>
            ))}
          </div>

          <SectionRule>Leadership &amp; Achievements</SectionRule>
          <ul className="space-y-2 text-xs leading-relaxed text-[#96908D]">
            {PORTFOLIO_DATA.achievements.map((a) => (
              <li key={a.id}>
                <span className="font-semibold text-[#F3EAE0]">
                  {a.title} ({a.organization}):{" "}
                </span>
                {a.detail}
              </li>
            ))}
          </ul>

          <SectionRule>Certifications</SectionRule>
          <ul className="space-y-1.5 text-xs leading-relaxed text-[#96908D]">
            {PORTFOLIO_DATA.certifications.map((cert) => (
              <li key={cert.id}>
                <span className="font-semibold text-[#F3EAE0]">
                  {cert.issuer}:{" "}
                </span>
                {cert.title} ({cert.detail})
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
