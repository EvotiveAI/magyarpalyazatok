import { cn } from "@/lib/utils";

interface StatCardProps {
  value: string;
  label: string;
  caption?: string;
  className?: string;
  tone?: "default" | "inverse";
}

export function StatCard({
  value,
  label,
  caption,
  className,
  tone = "default",
}: StatCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col rounded-2xl border p-6 sm:p-7",
        tone === "default" && "border-border/70 bg-card",
        tone === "inverse" && "border-white/10 bg-white/[0.04] text-white",
        className,
      )}
    >
      <span
        className={cn(
          "font-display text-4xl font-semibold tracking-tight sm:text-5xl",
          tone === "default" ? "text-foreground" : "text-white",
        )}
      >
        {value}
      </span>
      <span
        className={cn(
          "mt-2 text-[15px] font-medium",
          tone === "default" ? "text-foreground" : "text-white/90",
        )}
      >
        {label}
      </span>
      {caption && (
        <span
          className={cn(
            "mt-1 text-sm",
            tone === "default" ? "text-muted-foreground" : "text-white/60",
          )}
        >
          {caption}
        </span>
      )}
    </div>
  );
}
