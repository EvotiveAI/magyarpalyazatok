"use client";

/**
 * Adapted from: 21st.dev — cnippet.dev/davincho-hero-1
 *
 * Original: parallax background image revealed through a clip-path "window",
 * with `mix-blend-difference` text that auto-inverts against the background.
 *
 * Adaptations for this project:
 *  - Uses `framer-motion` (instead of `motion/react`) — same API.
 *  - Strict TypeScript (typed ref).
 *  - Tailwind v3-compatible utilities (no `mb-160`, no `rounded-4xl`).
 *  - `absolute` instead of `fixed` for the image, so the parallax is contained
 *    inside the hero and never escapes behind the rest of the page.
 *  - Hungarian, brand-on copy, configurable via props.
 */

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

interface ParallaxHeroProps {
  /** Top-right small all-caps eyebrow line */
  eyebrowText: string;
  /** Big bottom-left display headline */
  headline: string;
  /** Optional second display line, rendered italic */
  headlineHighlight?: string;
  /** Background image URL (remote allowed via next.config remotePatterns) */
  imageUrl: string;
  /** Image alt text for a11y */
  imageAlt?: string;
  className?: string;
}

export function ParallaxHero({
  eyebrowText,
  headline,
  headlineHighlight,
  imageUrl,
  imageAlt = "",
  className,
}: ParallaxHeroProps) {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"],
  });
  // Image moves slower than scroll → the classic parallax illusion.
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "12%"]);

  return (
    <div
      className={cn(
        "relative mx-2 mt-3 overflow-hidden rounded-3xl bg-foreground sm:mx-4 sm:mt-4 sm:rounded-[2rem]",
        className,
      )}
    >
      <div
        ref={container}
        className="relative flex h-[78svh] min-h-[560px] items-stretch justify-center overflow-hidden bg-foreground"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
      >
        {/* Parallax background — absolute (not fixed) keeps it inside the hero */}
        <div className="absolute inset-x-0 -top-[10%] -z-0 h-[120%] w-full">
          <motion.div className="relative h-full w-full" style={{ y }}>
            <Image
              src={imageUrl}
              alt={imageAlt}
              fill
              priority
              sizes="100vw"
              quality={90}
              className="select-none object-cover"
            />
            {/* Subtle dark wash so any image keeps the text legible */}
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/40"
            />
          </motion.div>
        </div>

        {/* Foreground text — `mix-blend-difference` flips white ↔ background */}
        <div className="relative z-10 flex h-full w-full flex-col justify-between p-6 text-white mix-blend-difference sm:p-10 lg:p-16 xl:p-20">
          <p className="ml-auto max-w-[60ch] text-right text-[clamp(0.85rem,1.4vw,1.1rem)] font-medium uppercase leading-tight tracking-[0.02em] sm:max-w-[28ch] sm:text-[clamp(1rem,1.6vw,1.3rem)]">
            {eyebrowText}
          </p>

          <h1 className="font-display text-[clamp(2.5rem,9vw,7.5rem)] uppercase leading-[0.95] tracking-[-0.02em]">
            {headline}
            {headlineHighlight && (
              <>
                <br />
                <span className="italic">{headlineHighlight}</span>
              </>
            )}
          </h1>
        </div>
      </div>
    </div>
  );
}
