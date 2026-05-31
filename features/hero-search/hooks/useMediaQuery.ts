"use client";

import { useEffect, useState } from "react";

/**
 * SSR-safe media query subscription. Defaults to `false` on the server so the
 * desktop pill is the server-rendered default (better LCP), then hydrates to the
 * real value. Reads synchronously on mount to avoid a flash of wrong layout.
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(query);
    const update = (): void => setMatches(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, [query]);

  return matches;
}
