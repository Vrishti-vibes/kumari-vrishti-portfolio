"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { PORTFOLIO_DATA, type SectionId } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { SeriesMark } from "@/components/series/Poster";
import { EASE } from "@/components/series/fx";

export function Navbar({
  order,
  onOpenResume,
}: {
  order: readonly SectionId[];
  onOpenResume: () => void;
}) {
  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [active, setActive] = useState<string>("top");
  const { scrollTo } = useSmoothScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 32);
    setHidden(y > 420 && y > prev && !mobileNav);
  });

  useEffect(() => {
    const ids = ["top", ...order, "contact"];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-42% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [order]);

  const go = (id: string) => {
    setMobileNav(false);
    scrollTo(id === "top" ? 0 : `#${id}`, { offset: id === "top" ? 0 : -72 });
  };

  const navItems = [
    { id: "top", label: "Overview" },
    { id: "about", label: "About" },
    { id: "originals", label: "Originals" },
    { id: "skills", label: "Skills" },
    { id: "journey", label: "Journey" },
    { id: "achievements", label: "Achievements" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-[60]"
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.4, ease: EASE }}
    >
      <div
        className={`gutter relative flex h-16 items-center justify-between gap-4 transition-[background,backdrop-filter] duration-300 md:h-[72px] ${
          solid || mobileNav
            ? "border-b border-[#C5A47E]/15 bg-[#090909]/90 backdrop-blur-xl"
            : "bg-gradient-to-b from-[#090909]/92 via-[#090909]/60 to-transparent"
        }`}
      >
        <motion.div
          aria-hidden
          style={{ scaleX }}
          className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-gradient-to-r from-[#762D43] via-[#C5A47E] to-[#762D43]"
        />

        <div className="flex items-center gap-6 lg:gap-8">
          <button
            type="button"
            onClick={() => go("top")}
            aria-label="Back to top"
          >
            <SeriesMark />
          </button>

          <nav
            className="hidden items-center gap-5 lg:flex"
            aria-label="Primary sections"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.id}
                label={item.label}
                active={active === item.id}
                onClick={() => go(item.id)}
              />
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenResume}
            className="hidden rounded-sm border border-[#C5A47E]/40 bg-[#35131F]/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F3EAE0] transition hover:border-[#C5A47E] hover:bg-[#762D43]/60 sm:block"
          >
            Resume
          </button>

          <button
            type="button"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
            aria-label={mobileNav ? "Close menu" : "Open menu"}
            aria-expanded={mobileNav}
            onClick={() => setMobileNav((v) => !v)}
          >
            <motion.span
              className="block h-0.5 w-5 bg-[#F3EAE0]"
              animate={{ rotate: mobileNav ? 45 : 0, y: mobileNav ? 4 : 0 }}
            />
            <motion.span
              className="block h-0.5 w-5 bg-[#F3EAE0]"
              animate={{ rotate: mobileNav ? -45 : 0, y: mobileNav ? -4 : 0 }}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileNav && (
          <motion.nav
            aria-label="Mobile sections"
            className="gutter border-b border-[#C5A47E]/15 bg-[#090909]/96 pb-6 pt-3 backdrop-blur-xl lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            {navItems.map((l, i) => (
              <motion.button
                key={l.id}
                type="button"
                onClick={() => go(l.id)}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.03 * i }}
                className={`block w-full py-2.5 text-left font-display text-3xl font-medium ${
                  active === l.id ? "text-[#C5A47E]" : "text-[#F3EAE0]"
                }`}
              >
                {l.label}
              </motion.button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileNav(false);
                onOpenResume();
              }}
              className="mt-3 inline-flex rounded-sm border border-[#C5A47E]/45 bg-[#762D43]/45 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F3EAE0]"
            >
              Resume · {PORTFOLIO_DATA.identity.upperName}
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function NavLink({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative text-[13px] font-medium transition ${
        active ? "text-[#F3EAE0]" : "text-[#96908D] hover:text-[#F3EAE0]"
      }`}
    >
      {label}
      {active && (
        <motion.span
          layoutId="nav-underline"
          className="absolute -bottom-1.5 left-0 right-0 h-[2px] rounded bg-[#C5A47E]"
        />
      )}
    </button>
  );
}
