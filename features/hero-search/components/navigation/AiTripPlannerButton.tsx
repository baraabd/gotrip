"use client";

/**
 * AiTripPlannerButton — high-CTR CTA with an animated conic gradient border
 * (Tripadvisor "Plan with AI" inspiration). The glow lives on a pseudo-layer
 * behind the button face, so the gradient animates without repainting text.
 */

import { Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export function AiTripPlannerButton(): JSX.Element {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      aria-label="Plan your trip with AI"
      className="tw-group tw-relative tw-inline-flex tw-items-center tw-overflow-hidden tw-rounded-full tw-p-px focus-visible:tw-outline-none focus-visible:tw-ring-2 focus-visible:tw-ring-brand/50"
    >
      {/* Animated gradient ring */}
      <span
        aria-hidden
        className="tw-absolute tw-inset-0 tw-rounded-full tw-bg-[linear-gradient(110deg,#2563eb,#9333ea,#06b6d4,#2563eb)] tw-bg-[length:200%_100%] tw-opacity-90 tw-animate-border-glow"
      />
      {/* Soft outer glow on hover */}
      <span
        aria-hidden
        className="tw-absolute tw--inset-1 tw-rounded-full tw-bg-[radial-gradient(closest-side,rgba(147,51,234,0.5),transparent)] tw-opacity-0 tw-blur-md tw-transition-opacity group-hover:tw-opacity-100"
      />
      {/* Face */}
      <span className="tw-relative tw-z-10 tw-flex tw-items-center tw-gap-1.5 tw-rounded-full tw-bg-ink tw-px-4 tw-py-2 tw-text-sm tw-font-semibold tw-text-white">
        <Sparkles className="tw-h-4 tw-w-4 tw-text-cyan-300" aria-hidden />
        Plan with AI
      </span>
    </motion.button>
  );
}
