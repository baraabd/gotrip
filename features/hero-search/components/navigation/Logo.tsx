"use client";

/**
 * Logo — inline, optimized SVG (no network request, crisp at any DPR, themeable
 * via currentColor). `scrolled` flips the wordmark color for contrast against
 * the solid header.
 */

import { cn } from "../../lib/cn";

export function Logo({ scrolled }: { scrolled: boolean }): JSX.Element {
  return (
    <a
      href="#"
      aria-label="GoTrip — home"
      className={cn(
        "tw-flex tw-items-center tw-gap-2 tw-font-extrabold tw-tracking-tight tw-transition-colors",
        scrolled ? "tw-text-ink" : "tw-text-white",
      )}
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden
        className="tw-shrink-0"
      >
        <path
          d="M16 2c5.6 2.4 9 7.2 9 13.4C25 22.7 21 27.6 16 30c-5-2.4-9-7.3-9-14.6C7 9.2 10.4 4.4 16 2Z"
          className="tw-fill-brand"
        />
        <circle cx="16" cy="14" r="4" className="tw-fill-white" />
      </svg>
      <span className="tw-text-xl">
        Go<span className="tw-text-brand">Trip</span>
      </span>
    </a>
  );
}
