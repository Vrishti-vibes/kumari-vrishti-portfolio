"use client";

import { useEffect, useSyncExternalStore, type RefObject } from "react";

const progress: Record<string, number> = {};
const listeners = new Set<() => void>();
let snapshot: Record<string, number> = { ...progress };

function setProgress(id: string, value: number) {
  if ((progress[id] ?? 0) >= value) return;
  progress[id] = value;
  snapshot = { ...progress };
  listeners.forEach((l) => l());
}

export function useWatchProgress() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => snapshot,
    () => snapshot
  );
}

export function useTrackProgress(
  id: string,
  ref: RefObject<HTMLElement | null>
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;

    const measure = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const seen = (vh - r.top) / (r.height + vh * 0.25);
      setProgress(id, Math.min(1, Math.max(0, seen)));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [id, ref]);
}
