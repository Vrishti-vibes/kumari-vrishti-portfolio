"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useScrollLock } from "@/components/providers/SmoothScrollProvider";
import { useMedia } from "@/hooks/useMedia";
import { EASE } from "@/components/series/fx";
import {
  ResumeSheet,
  useResumePdfExists,
} from "@/components/series/ResumeViewerSection";

export function ResumeModal({ onClose }: { onClose: () => void }) {
  useScrollLock(true);
  const small = useMedia("(max-width: 767px)", false);
  const pdfExists = useResumePdfExists();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[140] flex flex-col bg-[#090909]/92 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label="Kumari Vrishti Resume viewer"
    >
      <div className="gutter flex h-16 shrink-0 items-center justify-between gap-3 border-b border-[#C5A47E]/15 pt-[env(safe-area-inset-top)]">
        <p className="truncate font-display text-2xl tracking-wide text-[#F3EAE0]">
          Kumari Vrishti — Resume
        </p>
        <div className="flex items-center gap-2.5">
          {pdfExists && (
            <a
              href={PORTFOLIO_DATA.contact.resumePdf}
              download="Kumari_Vrishti_AI_Developer_Resume_tex.pdf"
              className="rounded-lg bg-[#C5A47E] px-4 py-2 text-xs font-semibold text-[#090909] transition hover:bg-[#d8bb96]"
            >
              ⤓ Download PDF
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume"
            data-cursor="close"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C5A47E]/25 bg-[#1a1114] text-[#F3EAE0] hover:border-[#C5A47E]/60"
          >
            ✕
          </button>
        </div>
      </div>

      <motion.div
        className="gutter flex-1 overflow-y-auto py-5"
        initial={{ opacity: 0, y: 24, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        {pdfExists === false && (
          <div className="mb-4 rounded-xl border border-[#C5A47E]/30 bg-[#35131F]/35 px-4 py-3 text-xs text-[#F3EAE0]">
            <span className="font-semibold text-[#C5A47E]">
              PDF File Pending:{" "}
            </span>
            The supplied PDF file (
            <code className="font-mono text-[#F3EAE0]">
              Kumari_Vrishti_AI_Developer_Resume_tex.pdf
            </code>
            ) has not been copied into{" "}
            <code className="font-mono text-[#F3EAE0]">public/</code> yet. Full
            verified resume details are rendered below.
          </div>
        )}

        {pdfExists && !small ? (
          <iframe
            title="Kumari Vrishti AI Developer Resume PDF"
            src={`${PORTFOLIO_DATA.contact.resumePdf}#view=FitH`}
            className="h-[calc(100vh-120px)] w-full rounded-xl border border-[#C5A47E]/20 bg-white"
          />
        ) : (
          <div data-lenis-prevent className="space-y-4">
            <ResumeSheet />
            {pdfExists && (
              <a
                href={PORTFOLIO_DATA.contact.resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="glass flex min-h-12 items-center justify-center rounded-lg text-sm font-semibold text-[#F3EAE0]"
              >
                Open PDF File ↗
              </a>
            )}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
