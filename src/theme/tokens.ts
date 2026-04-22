/**
 * Design tokens — single source of truth for non-Tailwind consumers.
 * Tailwind reads these via CSS variables in `src/app/globals.css`.
 */

export const tokens = {
  radius: {
    sm: "0.5rem",
    md: "0.75rem",
    lg: "1rem",
    xl: "1.25rem",
    "2xl": "1.5rem",
  },
  containerMaxWidth: "1200px",
  sectionSpacing: {
    sm: "py-16 sm:py-20",
    md: "py-20 sm:py-28",
    lg: "py-24 sm:py-32 lg:py-40",
  },
  motion: {
    easeOut: [0.22, 1, 0.36, 1],
    durationFast: 0.2,
    durationBase: 0.4,
    durationSlow: 0.6,
  },
} as const;

export type Tokens = typeof tokens;
