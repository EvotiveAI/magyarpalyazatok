import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SectionHeader } from "@/components/ui/section-header";
import { SectionShell } from "@/layouts/section-shell";
import type { VisionBlock } from "@/types/content";

export function VisionSection({ data }: { data: VisionBlock }) {
  return (
    <SectionShell spacing="md" tone="subtle">
      <SectionHeader
        eyebrow={data.eyebrow}
        headline={data.headline}
        description={data.description}
        size="lg"
      />

      <div className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-border/70 bg-border/70 sm:grid-cols-2">
        {data.pillars.map((p) => (
          <div
            key={p.id}
            className="group bg-card p-7 transition-colors hover:bg-surface sm:p-9"
          >
            <div className="flex items-center gap-3">
              {p.icon && (
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/8 text-primary ring-1 ring-inset ring-primary/10">
                  <Icon name={p.icon} size={18} />
                </div>
              )}
              <span className="text-eyebrow uppercase text-muted-foreground">
                Pillér
              </span>
            </div>
            <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-foreground">
              {p.title}
            </h3>
            <p className="mt-3 text-[16px] leading-relaxed text-muted-foreground">
              {p.description}
            </p>
          </div>
        ))}
      </div>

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
