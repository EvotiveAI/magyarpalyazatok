import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/ui/stat-card";
import { SectionShell } from "@/layouts/section-shell";
import type { ValidationBlock } from "@/types/content";

export function ValidationSection({ data }: { data: ValidationBlock }) {
  return (
    <SectionShell spacing="md" tone="subtle">
      <div className="relative overflow-hidden rounded-3xl border border-border/70 bg-primary px-6 py-12 text-primary-foreground shadow-elevated sm:px-12 sm:py-16">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-0 opacity-[0.07] bg-grid-soft bg-[size:48px_48px]"
        />

        <div className="relative">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-eyebrow uppercase text-white/70">
                {data.eyebrow}
              </span>
              <h2 className="mt-5 font-display text-display-lg text-white text-balance">
                {data.headline}
              </h2>
              <p className="mt-5 max-w-md text-pretty text-lg leading-relaxed text-white/75">
                {data.description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-7">
              {data.stats.map((s) => (
                <StatCard
                  key={s.id}
                  tone="inverse"
                  value={s.value}
                  label={s.label}
                  caption={s.caption}
                />
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-8">
            <div className="max-w-3xl rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-7 lg:flex-1">
              <p className="font-display text-xl leading-snug text-white text-balance sm:text-2xl">
                {data.closing}
              </p>
            </div>
            <Button
              asChild
              size="lg"
              className="group shrink-0 bg-white text-primary hover:bg-white/95"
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
        </div>
      </div>
    </SectionShell>
  );
}
