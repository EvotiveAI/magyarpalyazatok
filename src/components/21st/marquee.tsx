"use client";

import { cn } from "@/lib/utils";

interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  pauseOnHover?: boolean;
  reverse?: boolean;
  vertical?: boolean;
}

/**
 * A minimal 21st.dev-style marquee. Duplicates children to create a seamless loop.
 */
export function Marquee({
  className,
  children,
  pauseOnHover = true,
  reverse = false,
  vertical = false,
  ...props
}: MarqueeProps) {
  return (
    <div
      className={cn(
        "group flex overflow-hidden mask-fade-x",
        vertical ? "flex-col" : "flex-row",
        className,
      )}
      {...props}
    >
      {[0, 1].map((i) => (
        <div
          key={i}
          aria-hidden={i === 1}
          className={cn(
            "flex shrink-0 items-center gap-10 pr-10",
            "animate-marquee will-change-transform",
            pauseOnHover && "group-hover:[animation-play-state:paused]",
            reverse && "[animation-direction:reverse]",
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
