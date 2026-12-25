"use client";

import type { ReactNode } from "react";
import type { ProjectItem, SeriesPalette } from "@/data/portfolio";

export function PosterBackdrop({
  palette,
  children,
  className = "",
}: {
  palette: SeriesPalette;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(120% 90% at 85% 12%, ${palette.via} 0%, transparent 62%),
          radial-gradient(90% 80% at 0% 100%, ${palette.from} 0%, transparent 70%),
          linear-gradient(160deg, ${palette.from} 0%, ${palette.to} 100%)`,
      }}
    >
      <div
        aria-hidden
        className="absolute -right-1/4 -top-1/3 h-[140%] w-[70%] rotate-[18deg] opacity-28 blur-2xl"
        style={{
          background: `linear-gradient(90deg, transparent, ${palette.accent}44, transparent)`,
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.1] [background-image:repeating-linear-gradient(0deg,rgba(243,234,224,0.06)_0px,rgba(243,234,224,0.06)_1px,transparent_1px,transparent_4px)]"
      />
      {children}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-[#090909]/95 via-[#090909]/30 to-transparent"
      />
    </div>
  );
}

/** Architectural composition for projects when live screenshots aren't supplied. */
export function ProjectArt({
  project,
  className = "",
}: {
  project: ProjectItem;
  className?: string;
}) {
  const a = project.palette.accent;
  return (
    <PosterBackdrop palette={project.palette} className={className}>
      <svg
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden
      >
        <defs>
          <radialGradient id={`g-${project.id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={a} stopOpacity="0.32" />
            <stop offset="100%" stopColor={a} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="295" cy="110" r="125" fill={`url(#g-${project.id})`} />

        {project.visualType === "rag" && (
          <g fill="none" stroke={a} strokeOpacity="0.65">
            <path d="M185 72 C 235 72, 245 120, 290 120" strokeWidth="1.6" />
            <path d="M185 120 L 290 120" strokeWidth="1.6" />
            <path d="M185 168 C 235 168, 245 120, 290 120" strokeWidth="1.6" />
            <circle cx="290" cy="120" r="28" strokeWidth="1.6" />
            <circle cx="290" cy="120" r="7" fill={a} fillOpacity="0.55" />
          </g>
        )}

        {project.visualType === "gis" && (
          <g fill="none" stroke={a}>
            <circle cx="290" cy="116" r="66" strokeOpacity="0.25" strokeWidth="1.2" />
            <circle cx="290" cy="116" r="44" strokeOpacity="0.45" strokeWidth="1.4" strokeDasharray="4 4" />
            <circle cx="290" cy="116" r="22" strokeOpacity="0.7" strokeWidth="1.6" />
            <circle cx="290" cy="116" r="5" fill={a} />
          </g>
        )}

        {project.visualType === "maternal" && (
          <g fill="none" stroke={a}>
            <circle cx="290" cy="115" r="60" strokeOpacity="0.3" strokeWidth="1.3" />
            <circle cx="290" cy="115" r="38" strokeOpacity="0.6" strokeWidth="1.6" />
            <circle cx="290" cy="115" r="10" fill={a} fillOpacity="0.45" />
          </g>
        )}

        {project.visualType === "seo" && (
          <g fill={a}>
            {[42, 68, 54, 92, 114].map((h, i) => (
              <rect
                key={i}
                x={216 + i * 24}
                y={170 - h}
                width="13"
                height={h}
                rx="3"
                fillOpacity={0.25 + i * 0.14}
              />
            ))}
          </g>
        )}

        {project.visualType === "agent" && (
          <g fill="none" stroke={a}>
            <rect x="200" y="62" width="120" height="84" rx="10" strokeWidth="1.5" strokeOpacity="0.55" />
            <rect x="262" y="82" width="76" height="88" rx="10" fill={a} fillOpacity="0.12" strokeWidth="1.7" />
          </g>
        )}

        {project.visualType === "nlp" && (
          <g fill={a}>
            {Array.from({ length: 16 }).map((_, i) => {
              const h = 22 + Math.abs(Math.sin(i * 0.7) * 72);
              return (
                <rect
                  key={i}
                  x={186 + i * 11}
                  y={120 - h / 2}
                  width="4.5"
                  height={h}
                  rx="2.25"
                  fillOpacity={i >= 6 && i <= 9 ? 0.85 : 0.35}
                />
              );
            })}
          </g>
        )}

        {project.visualType === "mlops" && (
          <g fill="none" stroke={a}>
            <path d="M168 164 C 216 158, 240 100, 290 110 C 328 118, 348 66, 386 60" strokeWidth="2" />
            <circle cx="290" cy="110" r="5.5" fill={a} />
          </g>
        )}

        {project.visualType === "vision" && (
          <g fill="none" stroke={a}>
            <polygon points="290,50 348,84 348,148 290,182 232,148 232,84" strokeWidth="1.5" strokeOpacity="0.55" />
            <polygon points="290,74 328,96 328,136 290,158 252,136 252,96" strokeWidth="1.6" fill={a} fillOpacity="0.12" />
          </g>
        )}
      </svg>
    </PosterBackdrop>
  );
}

/** Original monogram mark (KV — Kumari Vrishti). */
export function SeriesMark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="flex h-7 w-7 items-center justify-center rounded-sm border border-[#C5A47E]/50 bg-[#35131F]/65 font-display text-base font-semibold leading-none tracking-wider text-[#F3EAE0]">
        KV
      </span>
      <span className="font-mono-tech whitespace-nowrap text-[10px] uppercase tracking-[0.26em] text-[#C5A47E]">
        KUMARI VRISHTI
      </span>
    </span>
  );
}
