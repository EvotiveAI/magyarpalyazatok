import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button, type ButtonProps } from "./button";
import type { CTA } from "@/types/content";
import { cn } from "@/lib/utils";

interface CTAButtonProps extends Omit<ButtonProps, "asChild"> {
  cta: CTA;
  withArrow?: boolean;
}

export function CTAButton({ cta, withArrow = true, className, ...props }: CTAButtonProps) {
  const variant: ButtonProps["variant"] = cta.variant ?? "primary";
  return (
    <Button
      asChild
      variant={variant}
      className={cn("group", className)}
      {...props}
    >
      <Link href={cta.href}>
        <span>{cta.label}</span>
        {withArrow && (
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden
          />
        )}
      </Link>
    </Button>
  );
}
