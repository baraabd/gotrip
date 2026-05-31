# GoTrip · Hero Search

A production-ready, self-contained Header + Hero Search feature built with
**TypeScript (strict) · Tailwind · Framer Motion · Lucide**, designed to coexist
with the legacy Bootstrap/SASS template without any global regression.

## Usage

```tsx
import { HeroSection } from "@/features/hero-search";

export default function Page() {
  return <HeroSection onSearch={(query) => router.push(buildUrl(query))} />;
}
```

`onSearch` receives a fully-typed `SearchQuery` (`category`, `location`,
`checkIn`/`checkOut` ISO strings, `guests`). A live demo lives at
`/hero-search-demo`.

## Coexistence with Bootstrap (zero-regression strategy)

| Concern | Mitigation |
| --- | --- |
| Class collisions (`.border`, `.shadow`, `.rounded`, `.text-white`) | Tailwind `prefix: "tw-"` → every utility namespaced |
| Global CSS reset | `corePlugins.preflight = false` → Bootstrap base untouched (verified: 0 reset rules emitted) |
| Stylesheet scope | `styles/tailwind.css` imported only in the `app/hero-search-demo` segment layout |
| Theming | All tokens are CSS variables under `.gt-scope` → runtime re-theming, no recompile |

## Architecture

```
HeroSection                      compound root → wraps SearchEngineProvider
├─ navigation/TopNavigation      fixed, scroll-reactive (transparent → glass)
│  ├─ Logo · NavLinks · AiTripPlannerButton · CurrencyLocaleSelector · AuthActionCTA
├─ HeroBackground                next/image priority + fetchPriority (LCP) + overlay
└─ FloatingSearchEngine          composition root for the search UI
   ├─ SearchTabs                 WAI-ARIA tabs, Framer shared-layout indicator
   ├─ UnifiedSearchPill (≥ md)   LocationModule · DateRangeModule · GuestModule · SearchCTA
   └─ mobile/ (< md)             MobileSearchTrigger → MobileSearchModal (focus-trapped)
```

### State — one reducer, no prop drilling
`hooks/useSearchEngine.ts` owns the entire form state machine
(`SearchEngineState` + typed `SearchAction` union, exhaustiveness-checked).
`context/SearchEngineContext.tsx` exposes it to every descendant, so the desktop
pill and mobile modal share **one** source of truth (`activePanel` even doubles
as the mobile accordion's expanded step).

### Accessibility
- ARIA tabs / dialog / listbox / spinbutton patterns throughout
- `aria-expanded` + `aria-controls` on every popover trigger
- Full keyboard nav: arrow-key tab roving, Tab/Shift-Tab focus trap in the modal,
  Escape closes every overlay
- `useOnClickOutside`, `useFocusTrap`, `useBodyScrollLock` (scrollbar-compensated → no CLS)
- `prefers-reduced-motion` honored within `.gt-scope`

### Performance
- LCP: priority WebP via `next/image` + `fetchPriority="high"`, explicit `sizes`
- CLS: fixed-height nav, reserved hero height, 6-row calendar matrix, scroll-lock padding
- INP: `rAF`-coalesced passive scroll listener for the sticky transition
```
