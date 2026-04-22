import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionShell } from "@/layouts/section-shell";

interface FooterCTASectionProps {
  eyebrow?: string;
  headline: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export function FooterCTASection({
  eyebrow = "Most",
  headline,
  description,
  ctaLabel = "Felkerülök a várólistára",
  ctaHref = "/varolista",
}: FooterCTASectionProps) {
  return (
    <SectionShell spacing="md" tone="subtle">
      <div className="relative overflow-hidden rounded-3xl border border-border/70 bg-primary px-6 py-12 text-primary-foreground shadow-elevated sm:px-12 sm:py-16">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-0 opacity-[0.06] bg-grid-soft bg-[size:48px_48px]"
        />
        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-eyebrow uppercase text-white/70">
              {eyebrow}
            </span>
            <h2 className="mt-5 font-display text-display-lg text-white text-balance">
              {headline}
            </h2>
            {description && (
              <p className="mt-4 max-w-xl text-pretty text-lg leading-relaxed text-white/75">
                {description}
              </p>
            )}
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Button
              asChild
              size="xl"
              className="bg-white text-primary hover:bg-white/95"
            >
              <Link href={ctaHref}>
                <span>{ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
