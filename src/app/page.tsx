"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  PORTFOLIO_DATA,
  type ProjectItem,
  type SectionId,
} from "@/data/portfolio";
import { useScrollLock } from "@/components/providers/SmoothScrollProvider";
import { EASE } from "@/components/series/fx";
import { OpeningSequence } from "@/components/series/OpeningSequence";
import { ProfileSelector } from "@/components/series/ProfileSelector";
import { Navbar } from "@/components/ui/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { ContinueExploring } from "@/components/series/ContinueExploring";
import { Scene } from "@/components/series/Scene";
import { AboutSection } from "@/components/sections/AboutSection";
import { SeasonsSection } from "@/components/series/SeasonsSection";
import { OriginalsSection } from "@/components/series/OriginalsSection";
import { TopPicksSection } from "@/components/series/TopPicksSection";
import { SkillsSection } from "@/components/series/SkillsSection";
import { AchievementsSection } from "@/components/series/AchievementsSection";
import { ResumeViewerSection } from "@/components/series/ResumeViewerSection";
import { ContactSection } from "@/components/sections/ContactSection";

const PlayIntroModal = dynamic(
  () =>
    import("@/components/series/PlayIntroModal").then(
      (mod) => mod.PlayIntroModal
    ),
  { ssr: false }
);

const ProjectModal = dynamic(
  () =>
    import("@/components/series/ProjectModal").then(
      (mod) => mod.ProjectModal
    ),
  { ssr: false }
);

const ResumeModal = dynamic(
  () =>
    import("@/components/series/ResumeModal").then((mod) => mod.ResumeModal),
  { ssr: false }
);

type Stage = "opening" | "profile" | "home";

const STORAGE_KEY = "kumari-vrishti-portfolio-entered";

export default function HomePage() {
  const [hydrated, setHydrated] = useState(false);
  const [stage, setStage] = useState<Stage>("opening");
  const [playingIntro, setPlayingIntro] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  useScrollLock(hydrated && stage !== "home");

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") {
        setStage("home");
      }
    } catch {
      // sessionStorage unavailable; keep opening stage
    }
    setHydrated(true);
  }, []);

  const enterPortfolio = useCallback(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // storage unavailable
    }
    window.scrollTo(0, 0);
    setStage("home");
  }, []);

  useEffect(() => {
    if (stage === "home") {
      const t = window.setTimeout(() => ScrollTrigger.refresh(), 350);
      return () => clearTimeout(t);
    }
  }, [stage]);

  const order = PORTFOLIO_DATA.sectionOrder;

  const sections: Record<SectionId, ReactNode> = {
    about: <AboutSection />,
    originals: (
      <>
        <OriginalsSection onOpen={setActiveProject} />
        <div className="pt-16 sm:pt-24">
          <TopPicksSection onOpen={setActiveProject} />
        </div>
      </>
    ),
    skills: <SkillsSection />,
    journey: <SeasonsSection />,
    achievements: <AchievementsSection />,
    resume: <ResumeViewerSection onView={() => setResumeOpen(true)} />,
  };

  if (!hydrated) {
    return <div className="min-h-screen bg-[#090909]" aria-hidden />;
  }

  return (
    <LayoutGroup>
      <div className="grain" aria-hidden />

      <AnimatePresence>
        {stage === "opening" && (
          <OpeningSequence
            key="opening"
            onDone={() => setStage("profile")}
          />
        )}
        {stage === "profile" && (
          <ProfileSelector key="profile" onEnter={enterPortfolio} />
        )}
      </AnimatePresence>

      {stage === "home" && (
        <motion.div
          className="min-h-screen overflow-x-clip bg-[#090909]"
          initial={{ opacity: 0, scale: 1.015, filter: "blur(6px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.75, ease: EASE }}
        >
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[150] focus:rounded-md focus:bg-[#C5A47E] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-[#090909]"
          >
            Skip to content
          </a>

          <Navbar
            order={order}
            onOpenResume={() => setResumeOpen(true)}
          />

          <main id="main-content">
            <HeroSection
              onPlayIntro={() => setPlayingIntro(true)}
              onViewResume={() => setResumeOpen(true)}
            />
            <ContinueExploring order={order} />

            {order.map((id) => (
              <Scene
                key={id}
                id={id}
                className={id === "originals" ? "!py-0 sm:!py-0" : ""}
              >
                {sections[id]}
              </Scene>
            ))}

            <ContactSection
              onReplay={() => {
                window.scrollTo(0, 0);
                setStage("opening");
              }}
            />
          </main>
        </motion.div>
      )}

      <AnimatePresence>
        {playingIntro && (
          <PlayIntroModal
            key="play-intro"
            onClose={() => setPlayingIntro(false)}
          />
        )}
        {activeProject && (
          <ProjectModal
            key="project-modal"
            project={activeProject}
            onClose={() => setActiveProject(null)}
            onSwitch={setActiveProject}
          />
        )}
        {resumeOpen && (
          <ResumeModal
            key="resume-modal"
            onClose={() => setResumeOpen(false)}
          />
        )}
      </AnimatePresence>
    </LayoutGroup>
  );
}
