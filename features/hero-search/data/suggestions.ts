/**
 * Mock suggestion data. In production this would be fed by a typeahead/edge
 * API; the component contract (DestinationSuggestion[]) stays identical, so the
 * data source can be swapped with zero component changes (DIP).
 */

import type { DestinationSuggestion } from "../types";

export const POPULAR_DESTINATIONS: readonly DestinationSuggestion[] = [
  { id: "dxb", city: "Dubai", country: "United Arab Emirates", meta: "5,120 luxury stays" },
  { id: "mld", city: "Maldives", country: "Indian Ocean", meta: "892 overwater villas" },
  { id: "par", city: "Paris", country: "France", meta: "3,640 boutique hotels" },
  { id: "nyc", city: "New York", country: "United States", meta: "4,201 properties" },
  { id: "tok", city: "Tokyo", country: "Japan", meta: "2,980 ryokan & hotels" },
  { id: "bali", city: "Bali", country: "Indonesia", meta: "1,775 private resorts" },
];

export const RECENT_SEARCHES: readonly DestinationSuggestion[] = [
  { id: "rec-rom", city: "Rome", country: "Italy", meta: "Searched 2 days ago" },
  { id: "rec-sin", city: "Singapore", country: "Singapore", meta: "Searched last week" },
];
