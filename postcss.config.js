// PostCSS pipeline for the Tailwind-powered feature modules.
// Coexists with the legacy Bootstrap/SASS build: Tailwind is prefixed (`tw-`)
// and Preflight is disabled (see tailwind.config.ts), so this pipeline emits
// only additive, namespaced utilities and never resets global Bootstrap styles.
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
