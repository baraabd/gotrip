/**
 * Minimal, dependency-free className joiner. Filters falsy values so callers can
 * write conditional classes inline without a clsx dependency.
 */
export type ClassValue = string | false | null | undefined;

export const cn = (...classes: ClassValue[]): string =>
  classes.filter(Boolean).join(" ");
