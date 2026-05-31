"use client";

import { useEffect, type RefObject } from "react";

/**
 * Invokes `handler` when a pointerdown/touch occurs outside every provided ref.
 * Accepts an array of refs so a trigger button + its floating panel can be
 * treated as one logical region (clicking the trigger won't insta-reopen).
 */
export function useOnClickOutside(
  refs: ReadonlyArray<RefObject<HTMLElement | null>>,
  handler: (event: PointerEvent) => void,
  enabled = true,
): void {
  useEffect(() => {
    if (!enabled) return;

    const listener = (event: PointerEvent): void => {
      const target = event.target as Node | null;
      if (!target) return;
      const clickedInside = refs.some((ref) => ref.current?.contains(target));
      if (!clickedInside) handler(event);
    };

    document.addEventListener("pointerdown", listener, true);
    return () => document.removeEventListener("pointerdown", listener, true);
  }, [refs, handler, enabled]);
}
