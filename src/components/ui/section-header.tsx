import { cn } from "@/lib/utils";
import { Eyebrow } from "./eyebrow";

interface SectionHeaderProps {
  eyebrow?: string;
  headline: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  highlight?: string;
  as?: "h1" | "h2" | "h3";
  size?: "sm" | "md" | "lg";
}

export function SectionHeader({
  eyebrow,
  headline,
  description,
  align = "left",
  className,
  highlight,
  as = "h2",
  size = "md",
}: SectionHeaderProps) {
  const HeadingTag = as;
  const sizeClass = {
    sm: "text-display-sm",
    md: "text-display-md",
    lg: "text-display-lg",
  }[size];

  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <div className={cn("mb-5", align === "center" && "flex justify-center")}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
      )}
      <HeadingTag
        className={cn(
          "text-balance font-display text-foreground",
          sizeClass,
        )}
      >
        {highlight ? (
          <>
            {headline.split(highlight)[0]}
            <span className="italic text-cta">{highlight}</span>
            {headline.split(highlight)[1]}
          </>
        ) : (
          headline
        )}
      </HeadingTag>
      {description && (
        <p
          className={cn(
            "mt-5 text-pretty text-[17px] leading-relaxed text-muted-foreground sm:text-lg",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
