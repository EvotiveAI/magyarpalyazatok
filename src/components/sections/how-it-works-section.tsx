import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SectionHeader } from "@/components/ui/section-header";
import { SectionShell } from "@/layouts/section-shell";
import type { HowItWorksStep } from "@/types/content";

interface HowItWorksSectionProps {
  steps: HowItWorksStep[];
  eyebrow?: string;
  headline?: string;
  description?: string;
}

export function HowItWorksSection({
  steps,
  eyebrow = "Hogyan működik",
  headline = "4 lépés a jobb tájékozódáshoz.",
  description = "Egyszerű, követhető folyamat — onnan, hogy feliratkozol, addig, hogy tudod, érdemes-e foglalkoznod egy lehetőséggel.",
}: HowItWorksSectionProps) {
  return (
    <SectionShell spacing="md" tone="subtle">
      <SectionHeader
        eyebrow={eyebrow}
        headline={headline}
        description={description}
        size="lg"
      />

      <ol className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-border/70 bg-border/70 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step) => (
          <li
            key={step.id}
            className="relative flex h-full flex-col bg-card p-7"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs tabular-nums tracking-wider text-muted-foreground">
                {step.step}
              </span>
              {step.icon && (
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/8 text-primary ring-1 ring-inset ring-primary/10">
                  <Icon name={step.icon} size={18} />
                </div>
              )}
            </div>
            <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-foreground">
              {step.title}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
              {step.description}
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-10 flex justify-center">
        <Button
          asChild
          size="lg"
          className="group bg-cta text-cta-foreground shadow-soft hover:bg-cta/90 hover:shadow-elevated"
        >
          <Link href="/varolista">
            <span>Felkerülök a várólistára</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </Button>
      </div>
    </SectionShell>
  );
}
