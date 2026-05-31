"use client";

/**
 * PillSegment — one interactive cell inside the UnifiedSearchPill.
 *
 * Encapsulates the shared trigger behavior so each module (location/dates/guests)
 * stays focused on its own content (DRY + SRP):
 *  • renders the label + value
 *  • owns ARIA: aria-haspopup / aria-expanded / aria-controls
 *  • applies the "active vs dimmed" visual treatment driven by `isActive`
 *  • forwards a ref to the button so the parent can anchor a Popover to it
 */

import { forwardRef, type ReactNode } from "react";
import { cn } from "../../lib/cn";

export interface PillSegmentProps {
  label: string;
  /** Rendered value (or placeholder) under the label. */
  children: ReactNode;
  isActive: boolean;
  /** True when any segment is active, so inactive ones can dim. */
  isAnyActive: boolean;
  controlsId: string;
  onClick: () => void;
  /** Visual emphasis: placeholder vs chosen value. */
  isPlaceholder?: boolean;
  className?: string;
  ariaLabel: string;
}

export const PillSegment = forwardRef<HTMLButtonElement, PillSegmentProps>(
  function PillSegment(
    {
      label,
      children,
      isActive,
      isAnyActive,
      controlsId,
      onClick,
      isPlaceholder = false,
      className,
      ariaLabel,
    },
    ref,
  ) {
    return (
      <button
        ref={ref}
        type="button"
        onClick={onClick}
        aria-label={ariaLabel}
        aria-haspopup="dialog"
        aria-expanded={isActive}
        aria-controls={controlsId}
        className={cn(
          "tw-group tw-relative tw-flex tw-h-full tw-w-full tw-flex-col tw-justify-center",
          "tw-rounded-pill tw-px-6 tw-py-3 tw-text-left tw-transition-colors tw-duration-200",
          "focus-visible:tw-outline-none focus-visible:tw-ring-2 focus-visible:tw-ring-brand/40",
          isActive
            ? "tw-bg-surface tw-shadow-focus"
            : isAnyActive
              ? "tw-bg-transparent hover:tw-bg-surface/70"
              : "tw-bg-transparent hover:tw-bg-surface-muted",
          className,
        )}
      >
        <span className="tw-text-[0.7rem] tw-font-bold tw-uppercase tw-tracking-wider tw-text-ink">
          {label}
        </span>
        <span
          className={cn(
            "tw-mt-0.5 tw-truncate tw-text-sm",
            isPlaceholder ? "tw-text-ink-subtle" : "tw-font-semibold tw-text-ink",
          )}
        >
          {children}
        </span>
      </button>
    );
  },
);
