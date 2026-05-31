/**
 * GoTrip · Hero Search — public API surface.
 * Consumers import from "@/features/hero-search" only; internal file structure
 * stays free to evolve behind this barrel (encapsulation).
 */

export { HeroSection } from "./components/HeroSection";
export type { HeroSectionProps } from "./components/HeroSection";

// Lower-level building blocks, exposed for advanced composition / testing.
export { SearchEngineProvider, useSearchEngineContext } from "./context/SearchEngineContext";
export { FloatingSearchEngine } from "./components/FloatingSearchEngine";
export { TopNavigation } from "./components/navigation/TopNavigation";
export { useSearchEngine, searchReducer, INITIAL_STATE } from "./hooks/useSearchEngine";

export type {
  SearchCategory,
  SearchEngineState,
  SearchQuery,
  SearchAction,
  GuestCounts,
  DateRange,
} from "./types";
