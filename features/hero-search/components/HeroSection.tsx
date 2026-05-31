"use client";

/**
 * HeroSection — the public compound component / composition root.
 *
 * Wraps everything in a single SearchEngineProvider so the desktop pill, the
 * mobile modal, and any summary chips all read one source of truth. The visual
 * stack is intentionally flat and declarative:
 *
 *   <SearchEngineProvider>
 *     <TopNavigation/>            ← fixed, scroll-reactive
 *     <HeroBackground>            ← LCP image + overlay
 *       <Headline/>               ← H1 (LCP text candidate)
 *       <FloatingSearchEngine/>   ← overlaps the hero's bottom edge
 *     </HeroBackground>
 *   </SearchEngineProvider>
 *
 * `.gt-scope` activates the design-token CSS variables for this subtree only.
 */

import type { SearchQuery } from "../types";
import { SearchEngineProvider } from "../context/SearchEngineContext";
import { TopNavigation } from "./navigation/TopNavigation";
import { HeroBackground } from "./HeroBackground";
import { FloatingSearchEngine } from "./FloatingSearchEngine";

export interface HeroSectionProps {
  /** Host hook for routing/fetching once a search is submitted. */
  onSearch?: (query: SearchQuery) => void;
  backgroundSrc?: string;
}

function Headline(): JSX.Element {
  return (
    <div className="tw-mx-auto tw-w-full tw-max-w-shell tw-px-4 tw-text-center lg:tw-px-8">
      <span className="tw-mb-4 tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border tw-border-white/25 tw-bg-white/10 tw-px-4 tw-py-1.5 tw-text-xs tw-font-semibold tw-uppercase tw-tracking-widest tw-text-white tw-backdrop-blur-sm">
        Curated luxury escapes
      </span>
      <h1 className="tw-mx-auto tw-max-w-4xl tw-text-4xl tw-font-extrabold tw-tracking-tight tw-text-white tw-drop-shadow-sm md:tw-text-6xl">
        Find Your Dream Luxury Hotel
      </h1>
      <p className="tw-mx-auto tw-mt-4 tw-max-w-2xl tw-text-base tw-text-white/85 md:tw-text-lg">
        Hand-picked stays, private villas, and unforgettable experiences across
        the world&apos;s most coveted destinations.
      </p>
    </div>
  );
}

export function HeroSection({
  onSearch,
  backgroundSrc,
}: HeroSectionProps): JSX.Element {
  return (
    <SearchEngineProvider onSubmit={onSearch}>
      <div className="gt-scope tw-relative">
        <TopNavigation />

        <HeroBackground src={backgroundSrc}>
          {/* Headline is vertically centered; the search engine hugs the base. */}
          <div className="tw-flex tw-flex-1 tw-flex-col tw-justify-center tw-pt-[4.5rem]">
            <Headline />
          </div>

          {/* Overlapping search card — translated half-out of the hero. */}
          <div className="tw-relative tw-z-20 tw-flex tw-translate-y-1/4 tw-justify-center">
            <FloatingSearchEngine />
          </div>
        </HeroBackground>

        {/* Spacer that absorbs the card's overlap so following content never
            collides with it (keeps the demo page CLS-free). */}
        <div aria-hidden className="tw-h-28 md:tw-h-32" />
      </div>
    </SearchEngineProvider>
  );
}
