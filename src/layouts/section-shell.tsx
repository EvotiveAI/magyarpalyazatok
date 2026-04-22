import { cn } from "@/lib/utils";
import { PageContainer } from "./page-container";

interface SectionShellProps extends React.HTMLAttributes<HTMLElement> {
  size?: "default" | "narrow" | "wide";
  spacing?: "sm" | "md" | "lg" | "none";
  tone?: "default" | "subtle" | "inverse";
  innerClassName?: string;
  /** Render a top hairline divider */
  divided?: boolean;
  /** Smoothly fade the section's bottom edge into the subtle (gray) tone of the next section */
  fadeBottom?: boolean;
}

export function SectionShell({
  className,
  innerClassName,
  size = "default",
  spacing = "lg",
  tone = "default",
  divided = false,
  fadeBottom = false,
  children,
  ...props
}: SectionShellProps) {
  return (
    <section
      className={cn(
        "relative",
        spacing === "sm" && "py-10 sm:py-12",
        spacing === "md" && "py-12 sm:py-16",
        spacing === "lg" && "py-14 sm:py-20",
        tone === "subtle" && "bg-subtle",
        tone === "inverse" && "bg-primary text-primary-foreground",
        divided && "border-t border-border/70",
        className,
      )}
      {...props}
    >
      <PageContainer size={size} className={innerClassName}>
        {children}
      </PageContainer>
      {fadeBottom && tone !== "subtle" && tone !== "inverse" && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent to-subtle"
        />
      )}
    </section>
  );
}
