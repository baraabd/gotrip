"use client";

/**
 * SearchCTA — the submit affordance. Builds the structured SearchQuery from the
 * engine and hands it to the host-provided onSubmit. Expands its label on wide
 * pills, collapses to an icon disc on tighter layouts (no reflow of siblings).
 */

import { Search } from "lucide-react";
import { motion } from "framer-motion";
import { useSearchEngineContext } from "../../context/SearchEngineContext";
import { cn } from "../../lib/cn";

export function SearchCTA({
  expanded = true,
  className,
}: {
  expanded?: boolean;
  className?: string;
}): JSX.Element {
  const { buildQuery, onSubmit, dispatch } = useSearchEngineContext();

  const handleClick = (): void => {
    dispatch({ type: "CLOSE_PANEL" });
    onSubmit(buildQuery());
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      whileTap={{ scale: 0.97 }}
      aria-label="Search"
      className={cn(
        "tw-flex tw-h-12 tw-shrink-0 tw-items-center tw-justify-center tw-gap-2 tw-rounded-full",
        "tw-bg-brand tw-text-brand-fg tw-shadow-focus tw-transition hover:tw-bg-brand-hover",
        "focus-visible:tw-outline-none focus-visible:tw-ring-2 focus-visible:tw-ring-brand/50 focus-visible:tw-ring-offset-2",
        expanded ? "tw-px-6" : "tw-w-12",
        className,
      )}
    >
      <Search className="tw-h-5 tw-w-5" aria-hidden strokeWidth={2.5} />
      {expanded && (
        <span className="tw-text-sm tw-font-semibold">Search</span>
      )}
    </motion.button>
  );
}
