import type { Config } from "tailwindcss";

/**
 * Tailwind configuration — scoped for coexistence with the legacy
 * Bootstrap 5 / SASS build that powers the rest of the GoTrip template.
 *
 * Hard guarantees against global regression:
 *  1. `prefix: "tw-"`        → every utility is namespaced; zero collision with
 *                              Bootstrap's `.border`, `.shadow`, `.rounded`, etc.
 *  2. `preflight: false`     → no global CSS reset; Bootstrap's base styles stay intact.
 *  3. `content` is allow-listed to the feature modules only — no accidental purge churn.
 *
 * Theming is driven entirely by CSS variables (see styles/tailwind.css) so the
 * design system can be re-themed at runtime without recompilation (SOLID: OCP).
 */
const config: Config = {
  prefix: "tw-",
  content: [
    "./features/**/*.{ts,tsx}",
    "./app/**/tailwind-*/**/*.{ts,tsx}",
    "./app/hero-search-demo/**/*.{ts,tsx}",
  ],
  corePlugins: {
    preflight: false,
  },
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "rgb(var(--gt-brand) / <alpha-value>)",
          fg: "rgb(var(--gt-brand-fg) / <alpha-value>)",
          hover: "rgb(var(--gt-brand-hover) / <alpha-value>)",
        },
        surface: {
          DEFAULT: "rgb(var(--gt-surface) / <alpha-value>)",
          muted: "rgb(var(--gt-surface-muted) / <alpha-value>)",
        },
        ink: {
          DEFAULT: "rgb(var(--gt-ink) / <alpha-value>)",
          muted: "rgb(var(--gt-ink-muted) / <alpha-value>)",
          subtle: "rgb(var(--gt-ink-subtle) / <alpha-value>)",
        },
        hairline: "rgb(var(--gt-hairline) / <alpha-value>)",
      },
      borderRadius: {
        pill: "var(--gt-radius-pill)",
        card: "var(--gt-radius-card)",
      },
      boxShadow: {
        nav: "var(--gt-shadow-nav)",
        card: "var(--gt-shadow-card)",
        focus: "var(--gt-shadow-focus)",
      },
      fontFamily: {
        sans: "var(--gt-font-sans)",
      },
      maxWidth: {
        shell: "var(--gt-shell-max)",
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "border-glow": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      animation: {
        "border-glow": "border-glow 4s ease infinite",
      },
    },
  },
  plugins: [],
};

export default config;
