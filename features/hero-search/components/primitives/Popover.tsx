"use client";

/**
 * Popover — an accessible, animated floating panel anchored to a trigger.
 *
 * Responsibilities (and ONLY these — Single Responsibility):
 *  • render an animated container when `open`
 *  • close on Escape and on outside-click (delegated to useOnClickOutside)
 *  • own the ARIA wiring (role=dialog, labelledby) for assistive tech
 *
 * It is presentation-agnostic: callers inject their own content as children.
 */

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { cn } from "../../lib/cn";
import { useOnClickOutside } from "../../hooks/useOnClickOutside";

export interface PopoverProps {
  open: boolean;
  onClose: () => void;
  /** The trigger element ref — clicks on it are treated as "inside". */
  anchorRef: RefObject<HTMLElement | null>;
  /** Links the panel to its trigger for screen readers. */
  id: string;
  labelledBy?: string;
  /** Horizontal alignment relative to the anchor column. */
  align?: "start" | "end" | "stretch";
  className?: string;
  children: ReactNode;
}

export function Popover({
  open,
  onClose,
  anchorRef,
  id,
  labelledBy,
  align = "start",
  className,
  children,
}: PopoverProps): JSX.Element {
  const panelRef = useRef<HTMLDivElement>(null);
  const refs = useRef([anchorRef, panelRef] as const);

  useOnClickOutside(refs.current, onClose, open);

  // Escape closes the panel without bubbling to parent handlers.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, [open, onClose]);

  const alignment =
    align === "end"
      ? "tw-right-0"
      : align === "stretch"
        ? "tw-left-0 tw-right-0"
        : "tw-left-0";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          id={id}
          role="dialog"
          aria-modal={false}
          aria-labelledby={labelledBy}
          initial={{ opacity: 0, y: 8, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 6, scale: 0.99 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "tw-absolute tw-top-[calc(100%+0.75rem)] tw-z-50 tw-origin-top",
            "tw-rounded-card tw-border tw-border-hairline tw-bg-surface tw-p-2 tw-shadow-card",
            alignment,
            className,
          )}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
