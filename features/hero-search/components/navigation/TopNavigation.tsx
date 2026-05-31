"use client";

/**
 * TopNavigation — dynamic sticky header.
 *
 * State machine is trivial and derived, not stored: a single scroll-threshold
 * boolean drives every child's transparent↔solid treatment. At rest the bar is
 * transparent with white text over the hero; past the threshold it adopts a
 * glassmorphism surface (backdrop-blur), hairline shadow, and dark text.
 *
 * The bar is `fixed` and the layout reserves space via the hero, so toggling its
 * background never shifts content (CLS-safe). Height is constant in both states.
 */

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useScrollThreshold } from "../../hooks/useScrollThreshold";
import { SCROLL_TRANSITION_THRESHOLD } from "../../config";
import { cn } from "../../lib/cn";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";
import { AiTripPlannerButton } from "./AiTripPlannerButton";
import { CurrencyLocaleSelector } from "./CurrencyLocaleSelector";
import { AuthActionCTA } from "./AuthActionCTA";

export function TopNavigation(): JSX.Element {
  const scrolled = useScrollThreshold(SCROLL_TRANSITION_THRESHOLD);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <header
      className={cn(
        "tw-fixed tw-inset-x-0 tw-top-0 tw-z-[60] tw-transition-[background-color,box-shadow,backdrop-filter] tw-duration-300",
        scrolled
          ? "tw-bg-surface/80 tw-shadow-nav tw-backdrop-blur-lg"
          : "tw-bg-transparent",
      )}
    >
      <div className="tw-mx-auto tw-flex tw-h-[4.5rem] tw-max-w-shell tw-items-center tw-justify-between tw-gap-4 tw-px-4 lg:tw-px-8">
        {/* Left */}
        <div className="tw-flex tw-items-center tw-gap-2">
          <button
            type="button"
            onClick={() => setMobileNavOpen((v) => !v)}
            aria-label={mobileNavOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileNavOpen}
            className={cn(
              "tw-flex tw-h-10 tw-w-10 tw-items-center tw-justify-center tw-rounded-full tw-transition lg:tw-hidden",
              scrolled ? "tw-text-ink hover:tw-bg-surface-muted" : "tw-text-white hover:tw-bg-white/10",
            )}
          >
            {mobileNavOpen ? (
              <X className="tw-h-5 tw-w-5" aria-hidden />
            ) : (
              <Menu className="tw-h-5 tw-w-5" aria-hidden />
            )}
          </button>
          <Logo scrolled={scrolled} />
        </div>

        {/* Center (desktop) */}
        <div className="tw-hidden lg:tw-block">
          <NavLinks scrolled={scrolled} />
        </div>

        {/* Right */}
        <div className="tw-flex tw-items-center tw-gap-1.5 sm:tw-gap-2">
          <div className="tw-hidden sm:tw-block">
            <AiTripPlannerButton />
          </div>
          <div className="tw-hidden md:tw-block">
            <CurrencyLocaleSelector scrolled={scrolled} />
          </div>
          <div className="tw-hidden sm:tw-block">
            <AuthActionCTA scrolled={scrolled} />
          </div>
        </div>
      </div>

      {/* Mobile nav sheet */}
      {mobileNavOpen && (
        <div className="tw-border-t tw-border-hairline tw-bg-surface tw-px-4 tw-py-4 lg:tw-hidden">
          <div className="tw-flex tw-items-center tw-justify-between tw-pb-3">
            <span className="tw-text-sm tw-font-bold tw-text-ink">Menu</span>
            <button
              type="button"
              onClick={() => setMobileNavOpen(false)}
              aria-label="Close menu"
              className="tw-flex tw-h-9 tw-w-9 tw-items-center tw-justify-center tw-rounded-full tw-text-ink hover:tw-bg-surface-muted"
            >
              <X className="tw-h-5 tw-w-5" aria-hidden />
            </button>
          </div>
          <div className="tw-flex tw-flex-col tw-gap-3">
            <NavLinks scrolled />
            <div className="tw-flex tw-items-center tw-justify-between tw-pt-2">
              <CurrencyLocaleSelector scrolled />
              <AiTripPlannerButton />
            </div>
            <AuthActionCTA scrolled />
          </div>
        </div>
      )}
    </header>
  );
}
