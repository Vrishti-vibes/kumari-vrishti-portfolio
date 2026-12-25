"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotionPref } from "@/hooks/useMedia";

gsap.registerPlugin(ScrollTrigger);

interface ScrollContextValue {
  scrollTo: (
    target: string | HTMLElement | number,
    opts?: { offset?: number; immediate?: boolean }
  ) => void;
  lock: () => void;
  unlock: () => void;
}

const ScrollContext = createContext<ScrollContextValue>({
  scrollTo: () => {},
  lock: () => {},
  unlock: () => {},
});

export function useSmoothScroll() {
  return useContext(ScrollContext);
}

export function useScrollLock(active: boolean) {
  const { lock, unlock } = useSmoothScroll();
  useEffect(() => {
    if (!active) return;
    lock();
    return unlock;
  }, [active, lock, unlock]);
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const locks = useRef(0);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => 1 - Math.pow(1 - t, 4),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const scrollTo = useCallback<ScrollContextValue["scrollTo"]>(
    (target, opts = {}) => {
      const offset = opts.offset ?? -68;
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(target, {
          offset,
          immediate: opts.immediate,
          duration: 1.25,
        });
        return;
      }

      if (typeof target === "number") {
        window.scrollTo({
          top: target,
          behavior: opts.immediate ? "auto" : "smooth",
        });
        return;
      }

      const el =
        typeof target === "string"
          ? document.querySelector<HTMLElement>(target)
          : target;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({
        top,
        behavior: opts.immediate ? "auto" : "smooth",
      });
    },
    [reducedMotion]
  );

  const lock = useCallback(() => {
    locks.current += 1;
    lenisRef.current?.stop();
    document.documentElement.style.overflow = "hidden";
  }, []);

  const unlock = useCallback(() => {
    locks.current = Math.max(0, locks.current - 1);
    if (locks.current === 0) {
      lenisRef.current?.start();
      document.documentElement.style.overflow = "";
    }
  }, []);

  return (
    <ScrollContext.Provider value={{ scrollTo, lock, unlock }}>
      {children}
    </ScrollContext.Provider>
  );
}
