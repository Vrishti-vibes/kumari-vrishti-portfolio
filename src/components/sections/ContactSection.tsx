"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  AlertCircle,
  Check,
  Copy,
  Download,
  ExternalLink,
  FolderGit2,
  Linkedin,
  Mail,
  Send,
} from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { EASE, Particles } from "@/components/series/fx";
import { SeriesMark } from "@/components/series/Poster";
import { useResumePdfExists } from "@/components/series/ResumeViewerSection";

export function ContactSection({ onReplay }: { onReplay: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollTo } = useSmoothScroll();
  const pdfExists = useResumePdfExists();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.25"],
  });
  const spacing = useTransform(scrollYProgress, [0, 1], ["0.18em", "0.01em"]);
  const opacity = useTransform(scrollYProgress, [0.1, 0.85], [0.2, 1]);

  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Clipboard API fallback ignored safely
    }
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedSubject = formState.subject.trim();
    const trimmedMessage = formState.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMsg("Please fill in your name, email address, and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setErrorMsg(null);
    const subjectLine = encodeURIComponent(
      trimmedSubject || `Portfolio Inquiry from ${trimmedName}`
    );
    const bodyText = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );
    const mailtoHref = `mailto:${PORTFOLIO_DATA.contact.email}?subject=${subjectLine}&body=${bodyText}`;
    setPreparedMailto(mailtoHref);
    window.location.href = mailtoHref;
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="relative overflow-hidden border-t border-[#C5A47E]/15 bg-[#090909] py-24 sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_18%,rgba(118,45,67,0.18),transparent_70%)]"
      />
      <Particles count={24} />

      <div className="gutter relative z-10 mx-auto max-w-6xl">
        {/* Editorial Finale Header */}
        <div className="mb-14 grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_220px]">
          <div className="text-center lg:text-left">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.38em] text-[#C5A47E]">
              07 — CONTACT
            </p>
            <motion.h2
              className="font-display leading-[0.94] text-[#F3EAE0]"
              style={{
                fontSize: "clamp(2.5rem, 6.2vw, 5.5rem)",
                letterSpacing: spacing,
                opacity,
              }}
            >
              {PORTFOLIO_DATA.contact.heading}
            </motion.h2>
            <p className="mt-4 text-sm text-[#96908D]">
              {PORTFOLIO_DATA.identity.fullName} ·{" "}
              {PORTFOLIO_DATA.identity.location}
            </p>

            {/* Professional Interests */}
            <div className="mt-5 flex flex-wrap justify-center gap-2 lg:justify-start">
              {PORTFOLIO_DATA.contact.interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border border-[#C5A47E]/20 bg-[#120d0e] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F3EAE0]/80"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>

          <div className="mx-auto hidden w-[200px] lg:block">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#C5A47E]/25 bg-[radial-gradient(80%_80%_at_50%_40%,#35131F_0%,#090909_85%)]">
              <Image
                src={PORTFOLIO_DATA.identity.photos.closeupAlt}
                alt="Kumari Vrishti portrait"
                fill
                sizes="200px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Contact Grid */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Verified Channels */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-[#C5A47E]/15 bg-[#120d0e] p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C5A47E]/30 bg-[#35131F]/45 text-[#C5A47E]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#96908D]">
                      Email
                    </p>
                    <a
                      href={`mailto:${PORTFOLIO_DATA.contact.email}`}
                      className="mt-0.5 block truncate text-xs text-[#F3EAE0] hover:text-[#C5A47E]"
                    >
                      {PORTFOLIO_DATA.contact.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Copy email address"
                  onClick={() =>
                    handleCopy("email", PORTFOLIO_DATA.contact.email)
                  }
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C5A47E]/20 text-[#96908D] transition hover:border-[#C5A47E] hover:text-[#F3EAE0]"
                >
                  {copiedKey === "email" ? (
                    <Check className="h-3.5 w-3.5 text-[#C5A47E]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>

            {[
              {
                key: "github",
                label: "GitHub",
                value: PORTFOLIO_DATA.contact.github,
                icon: FolderGit2,
              },
              {
                key: "linkedin",
                label: "LinkedIn",
                value: PORTFOLIO_DATA.contact.linkedin,
                icon: Linkedin,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.key}
                  className="rounded-2xl border border-[#C5A47E]/15 bg-[#120d0e] p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C5A47E]/30 bg-[#35131F]/45 text-[#C5A47E]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#96908D]">
                          {item.label}
                        </p>
                        <a
                          href={item.value}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-0.5 block truncate text-xs text-[#F3EAE0]/90 hover:text-[#C5A47E]"
                        >
                          {item.value.replace(/^https:\/\/(www\.)?/, "")}
                        </a>
                      </div>
                    </div>
                    <a
                      href={item.value}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${item.label}`}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C5A47E]/20 text-[#96908D] transition hover:border-[#C5A47E] hover:text-[#F3EAE0]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}

            {pdfExists && (
              <div className="rounded-2xl border border-[#C5A47E]/15 bg-[#120d0e] p-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-display text-2xl tracking-wide text-[#F3EAE0]">
                      Curriculum Vitae
                    </p>
                    <p className="text-xs text-[#96908D]">
                      AI Developer Resume (PDF)
                    </p>
                  </div>
                  <a
                    href={PORTFOLIO_DATA.contact.resumePdf}
                    download="Kumari_Vrishti_AI_Developer_Resume_tex.pdf"
                    data-cursor="link"
                    className="inline-flex items-center gap-2 rounded-full bg-[#C5A47E] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#090909] transition hover:bg-[#d8bb96]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download</span>
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Validated Direct Mailto Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#C5A47E]/15 bg-[#120d0e] p-6 sm:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#C5A47E]/12 pb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#96908D]">
                <span>Direct Inquiry</span>
                <span className="text-[#C5A47E]">
                  Opens Email Draft · No Unbacked Server Endpoint
                </span>
              </div>

              {preparedMailto ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="flex flex-col items-start gap-4 rounded-xl border border-[#C5A47E]/30 bg-[#35131F]/35 p-6"
                >
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#C5A47E]">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>Mail Client Composition Triggered</span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#F3EAE0]/90">
                    No server-side contact API is configured on this static
                    site, so automated email delivery is not performed in the
                    background. Your default mail client was requested to open a
                    draft to{" "}
                    <span className="font-semibold text-[#C5A47E]">
                      {PORTFOLIO_DATA.contact.email}
                    </span>
                    .
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={preparedMailto}
                      className="rounded-full bg-[#C5A47E] px-5 py-2.5 text-xs font-semibold text-[#090909] hover:bg-[#d8bb96]"
                    >
                      Re-open Email Draft ↗
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          "draft",
                          `To: ${PORTFOLIO_DATA.contact.email}\nSubject: ${
                            formState.subject || `Portfolio Inquiry from ${formState.name}`
                          }\n\n${formState.message}`
                        )
                      }
                      className="rounded-full border border-[#C5A47E]/30 px-4 py-2 text-xs text-[#F3EAE0] hover:border-[#C5A47E]"
                    >
                      {copiedKey === "draft" ? "Copied ✓" : "Copy Draft Text"}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPreparedMailto(null);
                        setFormState({
                          name: "",
                          email: "",
                          subject: "",
                          message: "",
                        });
                      }}
                      className="rounded-full border border-white/15 px-4 py-2 text-xs text-[#96908D] hover:text-[#F3EAE0]"
                    >
                      Edit Message
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-[#96908D]"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, name: e.target.value }))
                        }
                        placeholder="Your name"
                        className="w-full rounded-xl border border-[#C5A47E]/18 bg-[#090909] px-4 py-3 text-sm text-[#F3EAE0] placeholder:text-[#96908D]/60 focus:border-[#C5A47E] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-[#96908D]"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, email: e.target.value }))
                        }
                        placeholder="you@domain.com"
                        className="w-full rounded-xl border border-[#C5A47E]/18 bg-[#090909] px-4 py-3 text-sm text-[#F3EAE0] placeholder:text-[#96908D]/60 focus:border-[#C5A47E] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-[#96908D]"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={formState.subject}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          subject: e.target.value,
                        }))
                      }
                      placeholder="AI Developer role, RAG collaboration, inquiry..."
                      className="w-full rounded-xl border border-[#C5A47E]/18 bg-[#090909] px-4 py-3 text-sm text-[#F3EAE0] placeholder:text-[#96908D]/60 focus:border-[#C5A47E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-[#96908D]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((s) => ({
                          ...s,
                          message: e.target.value,
                        }))
                      }
                      placeholder="Share project details or opportunity context..."
                      className="w-full resize-none rounded-xl border border-[#C5A47E]/18 bg-[#090909] px-4 py-3 text-sm text-[#F3EAE0] placeholder:text-[#96908D]/60 focus:border-[#C5A47E] focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-[#A66A74]"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <p className="text-[11px] text-[#96908D]">
                      Backend endpoint not connected — launches email client
                      draft instead of faking delivery.
                    </p>
                    <button
                      type="submit"
                      data-cursor="link"
                      className="inline-flex items-center gap-2 rounded-full bg-[#C5A47E] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#090909] transition hover:bg-[#d8bb96]"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Compose Email</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Replay Opening + Back to Top */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onReplay}
            className="glass min-h-11 rounded-full px-6 font-mono text-[11px] uppercase tracking-[0.18em] text-[#F3EAE0] transition hover:border-[#C5A47E]/50"
          >
            ↻ Replay Opening
          </button>
          <button
            type="button"
            onClick={() => scrollTo(0)}
            className="rounded-full border border-[#C5A47E]/25 px-6 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#96908D] transition hover:border-[#C5A47E] hover:text-[#F3EAE0]"
          >
            Back to Top ↑
          </button>
        </div>

        {/* Footer */}
        <footer className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#C5A47E]/15 pt-8 text-xs text-[#96908D] sm:flex-row">
          <div className="flex items-center gap-3">
            <SeriesMark />
            <span>· {PORTFOLIO_DATA.identity.fullName}</span>
          </div>
          <p className="text-center font-mono text-[10px] uppercase tracking-[0.2em]">
            {PORTFOLIO_DATA.education.college} · {PORTFOLIO_DATA.education.period}
          </p>
          <div className="flex gap-5">
            <a
              href={PORTFOLIO_DATA.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F3EAE0]"
            >
              GitHub
            </a>
            <a
              href={PORTFOLIO_DATA.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F3EAE0]"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${PORTFOLIO_DATA.contact.email}`}
              className="hover:text-[#F3EAE0]"
            >
              Email
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
