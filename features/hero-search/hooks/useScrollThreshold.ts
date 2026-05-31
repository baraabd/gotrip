"use client";

import { useEffect, useState } from "react";

/**
 * Returns true once the window has scrolled past `threshold` px.
 * Uses a passive listener + rAF coalescing so the sticky-header transition
 * never blocks the main thread or thrashes layout (INP-friendly).
 */
export function useScrollThreshold(threshold: number): boolean {
  const [passed, setPassed] = useState(false);

  useEffect(() => {
    let frame = 0;
    const evaluate = (): void => {
      frame = 0;
      setPassed(window.scrollY > threshold);
    };
    const onScroll = (): void => {
      if (frame === 0) frame = window.requestAnimationFrame(evaluate);
    };

    evaluate(); // sync with initial scroll position (e.g. on refresh mid-page)
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [threshold]);

  return passed;
}
