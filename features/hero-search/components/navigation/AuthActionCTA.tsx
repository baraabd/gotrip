"use client";

import { UserCircle2 } from "lucide-react";
import { cn } from "../../lib/cn";

/**
 * AuthActionCTA — Login / Register cluster. The primary action stays solid in
 * both header states for consistent affordance; the secondary "Log in" adapts
 * its color to the transparent/solid header.
 */
export function AuthActionCTA({ scrolled }: { scrolled: boolean }): JSX.Element {
  return (
    <div className="tw-flex tw-items-center tw-gap-2">
      <a
        href="#"
        className={cn(
          "tw-rounded-full tw-px-4 tw-py-2 tw-text-sm tw-font-semibold tw-transition-colors",
          "focus-visible:tw-outline-none focus-visible:tw-ring-2 focus-visible:tw-ring-brand/40",
          scrolled
            ? "tw-text-ink hover:tw-bg-surface-muted"
            : "tw-text-white hover:tw-bg-white/10",
        )}
      >
        Log in
      </a>
      <a
        href="#"
        className="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-bg-brand tw-px-4 tw-py-2 tw-text-sm tw-font-semibold tw-text-brand-fg tw-shadow-focus tw-transition hover:tw-bg-brand-hover focus-visible:tw-outline-none focus-visible:tw-ring-2 focus-visible:tw-ring-brand/50 focus-visible:tw-ring-offset-2"
      >
        <UserCircle2 className="tw-h-4 tw-w-4" aria-hidden />
        Register
      </a>
    </div>
  );
}
