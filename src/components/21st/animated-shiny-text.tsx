"use client";

import { cn } from "@/lib/utils";

/**
 * 21st.dev-style "shiny text" microinteraction.
 * Wrapped here so the rest of the app uses our internal API.
 */
interface AnimatedShinyTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  shimmerWidth?: number;
}

export function AnimatedShinyText({
  children,
  className,
  shimmerWidth = 100,
  ...props
}: AnimatedShinyTextProps) {
  return (
    <span
      style={
        {
          "--shimmer-width": `${shimmerWidth}px`,
        } as React.CSSProperties
      }
      className={cn(
        "mx-auto max-w-md text-muted-foreground/80",
        "animate-[shimmer_3s_ease-in-out_infinite] bg-clip-text text-transparent",
        "bg-[linear-gradient(110deg,hsl(var(--muted-foreground))_45%,hsl(var(--foreground))_55%,hsl(var(--muted-foreground))_65%)]",
        "bg-[length:var(--shimmer-width)_100%] bg-no-repeat",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
