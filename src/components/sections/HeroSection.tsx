"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, FileText, Play } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useFinePointer, useReducedMotionPref } from "@/hooks/useMedia";
import { Magnetic, Particles } from "@/components/series/fx";

gsap.registerPlugin(ScrollTrigger);

const HeroPortraitScene = dynamic(
  () =>
    import("@/components/three/HeroPortraitScene").then(
      (mod) => mod.HeroPortraitScene
    ),
  { ssr: false }
);

export function HeroSection({
  onPlayIntro,
  onViewResume,
}: {
  onPlayIntro: () => void;
  onViewResume: () => void;
}) {
  const { scrollTo } = useSmoothScroll();
  const fine = useFinePointer();
  const reduced = useReducedMotionPref();

  const heroRef = useRef<HTMLElement>(null);
  const portraitScrollRef = useRef<HTMLDivElement>(null);
  const portraitTiltRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef<number>(0);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (!fine && window.innerWidth < 768) return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      const rx = -ny * 7;
      const ry = nx * 9;

      if (portraitTiltRef.current) {
        portraitTiltRef.current.style.transform = `perspective(1200px) rotateX(${rx.toFixed(
          2
        )}deg) rotateY(${ry.toFixed(2)}deg) translateZ(12px)`;
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    if (reduced) {
      return () => window.removeEventListener("mousemove", onMouseMove);
    }

    const ctx = gsap.context(() => {
      gsap.from(".hero-reveal", {
        y: 20,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.from(".portrait-entrance", {
        y: 24,
        scale: 0.96,
        opacity: 0,
        duration: 1.05,
        ease: "power3.out",
        clearProps: "transform",
      });

      if (heroRef.current) {
        ScrollTrigger.create({
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
          },
        });
      }

      if (portraitScrollRef.current && heroRef.current) {
        gsap.to(portraitScrollRef.current, {
          y: -44,
          scale: 0.95,
          rotateX: 4,
          rotateY: -6,
          opacity: 0.45,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.7,
          },
        });
      }
    }, heroRef);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      ctx.revert();
    };
  }, [fine, reduced]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#090909] pt-24 pb-12 sm:pt-28 lg:pt-28 lg:pb-12"
    >
      {/* Warm wine & champagne atmospheric depth */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-6%] top-[-6%] h-[82vh] w-[70vw] rounded-full bg-[radial-gradient(closest-side,rgba(118,45,67,0.22),rgba(53,19,31,0.08)_56%,transparent)] blur-3xl lg:w-[54vw]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-16%] left-[-10%] h-[60vh] w-[50vw] rounded-full bg-[radial-gradient(closest-side,rgba(197,164,126,0.08),transparent)] blur-3xl"
      />

      <Particles count={24} className="z-[1]" />
      <HeroPortraitScene scrollProgressRef={scrollProgressRef} />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      >
        <span
          className="light-streak left-[42%] top-[24%] w-[46vw]"
          style={{ animationDelay: "1.2s" }}
        />
        <span
          className="light-streak left-[35%] top-[66%] w-[34vw]"
          style={{ animationDelay: "3.8s" }}
        />
      </div>

      {/* Main Split Editorial Layout */}
      <div className="gutter relative z-20 mx-auto my-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-12 lg:gap-8">
        {/* LEFT COLUMN */}
        <div className="relative z-30 min-w-0 lg:col-span-6">
          <p className="hero-reveal font-mono-tech text-xs uppercase tracking-[0.28em] text-[#C5A47E]">
            {PORTFOLIO_DATA.identity.upperName}
          </p>

          <p className="hero-reveal mt-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#A66A74]">
            {PORTFOLIO_DATA.identity.secondaryTitle}
          </p>

          <h1 className="hero-reveal mt-6 font-display text-[2.65rem] font-medium leading-[1.04] tracking-[-0.015em] text-[#F3EAE0] sm:text-6xl lg:text-[4.15rem]">
            {PORTFOLIO_DATA.identity.heroStatementTop}
            <span className="mt-2 block italic text-[#C5A47E]">
              {PORTFOLIO_DATA.identity.heroStatementBottom}
            </span>
          </h1>

          <p className="hero-reveal font-mono-tech mt-5 text-[11px] uppercase tracking-[0.2em] text-[#96908D]">
            {PORTFOLIO_DATA.identity.title}
          </p>

          <p className="hero-reveal mt-4 max-w-lg text-sm leading-relaxed text-[#96908D] sm:text-base">
            {PORTFOLIO_DATA.identity.heroSupporting}
          </p>

          {/* Primary & Secondary Actions */}
          <div className="hero-reveal mt-9 flex flex-wrap items-center gap-3.5">
            <Magnetic>
              <button
                type="button"
                data-cursor="view"
                onClick={() => scrollTo("#originals")}
                className="flex min-h-12 items-center gap-2.5 rounded-sm bg-[#F3EAE0] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#090909] transition hover:bg-[#C5A47E]"
              >
                <span>EXPLORE MY WORK</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </Magnetic>

            <Magnetic>
              <button
                type="button"
                data-cursor="view"
                onClick={onViewResume}
                className="flex min-h-12 items-center gap-2 rounded-sm border border-[#C5A47E]/40 bg-[#35131F]/45 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F3EAE0] transition hover:border-[#C5A47E] hover:bg-[#762D43]/60"
              >
                <FileText className="h-3.5 w-3.5 text-[#C5A47E]" />
                <span>VIEW RESUME</span>
              </button>
            </Magnetic>

            <button
              type="button"
              data-cursor="play"
              onClick={onPlayIntro}
              className="flex min-h-12 items-center gap-2 rounded-sm border border-[#F3EAE0]/15 px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#96908D] transition hover:border-[#C5A47E]/50 hover:text-[#F3EAE0]"
            >
              <Play className="h-3.5 w-3.5 fill-current text-[#C5A47E]" />
              <span>Play Reel</span>
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Hero Portrait Centerpiece (vrishti-hero.png) */}
        <div className="portrait-entrance relative z-20 flex min-w-0 items-center justify-center lg:col-span-6 lg:justify-end">
          <div
            ref={portraitScrollRef}
            className="relative flex h-[450px] w-full max-w-[440px] items-end justify-center sm:h-[560px] sm:max-w-[520px] lg:h-[640px] lg:max-w-[580px]"
          >
            {/* Subtle deep wine atmosphere behind portrait — zero white outline */}
            <div
              aria-hidden
              className="pointer-events-none absolute left-[12%] top-[14%] h-80 w-80 rounded-full bg-[#35131F]/45 blur-[110px]"
            />

            <div
              ref={portraitTiltRef}
              className="relative z-20 flex h-full w-full items-end justify-center overflow-hidden transition-transform duration-200 ease-out"
              style={{
                transform:
                  "perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(12px)",
              }}
            >
              <div className="animate-float-portrait relative flex h-full w-full items-end justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={PORTFOLIO_DATA.identity.photos.hero}
                  alt={`${PORTFOLIO_DATA.identity.fullName} — ${PORTFOLIO_DATA.identity.secondaryTitle}`}
                  width={1254}
                  height={1254}
                  loading="eager"
                  decoding="async"
                  className="relative z-20 h-full w-full origin-top scale-[1.18] select-none object-cover object-[51%_4%] sm:scale-[1.2] lg:scale-[1.22]"
                  style={{
                    WebkitMaskImage:
                      "linear-gradient(to bottom, rgba(0,0,0,1) 66%, rgba(0,0,0,0.75) 85%, rgba(0,0,0,0) 100%)",
                    maskImage:
                      "linear-gradient(to bottom, rgba(0,0,0,1) 66%, rgba(0,0,0,0.75) 85%, rgba(0,0,0,0) 100%)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
