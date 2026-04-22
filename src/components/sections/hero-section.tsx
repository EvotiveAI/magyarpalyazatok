import { CTAButton } from "@/components/ui/cta-button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PageContainer } from "@/layouts/page-container";
import type { HeroBlock } from "@/types/content";

export function HeroSection({ data }: { data: HeroBlock }) {
  return (
    <section className="relative overflow-hidden">
      {/* Smooth fade into the subtle (gray) section below.
          The radial gradient + grid are provided globally by SiteLayout
          so the navbar island sits over the same brand backdrop. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-b from-transparent to-subtle"
      />

      <PageContainer className="relative pb-10 pt-16 sm:pt-20 lg:pb-14 lg:pt-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Eyebrow>{data.eyebrow}</Eyebrow>

          <h1 className="mt-6 text-balance font-display text-display-xl text-foreground">
            {data.headline}
            <br />
            <span className="italic text-cta">{data.highlightedWord}</span>
          </h1>

          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
            {data.subheadline}
          </p>

          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
            <CTAButton cta={data.primaryCta} size="lg" />
            {data.secondaryCta && (
              <CTAButton cta={data.secondaryCta} size="lg" withArrow={false} />
            )}
          </div>
        </div>

        <HeroPreview />
      </PageContainer>
    </section>
  );
}

function HeroPreview() {
  return (
    <div className="relative mx-auto mt-14 max-w-5xl sm:mt-16">
      <div className="absolute -inset-x-12 -top-12 -z-10 h-72 rounded-[3rem] bg-primary/5 blur-3xl" />
      <div className="overflow-hidden rounded-3xl border border-border/70 bg-card shadow-elevated">
        {/* Window chrome */}
        <div className="flex items-center justify-between border-b border-border/70 bg-surface px-5 py-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-border/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-border/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-border/80" />
          </div>
          <div className="rounded-full border border-border/70 bg-background px-3 py-1 text-[12px] tabular-nums text-muted-foreground">
            magyarpályázatok.hu
          </div>
          <div className="w-12" />
        </div>

        {/* Mock content */}
        <div className="grid gap-px bg-border/60 sm:grid-cols-3">
          {[
            {
              eyebrow: "DIMOP 1.2.6/B",
              title: "Digitális fejlesztés mikro- és kisvállalkozásoknak",
              meta: "Beadás: 2026.05.12 · Önerő: 0%",
              tag: "Releváns lehet",
            },
            {
              eyebrow: "GINOP Plusz",
              title: "Munkahelyi képzések támogatása",
              meta: "Folyamatos · Maximum 8M Ft",
              tag: "Új",
            },
            {
              eyebrow: "Energiahatékonyság",
              title: "Napelemes beruházás kkv-knak",
              meta: "Beadás: 2026.06.30 · Önerő: 25%",
              tag: "Hamarosan zárul",
            },
          ].map((c) => (
            <div key={c.title} className="bg-card p-5">
              <div className="text-eyebrow uppercase text-muted-foreground">
                {c.eyebrow}
              </div>
              <div className="mt-2 text-[15px] font-medium leading-snug text-foreground">
                {c.title}
              </div>
              <div className="mt-3 text-[13px] text-muted-foreground">
                {c.meta}
              </div>
              <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-accent">
                {c.tag}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
