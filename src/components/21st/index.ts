/**
 * 21st.dev premium component drop zone.
 *
 * Place externally sourced or 21st.dev-inspired components in their own
 * subfolders here, then re-export them from this barrel file so the rest of
 * the app imports them via a single, consistent path:
 *
 *   import { AnimatedShinyText } from "@/components/21st";
 *
 * Wrap them when needed to keep spacing, radius, typography, and shadows
 * consistent with the internal design system. Don't let raw external markup
 * leak into pages — always normalize through this layer.
 */

export { AnimatedShinyText } from "./animated-shiny-text";
export { Marquee } from "./marquee";
