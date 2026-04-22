import { cn } from "@/lib/utils";
import type { IconName } from "@/types/content";
import { Icon } from "./icon";

interface FeatureCardProps {
  title: string;
  description: string;
  icon?: IconName;
  index?: number;
  className?: string;
  tone?: "default" | "primary" | "muted";
}

export function FeatureCard({
  title,
  description,
  icon,
  index,
  className,
  tone = "default",
}: FeatureCardProps) {
  return (
    <div
      className={cn(
        "group relative flex h-full flex-col rounded-2xl border bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card sm:p-7",
        tone === "default" && "border-border/70",
        tone === "primary" && "border-primary/15 bg-primary-soft",
        tone === "muted" && "border-border/40 bg-subtle",
        className,
      )}
    >
      <div className="flex items-start justify-between">
        {icon && (
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/8 text-primary ring-1 ring-inset ring-primary/10">
            <Icon name={icon} size={20} />
          </div>
        )}
        {typeof index === "number" && (
          <span className="font-mono text-xs tabular-nums text-muted-foreground/70">
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
      </div>

      <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">
        {title}
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
