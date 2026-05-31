/**
 * GoTrip · Hero Search — Domain & Contract Types
 * --------------------------------------------------------------------------
 * Single source of truth for the search engine's shape. Every prop, reducer
 * action, and event handler in the feature is derived from these definitions
 * (Dependency Inversion: components depend on these abstractions, not concretes).
 */

import type { LucideIcon } from "lucide-react";

/* ------------------------------------------------------------------ Tabs -- */

export type SearchCategory = "hotels" | "flights" | "cars" | "activities";

export interface SearchTabDefinition {
  readonly id: SearchCategory;
  readonly label: string;
  readonly icon: LucideIcon;
  /** Contextual placeholder for the location module per category. */
  readonly locationPlaceholder: string;
}

/* -------------------------------------------------------------- Popovers -- */

/** Discriminator for which floating panel is currently open (mutually exclusive). */
export type ActivePanel = "location" | "dates" | "guests" | null;

/* ----------------------------------------------------------------- Dates -- */

export interface DateRange {
  readonly start: Date | null;
  readonly end: Date | null;
}

/* ---------------------------------------------------------------- Guests -- */

export type GuestCategory = "adults" | "children" | "rooms";

export interface GuestCounts {
  readonly adults: number;
  readonly children: number;
  readonly rooms: number;
}

export interface GuestConstraint {
  readonly id: GuestCategory;
  readonly label: string;
  readonly hint: string;
  readonly min: number;
  readonly max: number;
}

/* ----------------------------------------------------------- Suggestions -- */

export interface DestinationSuggestion {
  readonly id: string;
  readonly city: string;
  readonly country: string;
  /** ISO-ish label e.g. "1,204 properties" — purely presentational. */
  readonly meta: string;
}

/* ------------------------------------------------------------ Root state -- */

export interface SearchEngineState {
  readonly activeTab: SearchCategory;
  readonly location: string;
  readonly dateRange: DateRange;
  readonly guests: GuestCounts;
  readonly activePanel: ActivePanel;
}

/** The serialized payload emitted on submit — what an API layer would consume. */
export interface SearchQuery {
  readonly category: SearchCategory;
  readonly location: string;
  readonly checkIn: string | null; // YYYY-MM-DD
  readonly checkOut: string | null; // YYYY-MM-DD
  readonly guests: GuestCounts;
}

/* --------------------------------------------------------------- Actions -- */

export type SearchAction =
  | { type: "SET_TAB"; tab: SearchCategory }
  | { type: "SET_LOCATION"; location: string }
  | { type: "SELECT_DAY"; day: Date }
  | { type: "CLEAR_DATES" }
  | { type: "ADJUST_GUEST"; category: GuestCategory; delta: 1 | -1 }
  | { type: "OPEN_PANEL"; panel: Exclude<ActivePanel, null> }
  | { type: "TOGGLE_PANEL"; panel: Exclude<ActivePanel, null> }
  | { type: "CLOSE_PANEL" }
  | { type: "RESET" };

/* -------------------------------------------- Context (compound component) - */

export interface SearchEngineContextValue {
  readonly state: SearchEngineState;
  readonly dispatch: React.Dispatch<SearchAction>;
  /** Derived selectors — memoized in the provider. */
  readonly totalGuests: number;
  readonly nights: number | null;
  readonly isPanelOpen: (panel: Exclude<ActivePanel, null>) => boolean;
  readonly buildQuery: () => SearchQuery;
  readonly onSubmit: (query: SearchQuery) => void;
}
